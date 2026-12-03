# Ginger Mesias — Portfolio

A black-and-purple animated portfolio site with a slowly moving background. It has a hero, a scrolling tools row, services, a filterable project gallery, short-form videos in phone frames, an experience timeline, testimonials, a "Start a project" band, resume buttons, social links, and a contact form that emails you each message.

It's plain HTML, CSS and JavaScript: there is no build step and nothing to install.

---

## What's left to add (checklist)

All of these are edits to `content.js`, plus uploads to the `assets` folders. The "Editing your site later" section below shows how.

- [ ] **Testimonials:** send Kevin, Tanya, Jonathan and Chinonyelum their draft quote to approve or edit. Paste in any changes, then delete each `sample: true` line. Fill in Chinonyelum's role (e.g. "Owner, Business Name").
- [ ] **Short-form videos:** upload MP4s to `assets/videos`, then set `src` for each video (and change "Video title 1" etc. to real titles).
- [ ] **Projects:** replace the 10 sample projects with real ones. Upload screenshots to `assets/projects` and add `image` and `link`, then delete `sample: true`.
- [ ] **KSMVP role:** change `"2026 – Present"` to your real start month (e.g. `"Jan 2026 – Present"`) in `content.js`, and in your resume too.
- [ ] **Resume:** to swap in a newer resume, upload the PDF to `assets/` with the same name, `Ginger-Mesias-Resume.pdf`, and every "View resume" button picks it up.
- [ ] **All done?** Set `showSampleBadges: false`.

---

## Part 1 — Put it on GitHub (about 10 minutes)

1. **Unzip** `portfolio-site.zip` on your computer. You'll get a folder called `portfolio`.
2. Go to **github.com** and sign up or log in.
3. Click the **+** in the top-right corner, then **New repository**.
   - Repository name: `portfolio` (or `ginger-portfolio`)
   - Choose **Public**
   - Don't tick "Add a README" (you already have one)
   - Click **Create repository**
4. On the next page, click the link **uploading an existing file**.
5. Open the `portfolio` folder on your computer, select **everything inside it** (`index.html`, `style.css`, `script.js`, `content.js`, `vercel.json`, `README.md`, and the `api` and `assets` folders), and drag it into the GitHub page.
   - **Already have the site on GitHub?** Open your repository, click **Add file → Upload files**, drag in the same files and folders, and click **Commit changes**. Files with the same name are replaced, and Vercel republishes in about a minute.
   - Drag the files and folders, **not the zip** and not the outer `portfolio` folder.
   - Use Chrome or Edge so the folders keep their structure.
6. Scroll down and click **Commit changes**.
7. Check the repository page. You should see `api`, `assets`, `index.html` and the other files at the top level.

> Hidden files like `.gitignore` may not upload by drag-and-drop. That's fine; the site doesn't need it.

## Part 2 — Publish it on Vercel (about 5 minutes)

1. Go to **vercel.com**, click **Sign Up**, choose the **Hobby** (free) plan and **Continue with GitHub**. Approve the connection.
2. In the Vercel dashboard click **Add New… → Project**.
3. Find your `portfolio` repository in the list and click **Import**.
   - If it isn't listed, click **Adjust GitHub App Permissions** and give Vercel access to that repository.
4. On the settings screen:
   - Framework Preset: **Other**
   - Root Directory: leave as `./`
   - Leave Build and Output settings empty
5. Click **Deploy**. After about a minute you'll see a "Congratulations" screen.

## Part 3 — Open your site

- Click **Continue to Dashboard → Visit**. Your address looks like **`https://portfolio-ginger.vercel.app`**. Bookmark it and share it.
- To find it later: log in to vercel.com → click the project → the link under **Domains**.
- To use a nicer name: Project → **Settings → Domains**. You can rename the free `.vercel.app` address, or connect a domain you bought.

## Part 4 — Turn on the contact form

The form sends each message to your inbox through **Resend**, a free email service.

1. Sign up at **resend.com** with the same email you want messages sent to.
2. Go to **API Keys → Create API Key**, name it `portfolio`, and copy the key. It starts with `re_`.
3. In Vercel, open your project → **Settings → Environment Variables** and add two variables:
   - `RESEND_API_KEY` = the key you copied
   - `CONTACT_TO_EMAIL` = your email address (the one you signed up to Resend with)
4. Go to **Deployments**, click **⋯** on the newest one, then **Redeploy**.
5. Test it: fill in the form on your live site and check your inbox (and the spam folder the first time).

Until you connect your own domain in Resend, Resend only delivers to the email you signed up with, so keep `CONTACT_TO_EMAIL` as that address.

---

## Editing your site later

Everything you'll change is in **`content.js`**. You can edit it right on GitHub:

1. Open your repository on github.com → click `content.js` → click the **pencil icon** (Edit).
2. Make your changes. Only change the text **between the quotes**, and keep the commas.
3. Click **Commit changes**. Vercel republishes the site automatically in about a minute.

| To change… | Edit this in `content.js` |
|---|---|
| Name, headline, intro, quote | `name`, `role`, `intro`, `quote` |
| Hero photo | already set to `assets/ginger.webp`. To change it, upload a new one to `assets/` and update `photo` |
| Email, location, social links | `email`, `location`, `socials` (an empty url hides the link; `icon` can be email, linkedin, facebook, onlinejobs, tiktok or whatsapp) |
| Resume buttons | `resume` (path to the PDF; `""` hides all the buttons) |
| Tools in the scrolling row | `tools` |
| Projects | `projects` (screenshot: `image: "assets/projects/name.jpg"`, live link: `link`) |
| Phone videos | `videos` (see below) |
| Jobs, education, skills | `experience`, `education`, `skills` |
| Testimonials | `testimonials` |

Anything with `sample: true` shows a **SAMPLE** tag. Replace it with your real work and delete that line. When every sample is gone, set `showSampleBadges: false`.

**If the page goes blank after an edit**, it's almost always a missing comma or quote. On GitHub, open `content.js` → **History**, compare with the last version that worked, and fix or revert that line.

## Adding your short-form videos to the phones

**Option A: upload the video file (recommended)**

1. Export each video as **MP4, vertical 1080×1920**, ideally **under 20 MB**. GitHub's website accepts files up to 25 MB. CapCut's "1080p, recommended" export works well.
2. On GitHub, open the `assets/videos` folder → **Add file → Upload files** → drag in your videos, e.g. `clip-1.mp4`, `clip-2.mp4` → **Commit changes**.
3. Open `content.js` and fill in each video:

```js
videos: [
  { title: "How we doubled bookings", platform: "TikTok", src: "assets/videos/clip-1.mp4", youtube: "", poster: "" },
  ...
]
```

**Option B: use a YouTube Short.** Copy the ID from the link (in `youtube.com/shorts/AbC123xyz` it's `AbC123xyz`) and set `youtube: "AbC123xyz"` with `src: ""`.

Optionally add a cover image for each video (a screenshot of the first frame, `assets/videos/clip-1.jpg`) and set `poster` to it.

Want more or fewer phones? Add or delete `{ ... },` lines in `videos`.

## Adding project screenshots

Upload to `assets/projects` the same way, then set `image: "assets/projects/your-file.jpg"` on that project. Landscape images around 1600×1000 look best.

---

## Files

```
index.html        page structure (also edit <title> here for Google)
style.css         design and animations
script.js         filters, marquee, video players, slider, form
content.js        all your words, projects and videos  ← edit this
api/contact.js    contact form email function (runs on Vercel)
assets/           favicon, your photo, resume PDF, floating background shapes (assets/shapes), project screenshots, videos
vercel.json       clean URLs + basic security headers
```
