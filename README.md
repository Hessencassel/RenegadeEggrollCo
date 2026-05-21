# Renegade Roll Co. — Website

Hand crafted. Hand rolled. Ready to launch on Netlify.

This is a fully static site with one HTML page, one stylesheet, one script, and a working catering inquiry form powered by Netlify Forms. No build step. No dependencies. Drag and drop deployment.

## Files

```
renegade-roll-co/
├── index.html          # Main landing page
├── thank-you.html      # Form submission confirmation
├── styles.css          # All styles
├── script.js           # Mobile menu, scroll reveals, smooth scroll
├── netlify.toml        # Netlify config (headers, caching, redirects)
├── favicon.svg         # Site icon
├── robots.txt          # Search engine instructions
└── README.md           # This file
```

## Deploy to Netlify

There are three ways to deploy. Pick whichever is easiest.

### Option 1: Drag and drop (fastest)

1. Go to https://app.netlify.com/drop
2. Drag the entire `renegade-roll-co` folder onto the page
3. Site goes live immediately on a random `*.netlify.app` URL
4. From the site dashboard, go to **Site settings → Change site name** to set something like `renegaderollco.netlify.app`
5. Go to **Domain management → Add custom domain** to point your real domain (renegaderollco.com) at it

### Option 2: Connect a GitHub repo (recommended for ongoing edits)

1. Push this folder to a GitHub repo
2. In Netlify, click **Add new site → Import an existing project**
3. Connect GitHub, select the repo
4. Build settings: leave **Build command** empty, set **Publish directory** to `.`
5. Click **Deploy**
6. Every push to the main branch will auto-deploy

### Option 3: Netlify CLI

```bash
npm install -g netlify-cli
cd renegade-roll-co
netlify deploy --prod
```

## Custom Domain Setup

Once the site is deployed:

1. **Buy the domain** (Namecheap, Google Domains, Cloudflare Registrar, etc.). Recommended: `renegaderollco.com`
2. In Netlify, go to **Domain management → Add custom domain**
3. Either point your domain's nameservers to Netlify DNS (easiest), or add A and CNAME records at your current registrar
4. Netlify will auto-issue a free Let's Encrypt SSL certificate within a few minutes

## Catering Form

The form on the page uses **Netlify Forms**. After your first deploy, Netlify will automatically detect the form and start accepting submissions.

### To see submissions

1. Go to your Netlify site dashboard
2. Click **Forms** in the sidebar
3. You'll see `catering-inquiry` listed once the first submission arrives

### To get email notifications

1. In the Netlify dashboard, go to **Forms → Settings & usage → Form notifications**
2. Add an email notification for the `catering-inquiry` form
3. Every submission will email you (and your partner) automatically

### Spam protection

The form includes a hidden honeypot field (`bot-field`) that catches most spam bots. If you start getting spam, you can enable Netlify's reCAPTCHA in the form settings, or add `data-netlify-recaptcha="true"` to the form tag.

## Things to Update Before Going Live

The site is fully functional but a few things still have placeholders:

1. **Social media links** — `index.html` has `href="#"` on the three social icons. Replace these with your actual Instagram, TikTok, and Facebook URLs once the handles are claimed.
2. **Open Graph image** — Add an `og:image` meta tag once you have a hero photo of the trailer. The tag goes in the `<head>` and points to an absolute URL of the image.
3. **Domain references** — `robots.txt` and the canonical URL references assume `renegaderollco.com`. Update these if you go with a different domain.
4. **Photos** — The current design is type-driven and graphic, no photos required. But adding 2 to 3 real photos of food, the trailer, and a customer scene would strengthen the site significantly. They'd slot into the hero, manifesto, and schedule sections.
5. **Menu prices** — The prices are pulled from the business plan. Update once you finalize your actual menu pricing.
6. **The "Most Wanted" badge** on Philly Cheesesteak — change this if a different signature ends up being your most popular.

## Browser Support

Works in all modern browsers (Chrome, Safari, Firefox, Edge, mobile Safari, Chrome Android). Uses CSS features that require a browser from 2021 or newer. No support for Internet Explorer.

## Performance

- No JavaScript framework, no build step
- Fonts loaded from Google Fonts with `preconnect`
- All CSS and JS in a single file each, no HTTP/2 push needed
- Aggressive caching headers on static assets via `netlify.toml`
- Should score 95+ on Lighthouse Performance, SEO, and Best Practices

## Editing the Site

The site is hand written HTML, CSS, and JavaScript. No build tools required. To make changes:

1. Edit the relevant file in any text editor (VS Code, Notepad++, etc.)
2. Save the file
3. If using GitHub deployment: commit and push. Netlify auto-deploys.
4. If using drag-and-drop: re-drag the folder to Netlify, or use the CLI.

## Brand Voice Reference

When writing new content, lean into the established voice:

- Confident, not arrogant
- Direct, not aggressive
- Punchy short sentences
- Honest about what we do and don't do
- American, blue-collar craft
- Never corporate. Never preachy.

Good: *"Hand wrapped. No machines. No shortcuts."*
Bad: *"We pride ourselves on our commitment to handcrafted quality."*

---

Hand Rolled. Our Way.
