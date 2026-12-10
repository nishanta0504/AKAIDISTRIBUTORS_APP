# AKAI Hub 3.0: one app for AKAI Distributors (Titan watches)

One installable app for phones and computers, with **13 sections**. Each inner page of your old websites is now its own section, with its own link:

| Group | Sections | Google Sheet used |
|---|---|---|
| Sales and dispatch | Challan entry, Challan confirm, Product showcase | CHALLAN, ORDER |
| Stock match | Spare match, Allocation match, SDB match | MATCH |
| Service centre | New service entry, Service query, My service status | SERVICE |
| Targets and performance | Target vs achievement, ABM target, My target | TVA |
| Office tools | Address labels | LABELS |

The section logic is your original code. All data goes to the **same Google Sheets through the same Apps Scripts**, so your old websites keep working as a fallback.

## What changed in 3.0

* **Opening screen:** for 2 seconds the app shows a turning 3D gold watch with AKAI DISTRIBUTORS under it, then the watch glides aside and the sign-in card appears. The watch is drawn live on the phone or computer and its hands show the real time. On slower phones it shows a still picture of the same watch that floats gently, so nothing slows down.
* **Look:** deep navy with glossy blue spheres and one glowing amber light, frosted-glass bars and panels, and clean DM Sans lettering. Forms and tables sit on bright white panels so they are easy to read in a shop.
* **Getting around:** a glass bar at the top of every screen has **Home**, **Sections**, **Sync** and **Admin** (for admins), plus sign out. On phones the same buttons sit in a tab bar at the bottom. Inside a section, the **Home** button is always at the top left.
* **Home:** a greeting, the sync status card with *Sync now* and *Refresh lists*, *Pick up where you left off* (your last opened sections), and every section grouped by colour: amber for sales, blue for stock match, green for service, coral for targets, white for office tools.
* **All six inner websites** use the same colours, buttons and lettering. The challan, order and match images you download have a navy header with the AKAI name, with the same fields in the same order as before.
* The font (DM Sans) is inside the app, so text looks the same offline. New app icons match the design.
* Animations use GSAP when it is available and fall back to the browser's own animation, so nothing breaks if GSAP cannot load. Phones set to "reduce motion" get no movement.

### Your own watch photo (optional)

The app cannot use Titan's photos or logo by itself. If you have an official product photo you are allowed to use, save it with a transparent background (PNG or WebP, about 600 x 1200 pixels, watch standing upright) in the `icons` folder. Then set `WATCH_PHOTO: "icons/your-file.webp"` in `config.js` and raise `VERSION`. The opening and sign-in screens then show your photo instead of the drawn watch.

---

## 1. Put it online (GitHub Pages)

1. github.com → **New repository** → `akai-hub` → Public → Create.
2. **Add file → Upload files**, then **drag** everything inside this folder from your computer onto the page, folders included: `core`, `modules`, `icons`, `fonts`, `apps-script` and the files beside them → Commit. Drag them rather than using *choose your files*, because that picker can't select folders and the app opens blank without them.
   Check before moving on: the repository's front page lists `index.html` and the `core` folder side by side, not inside another folder.
3. **Settings → Pages** → Branch `main`, folder `/ (root)` → Save.
4. In 1–2 minutes the app is live at `https://<your-username>.github.io/akai-hub/`.

If you already uploaded 2.0, upload all files again over the old ones. `VERSION` in `config.js` is already raised to 3.0.0, so every installed phone and computer shows "A new version of the app is ready" with an *Update now* button.

## 2. Connect the HUB sheet (needed for the Admin console)

Open `apps-script/AKAI_Hub.gs` and follow the steps at the top:

1. Create a new Google Sheet and paste the script into it.
2. Run `setup`.
3. Put **your** admin code in the Access tab.
4. Deploy it as a web app.
5. Paste its `/exec` link into `HUB:` in `config.js`, raise `VERSION`, and upload `config.js` again.

From then on, everything is changed in **Admin** in the top bar (or the tab bar on a phone). Changes reach every installed phone and computer.

## 3. Admin console

* **Sheet links:** the Apps Script link for each Google Sheet, with a *Check link* button.
* **Sections:** switch on or off, rename, change group or order, copy a section's own link, and give one section a different Google Sheet.
* **Access codes:** one row per person (code, name, role, dealer code, active).
  * *Add many dealers:* paste "Name, dealer code" lines and each dealer gets a random code.
  * *Copy list:* copies all codes so you can send them out.
  * Switch a code off to block that person.
  * *More:* give one person their own set of sections.
* **Roles:** tick which sections each role gets (admin, office, sales, dealer, or add your own).
* **Lists:** service dealers, sales executives, complaint options, job offer number, brand rows, and the challan bill offset.
* **Speed and offline:** how long lists are kept, how long to wait for a slow sheet, and how many sections stay open.
* **Backup:** download what is on this device, or a complete `config.js` built from the current settings.

## 4. Links to give people

* Whole app: `…/akai-hub/` (a dealer's code shows only the dealer sections).
* One section only: `…/akai-hub/index.html?s=challan-entry` (copy any of these from Admin → Sections).

## 5. Install like an app

* **Windows / Mac:** Chrome or Edge → *Install app*.
* **Android:** Chrome → *Install app*.
* **iPhone:** Safari → Share → *Add to Home Screen*.

## 6. Offline and speed

* Lists open instantly from the device and refresh in the background. The last result of every lookup is kept for when there is no internet.
* A submit made with no internet is saved on the device and sent automatically, in order, when the internet returns. *Waiting to send* on the home screen shows it.
* Up to 6 sections stay open, so switching between them is instant. Change this in Admin → Speed and offline.
* The 3D watch is drawn by the phone's graphics chip with no 3D library (about 12 KB of code). It runs only on the sign-in screen and stops once you are in. Phones with fewer than 4 processor cores get the still picture instead.

## 7. Please know

* Your Apps Script links are still open to anyone who has the link, just as with the old websites. The access code protects the app. For full protection, each script would also need to check the code; that can be added later.
* *Service query* shows any SRF number that is typed in, as before. Give dealers *My service status* only if that is acceptable.
* A challan made offline shows "Delivery No: PENDING (offline)". The real number appears in *Sent to Google Sheets* after it syncs.
* Font: DM Sans is a free font under the SIL Open Font License; the licence file is in the `fonts` folder.
