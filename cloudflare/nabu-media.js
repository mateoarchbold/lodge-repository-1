// Cloudflare Worker: nabu-media (#230)
//
// Keeps NABU's new photos and recordings in Cloudflare R2.
//   PUT    /<user id>/<file>  logged-in user, own folder only
//   DELETE /<user id>/<file>  logged-in user, own folder only
//   GET    /<user id>/<file>  anyone with the link (same as before in Supabase)
//
// Settings: an R2 bucket bound as MEDIA, and a daily cron trigger.
// It stops accepting files at MAX_TOTAL, below R2's free 10 GB, so storage
// can't start costing money. NABU then saves to Supabase instead.
const SUPABASE_URL = 'https://icjhcoxjxpwohbnuejnr.supabase.co';
const SUPABASE_KEY = 'sb_publishable_aXiCqpts_u0Apyf7hbyHEg_ZYcwmoiy'; // public key, same as in the app
const ORIGINS = ['https://www.lalogia.pro', 'https://lalogia.pro'];
const TYPES = { jpg: 'image/jpeg', png: 'image/png', mp3: 'audio/mpeg', wav: 'audio/wav' };
const MAX_FILE = 50 * 1024 * 1024;
const MAX_TOTAL = 9e9;
const COUNT = '_usage.json'; // running total; recounted exactly once a day
const PATH = /^\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\/([A-Za-z0-9_-]{1,80})\.(jpg|png|mp3|wav)$/;

async function total(env) { const o = await env.MEDIA.get(COUNT); return o ? (await o.json()).bytes : recount(env); }
async function setTotal(env, bytes) { await env.MEDIA.put(COUNT, JSON.stringify({ bytes: Math.max(0, bytes) })); }
async function recount(env) {
    let bytes = 0, cursor;
    do {
        const l = await env.MEDIA.list({ cursor });
        l.objects.forEach(o => { bytes += o.size; });
        cursor = l.truncated ? l.cursor : null;
    } while (cursor);
    await setTotal(env, bytes);
    return bytes;
}
// Two saves in the same second can miss each other; the daily recount fixes it
async function addTotal(env, n) { try { await setTotal(env, await total(env) + n); } catch (e) { console.warn('count skipped', e.message); } }

async function userId(req) {
    const auth = req.headers.get('Authorization') || '';
    if (!auth.startsWith('Bearer ')) return null;
    const r = await fetch(`${SUPABASE_URL}/auth/v1/user`, { headers: { Authorization: auth, apikey: SUPABASE_KEY } });
    return r.ok ? (await r.json()).id || null : null;
}

export default {
    async fetch(req, env, ctx) {
        const origin = req.headers.get('Origin'), read = req.method === 'GET' || req.method === 'HEAD';
        const h = new Headers({ 'Access-Control-Allow-Origin': read ? '*' : ORIGINS.includes(origin) ? origin : ORIGINS[0], Vary: 'Origin' });
        const say = (error, status) => new Response(JSON.stringify(error ? { error } : { ok: true }), { status, headers: { ...Object.fromEntries(h), 'Content-Type': 'application/json' } });
        if (req.method === 'OPTIONS') {
            h.set('Access-Control-Allow-Methods', 'GET, HEAD, PUT, DELETE');
            h.set('Access-Control-Allow-Headers', 'authorization, content-type, range');
            h.set('Access-Control-Max-Age', '86400');
            return new Response(null, { status: 204, headers: h });
        }
        const m = new URL(req.url).pathname.match(PATH);
        if (!m) return say('not found', 404);
        const key = `${m[1]}/${m[2]}.${m[3]}`;

        if (read) {
            const ranged = /^bytes=(\d+-\d*|-\d+)$/.test(req.headers.get('Range') || '');
            let o;
            try { o = req.method === 'HEAD' ? await env.MEDIA.head(key) : await env.MEDIA.get(key, ranged ? { range: req.headers } : {}); }
            catch (_) { return say('range not satisfiable', 416); }
            if (!o) return say('not found', 404);
            h.set('Content-Type', TYPES[m[3]]);
            h.set('X-Content-Type-Options', 'nosniff');
            h.set('Cache-Control', 'public, max-age=31536000, immutable');
            h.set('ETag', o.httpEtag);
            h.set('Accept-Ranges', 'bytes');
            let status = 200, len = o.size;
            if (ranged && o.range && req.method === 'GET') { // iPhones ask for audio in pieces
                const r = o.range, start = r.suffix != null ? Math.max(0, o.size - r.suffix) : r.offset || 0;
                len = r.suffix != null ? o.size - start : Math.min(r.length ?? o.size, o.size - start);
                h.set('Content-Range', `bytes ${start}-${start + len - 1}/${o.size}`);
                status = 206;
            }
            h.set('Content-Length', String(len));
            return new Response(req.method === 'HEAD' ? null : o.body, { status, headers: h });
        }

        if (req.method !== 'PUT' && req.method !== 'DELETE') return say('method not allowed', 405);
        if (await userId(req) !== m[1]) return say('not allowed', 403);

        if (req.method === 'DELETE') {
            const old = await env.MEDIA.head(key);
            if (old) { await env.MEDIA.delete(key); ctx.waitUntil(addTotal(env, -old.size)); }
            return say(null, 200);
        }
        const size = Number(req.headers.get('Content-Length'));
        if (!size || size > MAX_FILE) return say('file too big', 413);
        if (await total(env) + size > MAX_TOTAL) return say('storage full', 507);
        const put = await env.MEDIA.put(key, req.body, { onlyIf: { etagDoesNotMatch: '*' }, httpMetadata: { contentType: TYPES[m[3]] } });
        if (!put) return say('already exists', 409);
        ctx.waitUntil(addTotal(env, size));
        return say(null, 200);
    },
    async scheduled(_event, env) { await recount(env); }
};
