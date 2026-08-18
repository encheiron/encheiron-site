# Encheiron — Company Website

A dark, minimal, glassmorphic marketing site for a Nigerian software startup building web apps, mobile apps, SaaS platforms, and assistive hardware.

## Structure

```
company-site/
├── index.html          Home page (hero, what we build, why we build, featured products, process, stats, CTA)
├── products.html        Product grid
├── blog.html            Blog listing
├── contact.html         Contact form + info
├── css/
│   └── style.css        Glassmorphism, glow, floating animation, custom tokens
├── js/
│   ├── app.js            Sticky nav, mobile menu, active link, stat counters, form demo
│   └── aos-init.js       AOS (Animate On Scroll) initialization
└── README.md
```

## Tech

- Plain HTML + Tailwind CSS (via CDN, no build step)
- AOS (Animate On Scroll) for fade/zoom scroll animations
- Vanilla JS for nav, mobile menu, animated counters, and the contact form demo

## Running it

No build step needed — just open `index.html` in a browser, or serve the folder with any static server:

```bash
npx serve .
```

## Brand tokens

| Token            | Value      |
|------------------|------------|
| Primary (Violet) | `#7C3AED`  |
| Accent (Lime)    | `#A3E635`  |
| Background       | `#09090B`  |
| Surface          | `#18181B`  |
| Text             | `#FAFAFA`  |
| Secondary text   | `#A1A1AA`  |

Cards use 24px corner radius, glassmorphic surfaces, soft glow on primary buttons, and AOS fade-left / fade-right / zoom-in scroll animations. The CTA button on the homepage uses a gentle floating bounce.

## Customizing

- Swap the placeholder email/phone in `contact.html` for real details.
- Replace the "F" logo mark and "Encheiron" name throughout if you want a different brand name.
- The dashboard/app mockups are hand-built SVG/CSS placeholders — swap in real product screenshots or a video file (`assets/videos/hero.mp4`) in the hero section when ready.
- The contact form currently only simulates a submission client-side — wire it up to your form backend or email service (Formspree, Resend, etc.) to actually receive messages.
