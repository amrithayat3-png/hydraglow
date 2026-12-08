# HydraGlow demo website

## Cautions (read first)
- Unzip the folder before running anything. Do not run it from inside the zip.
- Run commands inside the folder that contains package.json.
- This is a demo: bookings are not sent or saved.
- Before a client sees it, change the WhatsApp number in lib/data.ts.

## 1. Install Node.js (once)
Download the LTS installer from https://nodejs.org, run it, keep the default options, then restart your PC.
Open PowerShell and check each line on its own:

```
node -v
```

```
npm -v
```

## 2. Open the folder
Unzip hydraglow-demo.zip. Open the "hydraglow" folder in File Explorer, click the address bar, type powershell, press Enter.

## 3. Install packages (once, needs internet)

```
npm install
```

## 4. Start the site

```
npm run dev
```

Open http://localhost:3000 in your browser. Press Ctrl + C in PowerShell to stop.

## 5. Check the production build

```
npm run build
```

## Where things are
- app/            pages (home, treatments, about, gallery, contact)
- components/     navigation, footer, hero, forms, gallery, FAQ, animations
- lib/data.ts     WhatsApp number, prices, treatments, FAQs, gallery list
- app/globals.css colours, buttons, effects
- public/images/  photographs cropped from the supplied board

No database, no API route, no paid service. All files and images are already in place.

## Replacing photos
Save a better photo with the same file name in public/images, then restart the site.
For the gallery, also update its width (w) and height (h) in lib/data.ts.

## Test checklist
- Menu opens and closes on a phone width.
- Booking: empty submit shows errors; Sunday and past dates are rejected; valid data shows the demo confirmation.
- "Book this" on a treatment preselects it.
- Gallery: filters, lightbox, arrow keys, Esc.
- FAQ opens and closes.

## Deploy (free to try)
1. Create a GitHub account and a new empty repository.
2. In GitHub Desktop, add the hydraglow folder and publish it.
3. At vercel.com, choose Add New, Project, import the repository, press Deploy.
Note: Vercel's free Hobby plan is for non-commercial use. Check its terms before using it for paid client work.

## Troubleshooting
- "npm is not recognized": restart the PC after installing Node.js.
- "running scripts is disabled": use Command Prompt (cmd) instead of PowerShell.
- Port 3000 busy: open the other address that PowerShell prints.
- Fonts fail to load: check your internet connection (Google Fonts).
- Any other error: copy the full red text and send it.
