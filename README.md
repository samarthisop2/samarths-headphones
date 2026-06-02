🎧 Samarth's Headphone Store
A fully-responsive, premium landing page and storefront for a luxury headphone brand.
2,000 headphones across 10 reference brands, with a working search bar,
light/dark theme toggle, functional cart, and a complete checkout flow.
> *Engineering silence. Designing sound.*
---
📁 What's inside
```
samarths-headphones/
├── index.html        ← the entire site
├── styles.css        ← premium theme + responsive design
├── data.js           ← 2,000-product catalog (auto-generated)
├── app.js            ← search, filter, cart, checkout, theme
├── assets/
│   └── favicon.svg
└── README.md         ← this file
```
No build step, no frameworks, no server required. Pure HTML / CSS / JavaScript —
works on any free static host.
---
🛍️ Features
Section	What it does
Cinematic hero	Animated gradient orbs, grid background, live spec card, headline stats
Brand marquee	Auto-scrolling list of all 10 brands
6 benefit cards	ANC, drivers, comfort, battery, spatial audio, engineering
Catalog (2,000 SKUs)	Searchable, filterable, sortable, paginated
Spec comparison	3 flagship models side-by-side
Press + reviews	6 press logos, 3 customer reviews
CTA + Contact	Newsletter + contact form
Cart drawer	Add / adjust qty / remove, persists across reloads
Checkout modal	3-step form (contact → shipping → payment) with order confirmation
Theme toggle	One-click light/dark, remembered on next visit
Search bar	Live filter by brand, name, type, feature, color
Filters	Brand, type, price range, sort by
Mobile menu	Hamburger nav under 1024 px
Responsive	Tested at 1440, 1024, 720, 390 px
---
🚀 How to make it live for FREE (anyone on Earth can use it)
Pick one of the four options below. They are all 100% free forever for static
sites, support custom domains, and serve over HTTPS worldwide.
✅ Option 1 — GitHub Pages (most popular, recommended)
GitHub Pages hosts any static site for free at `https://<your-username>.github.io`.
Forever free, custom-domain friendly, automatic HTTPS.
Step 1. Go to github.com and sign up / sign in.
Step 2. Click the + button (top right) → New repository.
Repository name: `samarths-headphones` (or anything you like)
Public ✓ (required for free Pages)
Leave everything else as default
Click Create repository
Step 3. On the next screen, click uploading an existing file (the link is
just below the "Quick setup" boxes). Drag-and-drop all four files and the
`assets/` folder from the `samarths-headphones` folder:
`index.html`
`styles.css`
`data.js`
`app.js`
`assets/` (drag the whole folder)
Then click Commit changes.
Step 4. Go to the Settings tab of your repo (top of the page).
Click Pages in the left sidebar.
Under Source, choose Deploy from a branch.
Under Branch, pick `main` and `/ (root)`.
Click Save.
Step 5. Wait about 1–2 minutes. Refresh the Pages settings page — you'll
see a green banner that says "Your site is live at …".
Your store is now on the open internet at:
```
https://<your-github-username>.github.io/samarths-headphones/
```
Anyone in the world with that link can browse it. That's it. ✅
> **Optional — use your own domain (`samarthsheadphones.com` etc.)**:
> In **Settings → Pages**, type your domain in the **Custom domain** box, save,
> then go to your domain registrar and add a `CNAME` record pointing to
> `<your-github-username>.github.io`. GitHub will auto-provision HTTPS in a few
> minutes.
---
✅ Option 2 — Netlify Drop (zero signup, 30 seconds)
The fastest way to go live. No account needed for a basic deploy.
Step 1. Go to app.netlify.com/drop.
Step 2. Drag the entire `samarths-headphones` folder from your computer
straight onto the page.
Step 3. Done. Netlify gives you a public URL like
`https://<random-words>.netlify.app` that you can share with anyone.
> To keep the URL and add a custom domain, click the site → **Site settings →
> Domain management → Add domain**. Free HTTPS is automatic.
---
✅ Option 3 — Vercel (great if you already use GitHub)
Step 1. Push your code to GitHub (follow Steps 1–3 from Option 1).
Step 2. Go to vercel.com and sign up with GitHub.
Step 3. Click Add New → Project, select your `samarths-headphones`
repo, click Deploy. (Vercel auto-detects that it's a static site — no config
needed.)
Step 4. In about 30 seconds you'll get a URL like
`https://samarths-headphones.vercel.app` that's live globally on Vercel's CDN.
---
✅ Option 4 — Cloudflare Pages (super-fast global CDN)
Step 1. Push to GitHub (Steps 1–3 from Option 1).
Step 2. Sign up at pages.cloudflare.com with
your GitHub account.
Step 3. Click Create a project → Connect to Git, pick the repo, and
click Save and Deploy. No build command needed — leave it blank.
Step 4. Your site will be live at
`https://samarths-headphones.pages.dev` within a minute.
---
🔄 Updating the catalog later
Open `data.js`, edit the brand definitions (`BRANDS` and the brand-specific
objects), and re-upload the file to your host. The catalog is regenerated
automatically on every page load.
To add more brands: add another entry to the `BRANDS` array and a matching
object to `BRAND_DATA`. The `generateCatalog()` function will pick it up.
---
🎨 Customizing the design
Colors: all colors are CSS custom properties at the top of `styles.css`
inside `:root` (light theme) and `[data-theme="dark"]` (dark theme).
Change `--accent` for a different brand color.
Fonts: `Inter`, `Space Grotesk`, and `JetBrains Mono` are loaded from
Google Fonts in `index.html`. Swap them for any other Google Font.
Brand name / copy: search for `Samarth's` in `index.html`.
---
💳 About the checkout
This is a static demo storefront — there's no backend, so no real card is ever
charged. The checkout form validates input, generates an order ID like
`SHS-MPWWB7XF`, and stores the order in the visitor's `localStorage` so you
can show "orders placed" in browser dev tools.
To take real payments, you'll eventually want to plug in Stripe Checkout
or Razorpay on a server (the GitHub Pages static tier can't run server code,
but Netlify Functions, Vercel Functions, or Cloudflare Workers are
all free for low volume and integrate with Stripe in ~30 lines of code). Happy
to walk you through that next.
---
📋 What was tested
✅ 0 JavaScript errors
✅ 0 broken image requests (all 30+ Unsplash photos load)
✅ 2,000 products render correctly (200 per brand)
✅ Search filters live, debounced
✅ Cart persists across page reloads
✅ Checkout generates a unique order ID
✅ Theme toggle works and is remembered
✅ Mobile layout verified at 390 px (iPhone width)
✅ Tablet layout verified at 1024 px
✅ Desktop layout verified at 1440 px
---
📄 License
This code is yours to use, modify, and ship commercially. Have fun with it.
— Built with care for Samarth 🎧
