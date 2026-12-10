import { cfg, on, fb, uploadFile } from "./backend.js";
const $ = q => document.querySelector(q), root = $("#app");
const h = (t, a = {}, ...k) => { const e = document.createElement(t); for (const [x, v] of Object.entries(a)) x === "class" ? e.className = v : x === "text" ? e.textContent = v : x in e ? e[x] = v : e.setAttribute(x, v); e.append(...k); return e };
const csv = s => s.split(",").map(x => x.trim()).filter(Boolean);
const CONV = {
  csv: { to: v => (v || []).join(", "), from: csv },
  links: { to: v => (v || []).map(l => l.label + " | " + l.url).join("\n"), from: s => s.split("\n").map(l => l.split("|").map(p => p.trim())).filter(p => p[1]).map(p => ({ label: p[0] || "Link", url: p[1] })) }
};
const COLORS = ["blue", "amber", "rose", "green", "violet"];
const FIELDS = {
  certs: [{ k: "title", l: "Title" }, { k: "issuer", l: "Issuer" }, { k: "type", l: "Type", o: ["certificate", "badge", "simulation"] }, { k: "category", l: "Category", cat: 1 }, { k: "date", l: "Date (for example 2026-10)" }, { k: "verify", l: "Verify link" }, { k: "file", l: "Image or PDF", file: 1 }],
  projects: [{ k: "title", l: "Title" }, { k: "category", l: "Category", cat: 1 }, { k: "role", l: "Role (for example Thesis · solo)" }, { k: "color", l: "Line color", o: COLORS }, { k: "blurb", l: "Description", a: 1 }, { k: "tags", l: "Tags, separated by commas", t: "csv" }, { k: "links", l: "Links, one per line as Label | URL", t: "links", a: 1 }],
  profile: [{ k: "name", l: "Name" }, { k: "caption", l: "Hero caption (small italic line above the headline)" }, { k: "headline", l: "Headline" }, { k: "colophon", l: "Colophon, two short lines separated by commas", t: "csv" }, { k: "bio", l: "Bio", a: 1 }, { k: "email", l: "Email" }, { k: "github", l: "GitHub URL" }, { k: "linkedin", l: "LinkedIn URL" }, { k: "resume", l: "Resume path or URL" }, { k: "route", l: "Route labels (5, separated by commas)", t: "csv" }, { k: "cp", l: "Project categories, separated by commas", t: "csv" }, { k: "cc", l: "Certificate categories, separated by commas", t: "csv" }]
};
// Builds a form; get() resolves to the values (uploading a chosen file first).
const form = (fields, val = {}, cats = []) => {
  const ctl = {}, dl = h("datalist", { id: "dl" }, ...cats.map(c => h("option", { value: c })));
  const el = h("div", { class: "form" }, dl, ...fields.map(x => {
    const cur = val[x.k]; let c;
    if (x.o) c = h("select", {}, ...x.o.map(o => h("option", { text: o, selected: o === cur })));
    else if (x.a) c = h("textarea", { rows: 4, value: x.t ? CONV[x.t].to(cur) : cur || "" });
    else c = h("input", { value: x.t ? CONV[x.t].to(cur) : cur || "", ...(x.cat ? { list: "dl", placeholder: "Pick one or type a new one" } : {}) });
    ctl[x.k] = c;
    const kids = [h("span", { text: x.l }), c];
    if (x.file) { ctl._f = h("input", { type: "file", accept: "image/*,.pdf" }); kids.push(ctl._f, h("p", { class: "hint", text: "Choose a file to upload it, or paste a link in the box above." })) }
    return h("label", {}, ...kids);
  }));
  const get = async () => {
    const o = {};
    fields.forEach(x => o[x.k] = x.t ? CONV[x.t].from(ctl[x.k].value) : ctl[x.k].value.trim());
    const fl = ctl._f && ctl._f.files[0];
    if (fl) { o.file = await uploadFile(fl); o.pdf = /pdf/i.test(fl.type) }
    return o;
  };
  return { el, get };
};
const st = { tab: "certs", msg: "", err: false, has: false, profile: {}, categories: { projects: [], certs: [] }, projects: [], certs: [] };
let db, auth, f, u;
const load = async () => {
  const q = n => f.getDocs(f.query(f.collection(db, n), f.orderBy("order", "desc")));
  const [p, pr, ce] = await Promise.all([f.getDoc(f.doc(db, "site", "profile")), q("projects"), q("certs")]);
  const d = x => x.docs.map(s => ({ ...s.data(), id: s.id }));
  Object.assign(st, { has: p.exists() }, p.exists() ? p.data() : {}, { projects: d(pr), certs: d(ce) });
};
const run = async (fn, ok) => { try { await fn(); await load(); st.msg = ok; st.err = false } catch (e) { st.msg = e.message; st.err = true } draw() };
const cats = col => [...new Set([...((st.categories || {})[col] || []), ...st[col].map(x => x.category)].filter(Boolean))];
const edit = (col, it) => {
  const fm = form(FIELDS[col], it, cats(col));
  $("#edit").replaceChildren(h("h2", { text: it.id ? "Edit" : "Add" }), fm.el,
    h("div", { class: "row" }, h("button", { class: "btn main", text: "Save", onclick: () => run(async () => {
      const v = await fm.get(); if (!v.title) throw new Error("Add a title first.");
      const data = { ...v, order: it.order || Date.now() };
      if (!v.file && it.file) data.file = it.file;
      it.id ? await f.setDoc(f.doc(db, col, it.id), data) : await f.addDoc(f.collection(db, col), data);
    }, "Saved.") }), h("button", { class: "btn", text: "Cancel", onclick: () => $("#edit").replaceChildren() })));
  $("#edit").scrollIntoView({ behavior: "smooth" });
};
const listView = col => h("div", {}, h("button", { class: "btn main", text: "Add " + (col === "certs" ? "certificate or badge" : "project"), onclick: () => edit(col, {}) }),
  ...st[col].map(it => h("div", { class: "row" }, h("span", { text: it.title + (it.category ? " · " + it.category : "") }),
    h("button", { class: "btn", text: "Edit", onclick: () => edit(col, it) }),
    h("button", { class: "btn", text: "Delete", onclick: () => confirm("Delete " + it.title + "?") && run(() => f.deleteDoc(f.doc(db, col, it.id)), "Deleted.") }))),
  h("div", { id: "edit" }));
