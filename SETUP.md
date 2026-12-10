# Backend setup (about 20 minutes, no credit card)

Stack: Firebase Auth + Firestore (free Spark plan) for your data and login, Cloudinary (free) for certificate files.
If you skip Cloudinary you can still paste links to files hosted elsewhere.

## 1. Firebase
1. console.firebase.google.com → Add project (turn Analytics off). Stay on the Spark plan.
2. Build → Authentication → Get started → Sign-in method → enable Google.
3. Authentication → Settings → Authorized domains → add your deployed domain (for example `yourname.vercel.app`). `localhost` is already there.
4. Build → Firestore Database → Create database → production mode, a region near you.
5. Firestore → Rules → paste this, replace the email, Publish:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{db}/documents {
    match /{doc=**} {
      allow read: if true;
      allow write: if request.auth != null
        && request.auth.token.email == "you@gmail.com"
        && request.auth.token.email_verified == true;
    }
  }
}
```
6. Project settings (gear) → Your apps → Web (</>) → register → copy the `firebaseConfig` values into `config.js` (apiKey, authDomain, projectId, appId). These are safe to publish; the rules protect your data.
7. Set `adminEmail` in `config.js` to the same Google account as in the rules.

## 2. Cloudinary (optional, for uploads)
1. cloudinary.com → free account. Copy your Cloud name.
2. Settings → Upload → Upload presets → Add → Signing mode: Unsigned, Folder: `portfolio`, allowed formats `jpg,png,webp,pdf`, max file size 10 MB. Save, copy the preset name.
3. Put both into `config.js`. If PDFs fail to open later, check Settings → Security for the option that allows PDF delivery.

## 3. Run it
The site now loads code as modules, so it will not work by double-clicking `index.html`. Use VS Code "Live Server" or run `npx serve` in this folder.
1. Open `/admin.html`, sign in with Google, click "Import data.js" once.
2. From then on, add and edit everything in the admin page. Edits show on the public site immediately.

## 4. Deploy
Push this folder to GitHub and deploy on Vercel or Cloudflare Pages (no build command). Remember step 1.3.

## Editing the Background section
Education, skills and training come from the `background` block in `data.js`. They are not in the admin page yet, so edit that block and redeploy.
