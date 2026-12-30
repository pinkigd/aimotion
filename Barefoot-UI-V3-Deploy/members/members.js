/* Shared by the library, pricing, login and account pages. */
(() => {
  const C = window.BAREFOOT_MEMBERS || {}, open = !!(C.supabaseUrl && C.supabaseKey);
  const me = document.currentScript, root = new URL('../', me.src);          // the library's own folder
  const at = p => new URL(p, root).href;
  const state = { user: null, member: false, plan: '', until: '' }, P = C.plans, onSale = !!(P.monthly.buyUrl || P.yearly.buyUrl);
  const lib = () => new Promise((ok, no) => { const s = document.createElement('script'); s.src = at('members/supabase.js'); s.onload = ok; s.onerror = no; document.head.append(s); });
  let db = null;
  const load = async () => {
    if (!open) return state;                                              // accounts are not switched on yet
    if (!db) { await lib(); api.db = db = window.supabase.createClient(C.supabaseUrl, C.supabaseKey); }
    const { data } = await db.auth.getSession(); state.user = data.session?.user || null; state.member = false; state.plan = state.until = '';
    if (state.user) { const { data: row } = await db.from('members').select('plan,expires_at').maybeSingle(); if (row && new Date(row.expires_at) > new Date()) { state.member = true; state.plan = row.plan; state.until = row.expires_at; } }
    return state;
  };
  // Pro prompts live in the database. It returns a row only to a paying member; this page just asks.
  const prompt = async id => { const { data, error } = await db.from('pro_prompts').select('prompt').eq('design_id', id).maybeSingle(); if (error) throw error; return data?.prompt || null; };
  const checkout = plan => { if (!P[plan]?.buyUrl) return ''; const u = new URL(P[plan].buyUrl); if (state.user) { u.searchParams.set('email', state.user.email); u.searchParams.set('metadata_user_id', state.user.id); } return u.href; };
  const api = window.Barefoot = { C, P, open, onSale, db, at, state, load, prompt, checkout };
  const ready = api.ready = load().catch(() => state);

  // ---------- Additions inside the library app ----------
  const app = document.getElementById('root'); if (!app) return;
  const el = (tag, cls, text, href) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; if (href) e.href = href; return e; };
  const dress = () => {
    for (const nav of app.querySelectorAll('.top-nav,.top-drop')) if (!nav.querySelector('.bf-pricing')) nav.append(el('a', 'bf-pricing', 'Pricing', at('pricing/')));
    const cta = app.querySelector('.top-cta');
    if (cta && open) { let a = app.querySelector('.bf-login'); if (!a) { a = el('a', 'bf-login'); cta.before(a); } const t = state.user ? 'Account' : 'Log in'; if (a.textContent !== t) { a.textContent = t; a.href = at(state.user ? 'account/' : 'login/'); } }
    const go = app.querySelector('.paid-go'), id = location.hash.match(/^#\/design\/([\w-]+)/)?.[1];
    if (go && id) {
      const key = id + state.member; let box = go.querySelector('.bf-buy');
      if (box?.dataset.key === key) return; box?.remove();
      box = el('div', 'bf-buy'); box.dataset.key = key; go.classList.add('bf');
      if (state.member) {
        const b = el('button', 'btn btn-main', 'Copy the full prompt'), s = el('span', '', 'Included in your plan.'); b.type = 'button';
        b.onclick = async () => { b.disabled = true; try { const t = await prompt(id); if (!t) s.textContent = 'This prompt is being prepared. Please check back soon.'; else { await navigator.clipboard.writeText(t); s.textContent = 'Copied. Paste it into your AI builder.'; } } catch { s.textContent = 'That did not work. Please try again.'; } b.disabled = false; };
        box.append(b, s);
      } else box.append(el('a', 'btn btn-main', 'Go Unlimited', at('pricing/')), el('span', '', 'Every Pro prompt from $' + P.monthly.price + ' a month.' + (onSale ? '' : ' Opening soon.')));
      go.append(box);
    }
  };
  new MutationObserver(dress).observe(app, { childList: true, subtree: true }); addEventListener('hashchange', dress);
  dress(); ready.then(dress);
})();
