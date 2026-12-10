const B = "https://www.gstatic.com/firebasejs/10.14.1/";
export const cfg = window.CONFIG || {};
export const on = () => !!(cfg.firebase && cfg.firebase.projectId);
let lib;
export async function fb() {
  if (lib) return lib;
  const [a, f, u] = await Promise.all([import(B + "firebase-app.js"), import(B + "firebase-firestore.js"), import(B + "firebase-auth.js")]);
  const app = a.initializeApp(cfg.firebase);
  return (lib = { db: f.getFirestore(app), auth: u.getAuth(app), f, u });
}
// Public site: read from Firestore, fall back to data.js if anything is missing or fails.
export async function loadSite(fallback) {
  if (!on()) return fallback;
  try {
    const { db, f } = await fb();
    const q = n => f.getDocs(f.query(f.collection(db, n), f.orderBy("order", "desc")));
    const [p, pr, ce] = await Promise.all([f.getDoc(f.doc(db, "site", "profile")), q("projects"), q("certs")]);
    if (!p.exists()) return fallback;
    const d = x => x.docs.map(s => ({ ...s.data(), id: s.id }));
    return { ...p.data(), projects: d(pr), certs: d(ce) };
  } catch (e) { console.warn("Backend unavailable, using data.js", e); return fallback; }
}
export async function uploadFile(file) {
  const c = cfg.cloudinary || {};
  if (!c.cloudName) throw new Error("Add your Cloudinary details to config.js, or paste a file URL instead.");
  const fd = new FormData(); fd.append("file", file); fd.append("upload_preset", c.uploadPreset);
  const r = await fetch(`https://api.cloudinary.com/v1_1/${c.cloudName}/auto/upload`, { method: "POST", body: fd });
  const j = await r.json();
  if (!r.ok) throw new Error((j.error && j.error.message) || "Upload failed");
  return j.secure_url;
}
