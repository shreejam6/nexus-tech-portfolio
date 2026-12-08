# Deploying Nexus Tech to nexus-tech.co.in

The site is a static React app. `npm run build` creates a `dist/` folder, and that folder is the whole website.
The domain was bought at GoDaddy. A domain is only the name, so the site files still need a host.

**Recommended:** host for free on **Vercel**, then point the GoDaddy domain at it.
This gives free HTTPS, a global CDN, and automatic re-deploys whenever you update the code.
The project already includes `vercel.json` for this.

---

## Step 0: Before going live (in the code)

Open `src/data/site.js` and replace every value marked `PLACEHOLDER`:

- company legal name
- email and careers email (for example `hello@nexus-tech.co.in`)
- phone number
- office address
- business hours
- social links

Then run:

```powershell
npm run build
```

The domain `https://www.nexus-tech.co.in` is already set for canonical URLs, Open Graph tags, `sitemap.xml` and `robots.txt`.

---

## Option A (recommended): GitHub + Vercel + GoDaddy DNS

### 1. Put the code on GitHub

1. Create a free account at https://github.com and a new **private** repository, for example `nexus-tech-website`.
2. Install Git from https://git-scm.com if it isn't already installed.
3. In a terminal inside the `nexus-tech` folder, run:

```powershell
git init
git add .
git commit -m "Nexus Tech website"
git branch -M main
git remote add origin https://github.com/<your-username>/nexus-tech-website.git
git push -u origin main
```

`.gitignore` already excludes `node_modules`, `dist` and `.env`, so no secrets get uploaded.

### 2. Deploy on Vercel

1. Go to https://vercel.com, choose **Sign up → Continue with GitHub**, and pick the free Hobby plan.
2. Click **Add New → Project** and import `nexus-tech-website`.
3. Vercel detects **Vite** automatically. Confirm these settings:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. *(Optional)* Under **Environment Variables**, add the values from `.env.example`:
   - `VITE_WEB3FORMS_KEY` (see "Making the contact form send" below)
   - `VITE_WHATSAPP_NUMBER`
   - `VITE_GA_MEASUREMENT_ID`
   - and the others listed there

   Leave them empty for now if you don't have them yet. Until a form key is set, the forms open the visitor's email app with the enquiry filled in.
5. Click **Deploy**. After about a minute you get a live link like `nexus-tech-website.vercel.app`. Open it and check the site.

### 3. Add your domain in Vercel

1. Open the project → **Settings → Domains**.
2. Add `nexus-tech.co.in` and choose the option that also adds `www.nexus-tech.co.in`, with **nexus-tech.co.in redirecting to www.nexus-tech.co.in**.
3. Vercel then shows the DNS records it needs. Keep this page open.

The records usually look like this:

| Type  | Name | Value                  |
|-------|------|------------------------|
| A     | @    | `76.76.21.21`          |
| CNAME | www  | `cname.vercel-dns.com` |

If Vercel shows different values for your project, use **Vercel's values**.

### 4. Point GoDaddy at Vercel

1. Log in to GoDaddy and open **Domain** (left menu) → `nexus-tech.co.in` → **DNS** (or **Manage DNS**).
2. Find the existing **A** record with name **@**. It usually says "Parked" or points to a GoDaddy IP.
   - Click **Edit** and change its value to `76.76.21.21`.
   - Set TTL to 600 seconds or 1 hour, then save.
   - If there are several `@` A records, delete the extra ones so only Vercel's remains.
3. Find the **CNAME** record with name **www**. It usually points to `@`.
   - Edit it to point to `cname.vercel-dns.com`, then save.
4. If **Domain Forwarding** is switched on for this domain in GoDaddy, turn it off.
5. Do **not** touch the MX or TXT records. Those are for email.

### 5. Wait and verify

- DNS usually updates within 10–60 minutes, and can take up to 48 hours.
- In Vercel → **Settings → Domains**, both domains turn green with "Valid Configuration".
- Vercel issues the free HTTPS certificate automatically.
- Then open https://www.nexus-tech.co.in 🎉

### 6. Updating the site later

Edit the code, then run:

```powershell
git add .
git commit -m "Update"
git push
```

Vercel rebuilds and publishes automatically within about a minute.

---

## Quick alternative: deploy without GitHub (Vercel CLI)

From the `nexus-tech` folder:

```powershell
npx vercel
```

The first run asks you to log in and link a project. Then publish to production:

```powershell
npx vercel --prod
```

After that, do Steps 3–5 above. Re-run `npx vercel --prod` every time you change something.

---

## Option B: GoDaddy web hosting (cPanel)

Only use this if you buy a GoDaddy **Web Hosting (cPanel)** plan. The WordPress plans GoDaddy promotes are not needed for this site.

1. Run `npm run build` locally.
2. In GoDaddy, go to **Web Hosting → Manage → cPanel Admin → File Manager**, then open `public_html`.
3. Delete the default files there.
4. Upload **everything inside** `dist/`: `index.html`, `assets/`, `images/`, `logo/`, `favicon/`, `robots.txt`, `sitemap.xml` and `.htaccess`.
   - Upload the contents of `dist`, not the `dist` folder itself.
   - In File Manager, enable **Settings → Show Hidden Files** so you can see `.htaccess`.
5. In cPanel, open **SSL/TLS Status** and run **AutoSSL** to get free HTTPS.

The included `.htaccess` does three things:

- forces HTTPS
- redirects the bare domain to `www`
- sends every page to `index.html`, so links like `/privacy-policy` work on refresh

To update the site, build again and re-upload the contents of `dist/`.

---

## Making the contact form send to your inbox (no backend needed)

1. Go to https://web3forms.com and enter **admin@nexus-tech.co.in** to get a free **Access Key**.
   - It arrives by email. The free plan covers 250 submissions a month.
2. In Vercel, open **Project → Settings → Environment Variables**.
   - Add `VITE_WEB3FORMS_KEY` with that key, and select all environments.
3. Open **Deployments**, click **⋯** on the latest deployment, then **Redeploy**.
   - The key is read when the site is built, so this step is required.
4. Send a test enquiry from the live site and check the admin inbox, including the spam folder the first time.

Until a key is set, the forms open the visitor's email app with their enquiry already filled in.
The careers form works the same way: the applicant attaches their resume in their email app.

---

## After launch (recommended)

- **Google Search Console** (https://search.google.com/search-console):
  1. Add `nexus-tech.co.in`.
  2. Verify it with the TXT record Google gives you (add it in GoDaddy DNS).
  3. Submit `https://www.nexus-tech.co.in/sitemap.xml`.
- **Business email**: set up `admin@nexus-tech.co.in` through GoDaddy Email, Google Workspace or Zoho Mail. Each provider gives you MX records to add in GoDaddy DNS.