const profileView = () => {
  const fm = form(FIELDS.profile, { ...st.profile, cp: (st.categories || {}).projects, cc: (st.categories || {}).certs });
  return h("div", {}, fm.el, h("div", { class: "row" }, h("button", { class: "btn main", text: "Save details", onclick: () => run(async () => {
    const { cp, cc, ...profile } = await fm.get();
    await f.setDoc(f.doc(db, "site", "profile"), { profile, categories: { projects: cp, certs: cc } });
  }, "Saved.") })));
};
const importView = () => h("div", {}, h("p", { text: "Your database is empty. Import what’s in data.js to start from your current site." }),
  h("button", { class: "btn main", text: "Import data.js", onclick: () => run(async () => {
    const S = window.SITE; let i = 0;
    await f.setDoc(f.doc(db, "site", "profile"), { profile: S.profile, categories: S.categories });
    for (const col of ["projects", "certs"]) for (const it of S[col]) await f.addDoc(f.collection(db, col), { ...it, order: Date.now() - i++ });
  }, "Imported.") }));
const draw = () => {
  const tabs = [["certs", "Certificates and badges"], ["projects", "Projects"], ["profile", "Details and categories"]];
  root.replaceChildren(
    h("div", { class: "top" }, h("h1", { text: "Edit site" }), h("a", { class: "btn", href: "index.html", text: "View site" }), h("button", { class: "btn", text: "Sign out", onclick: () => u.signOut(auth) })),
    ...(st.msg ? [h("div", { class: "msg" + (st.err ? " err" : ""), role: "status", text: st.msg })] : []),
    ...(!st.has ? [importView()] : [
      h("div", { class: "tabs" }, ...tabs.map(([k, l]) => h("button", { class: "chip", "aria-pressed": String(st.tab === k), text: l, onclick: () => { st.tab = k; st.msg = ""; draw() } }))),
      st.tab === "profile" ? profileView() : listView(st.tab)]));
};
const signin = (note) => root.replaceChildren(h("h1", { text: "Admin" }), ...(note ? [h("p", { text: note })] : []),
  h("button", { class: "btn main", text: "Sign in with Google", onclick: () => u.signInWithPopup(auth, new u.GoogleAuthProvider()).catch(e => signin(e.message)) }));
if (!on()) root.replaceChildren(h("h1", { text: "Admin" }), h("p", { text: "The backend isn’t set up yet. Fill in config.js by following SETUP.md." }));
else {
  ({ db, auth, f, u } = await fb());
  let note = "";
  u.onAuthStateChanged(auth, async user => {
    if (!user) return signin(note);
    if (user.email !== cfg.adminEmail) { note = "That account can’t edit this site."; return u.signOut(auth); }
    note = "";
    await run(async () => {}, "");
  });
}
