# Aurum Icons

A luxury SVG icon pack for accounting firms, accounting software, CRM, dashboards and similar business apps.

* **115 icons** in **10 categories**
* **3 styles:** `line`, `duotone` and `filled`
* **24 × 24 grid**, 1.5 px stroke, round corners and caps
* Colour follows `currentColor`, so icons take the text colour wherever you put them

"Aurum" is a working name. Rename it when the company brand is final.

---

## See the icons

Open `preview.html` in a browser. You can search, switch styles (Line, Duotone, Gold duotone, Filled), change the size, and switch between the Ivory and Midnight themes. Click any icon to copy its SVG code.

The page needs a local web server for copy-to-clipboard to work:

```powershell
python -m http.server 8766
```

Then open http://localhost:8766/preview.html

---

## What is in the folder

| Path | What it is |
|---|---|
| `svg/line/*.svg` | One file per icon, outline style |
| `svg/duotone/*.svg` | One file per icon, with a tinted fill layer |
| `svg/filled/*.svg` | One file per icon, solid single-colour style |
| `dist/sprite-line.svg`, `dist/sprite-duotone.svg`, `dist/sprite-filled.svg` | All icons in one sprite file per style |
| `dist/aurum-icons.mjs` | JavaScript module with every icon plus a `toSvg()` helper |
| `dist/react.mjs` | `<AurumIcon />` React component |
| `dist/icons.json` | Names, categories and search tags |
| `preview.html` | Icon browser |
| `src/` | Source: icon drawings, filled recipes, build script, preview template |

---

## How to use

**Plain HTML: copy the file**

```html
<img src="svg/line/invoice.svg" width="24" height="24" alt="Invoice">
```

An `<img>` cannot change colour. To colour an icon, paste the SVG code inline or use the sprite.

**Sprite (recommended for websites)**

```html
<svg width="24" height="24" style="color:#14213D"><use href="dist/sprite-line.svg#aurum-invoice"/></svg>
```

**JavaScript**

```js
import { toSvg } from './dist/aurum-icons.mjs';
el.innerHTML = toSvg('pipeline', { style: 'duotone', size: 20, title: 'Sales pipeline' });
```

**React**

```jsx
import { AurumIcon } from 'aurum-icons/react';
<AurumIcon name="invoice" variant="filled" size={20} />
```

`variant` is `line`, `duotone` or `filled`.

**Gold accent on duotone.** The duotone fill sits in a group with the class `aurum-accent`. Restyle it with CSS:

```css
.aurum-accent { fill: #B8913A; opacity: .45; }
```

**About the filled style.** Filled icons are one solid colour. The cut-out details are made with an SVG mask, so the icon still follows `currentColor`. Browsers, React and Figma all show them correctly. Each filled file has a mask id; `toSvg()` and `<AurumIcon />` make the id unique on every use, so it is safe to show the same icon many times on one page. If you paste the raw file inline many times yourself, give each copy its own id.

Suggested brand colours: ink navy `#14213D` with champagne gold `#B8913A`. On dark backgrounds use `#F3EEE3` and `#D4B062`.

---

## Icon list

* **Accounting & Ledger:** ledger, journal-entry, chart-of-accounts, balance-scale, profit-loss, reconcile, audit, close-period, trial-balance, double-entry, calculator, coins-stack
* **Invoices & Payments:** invoice, receipt, estimate, credit-note, recurring-bill, overdue, credit-card, cash, payment-received, refund, wallet, price-tag
* **Banking & Finance:** bank, transfer, coins, cash-flow, vault, interest-rate, growth, exchange, cheque
* **Tax & Compliance:** tax, approval-stamp, shield-check, calendar-check, certificate, checklist
* **CRM & Sales:** user, users, add-contact, building, funnel, briefcase, pipeline, phone, mail, chat, video-call, note, task, star, crown, contact-card, map-pin
* **Dashboards & Reports:** dashboard, bar-chart, line-chart, pie-chart, trend-up, trend-down, gauge, forecast, report, target, activity, table, filter, download, upload
* **Documents:** document, folder, contract, fountain-pen, paperclip, archive, scan, copy, printer
* **HR & Payroll:** employee-badge, payslip, timesheet, clock, umbrella, user-check, payroll, award
* **Inventory:** package, warehouse, truck, cart, barcode, layers
* **System & App:** settings, sliders, lock, key, bell, search, sync, link, plug, cloud, home, calendar, pencil, trash, globe, check-circle, plus-circle, info, help, alert, diamond

---

## Add or change an icon

1. Edit `src/icons.mjs`. Each icon has a `name`, a category (`cat`), search `tags`, its `line` drawing, and an optional `accent` shape used for duotone.
   Then add a recipe for the filled style in `src/filled.mjs`: which parts are solid, which details are cut out, and which objects sit on top.
2. Rebuild everything:

```powershell
node src/build.mjs
```

Keep to the same rules: 24 × 24 canvas, stay inside 2–22, stroke 1.5, round corners at about 1.5–2.5 radius.

All icons are original drawings. Do not add other companies' logos (Zoho, QuickBooks and so on) to this pack. Use their official brand files for those.
