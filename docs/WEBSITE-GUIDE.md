# PlugNet website guide

> Location: `docs/WEBSITE-GUIDE.md` · Site: https://plugnetwebenterprise.com.ng (GitHub Pages, `CNAME`) · Last updated: **19 Dec 2026**

The company website for PlugNet Web Enterprise. Plain HTML, one shared stylesheet and one small script, no build step. Push to GitHub and GitHub Pages publishes it.

## 1. Pages

| Page | What's on it |
|---|---|
| `index.html` | Hero slider (Web services, Products, PlugNet Theme, Plug AI; changes every 7 s, pauses on hover), Services, Products, Work, Insights, Plug AI, About, closing banner |
| `services.html` | Six services with a search box and filters (websites, platforms, growth, technical) |
| `products.html` | Flowbase and PulseNet (live links), A-set (request a demo), One PlugNet account |
| `work.html` | Featured work and **8 live projects** with filters (commerce, business, community) |
| `about.html` | Who we are (founded by Emmanuel Obinyan, based in Lagos, Nigeria), three areas of focus, team, how we work |
| `themes.html` | **Live demos** (Velora, WorkMode, Lifeline, opening `demos/`) and **The designs**: the same 14 designs as the mockups page (5 PlugNet originals first) |
| `mockups.html` | **11 mockup cards (14 designs)**: 5 PlugNet originals plus 6 redesigns we own, each with a pop-up and a whole-page view |
| `demos/` | The live theme demos: plain files exported from the PlugNet Themes kit (`Plugnet-themes` folder). Don't edit by hand: change the kit, run `npm run export:win`, copy `out/` here. The empty `.nojekyll` file at the top of the site must stay, or GitHub Pages hides the demos' `_next` folder |
| `insights.html` | Five marketing guides (open in a pop-up, full size link) |
| `contact.html` | Email, phone, WhatsApp, Instagram, and the project form (Basin) |
| `privacy.html`, `terms.html` | Privacy policy (Nigeria Data Protection Act 2023) and terms of use (Nigerian law, Lagos State courts). A first draft: have a lawyer review |

`expansion-preview.html`, `visual-direction.html` and `archive/` are old files kept for reference and not linked from the site.

## 2. On every page
- **Menu bar fixed at the top** on every screen size: Home, Services, Work, About, Products, Theme Designs, Mockup Designs, Insights, Contact, plus Sign in and Start a project. One line down to 1341 px wide (a little tighter from 1341–1480 px); below that the links fold into the menu button. Links that jump to a section land just below the bar.
- **Plug AI section** with a working ask box. What you type appears in the chat and the reply says Plug AI isn't open yet.
- **Closing banner** "Let's bring your vision online" with a moving constellation (not on Contact, Privacy or Terms).
- Footer with page links and Privacy and Terms.
- Moving blue-purple colour glows behind everything. Everything moving stops for people who ask their device for less motion.

## 3. Files
- `assets/site/plugnet.css`: the whole design (numbered sections: colours, moving colours, menu, buttons, cards, each page, fixed menu bar, phones).
- `assets/site/plugnet.js`: menu, Plug AI ask boxes, search and filters, the picture pop-up, hero slider, moving constellation, footer year.
- `assets/site/plugnet-wordmark.svg`: the Plugnet. logo (folded P + lugnet + blue dot) in the menu bar. `assets/site/plugnet-mark.svg`: the folded P alone (footer and small spots). `favicon.png`: the browser-tab and phone icon (the P on a dark rounded square).
- `assets/home/`: pictures used on the pages. `assets/insights/`: the full-size guides.
- Placeholder links until the PlugNet account site and a Plug AI page exist: "Sign in", "Create a PlugNet account" and "Meet Plug AI" go to `products.html`. When accounts.plugnetwebenterprise.com.ng goes live, "Sign in" points there.

## 4. Mockup designs (11 cards, 14 designs)

Pictures live in `assets/mockups/`: `<name>-card.jpg` (the card, 16:11), `<name>-view.jpg` (the pop-up) and `<name>-full.jpg` (the whole page, opened by "See the whole page").

- **PlugNet originals:** Velora bag store, WorkMode coworking, Lifeline charity, Fashion store app, Furniture store app.
- **Redesigned as ours:** Northway Freight (logistics), Keza Drive (car rental), Ọ̀sà Kitchen (restaurant), Ìrè Atelier (fashion lookbook), Club booking app (3 screens), Ìsinmi wellness app (2 screens). These keep grey picture spaces until real photos are chosen.

The source designs are on the "PlugNet theme mockups" design canvas. The old borrowed mockups (`assets/home/mockup-*.jpg`) are no longer used on any page.

**Before going public:** the Velora hero bag shows a real brand logo and its product photos look like brand photos; Lifeline uses news photos of real people. Replace them, or confirm the rights.

## 5. Change log

### 21 Dec 2026
- New logo: the old plug logo and PLUGNET lettering replaced with the Plugnet. logo in the menu bar, the folded P in the footer and on the products card, and a new browser-tab icon.

### 19 Dec 2026 (night)
- Mockups page: the borrowed designs replaced with the 14 new mockups (5 PlugNet originals first); pop-up now has "See the whole page"; hero art uses Velora, the fashion app and Ìsinmi.
- Work page: the mockup tile now shows WorkMode.
- Menu: the page you are on is a filled purple pill and links get a soft background on hover, on desktop and in the phone menu (`plugnet.css`, section 20).
- Themes page: hero pictures and "The designs" grid now use the new designs (Velora, WorkMode, Lifeline first, then the rest); Work page theme tile now shows Velora. No borrowed design pictures are used anywhere now.
- Themes page: new "Live demos" section and a "Try the live demos" button; the demos live in `demos/` (Velora store, WorkMode bookings, Lifeline donations).
- Homepage: the PlugNet Theme slide now shows Velora, WorkMode and Lifeline (`assets/home/theme-velora.jpg`, `theme-workmode.jpg`, `theme-lifeline.jpg`).

### 19 Dec 2026 (afternoon)
- Mockups: 8 more designs from the old design files (12 in all); restaurant mockup correctly named Veggie Being; cards now 16:11 pinned to the top left so wide designs aren't cut.
- Work: Luona and Gwenivere Skin added (they had live links on the old site); 8 projects.
- Menu bar fixed at the top on every screen size; Contact added to the menu; the Plug AI section on every page.
- Earlier today: menu kept on one line, product and work pictures uncropped, square-cornered product/work/insight cards, background colours matched to the design, moving constellation, phone menu drawn above the page, Privacy and Terms pages.

### 18–19 Dec 2026: redesign
- Whole site redesigned in the blue-purple glass look from the approved design (homepage, then Services, Products, Work, About, Themes, Mockups, Insights, Contact). Tested at 1440, 1024, 768 and 390 px wide, with no broken links.
