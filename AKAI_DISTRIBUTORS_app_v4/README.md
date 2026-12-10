# AKAI DISTRIBUTORS app 4.0 (Titan watches)

One installable app for phones and computers, with **13 sections**. Each inner page of your old websites is its own section, with its own link. Who sees what depends on who signs in:

| Person | Sections on their home screen |
|---|---|
| Dealer | My service status, My target |
| Salesman | Sales, Confirmation, Product showcase, New service entry, Service query, Target vs achievement, My target |
| ABM | ABM target |
| Office | Sales, Confirmation, Product showcase, Spare match, Allocation match, SDB match, New service entry, Service query, Target vs achievement, Address labels |
| Admin | All 13, plus the Admin console |

The section logic is your original code. All data goes to the **same Google Sheets through the same Apps Scripts**, so your old websites keep working as a fallback.

## What changed in 4.0

* **Sign-in in two steps.** First the common access code (one for dealers, one for sales, one for office, one for admin). Then, once only, the person creates an account with name, phone number, their own code and a password. It is checked against the **People** tab of your HUB sheet, and the account, password included, is written to the **Accounts** tab. After signing out, they sign in again with the code, then phone number and password. Admins use the admin code, then the name and password from the **Admins** tab.
* **Account panel** (Account tab on phones, name button on computers): details, *Change password* (old password, then new) and *Sign out*.
* **Home for each person:** a greeting and their name, their sections in the order above, no search box.
  * Salesmen also get *Pick up where you left off*, *Waiting to send* and *Sent to Google Sheets* (today only; it starts fresh every day).
  * Office and admin get the two send lists.
  * Everyone gets the online status and **Get the app** (how to install on that phone or computer).
* **Filled in automatically:**
  * Dealer's *My target*: their dealer code, already searched.
  * Salesman's *Sales* and *Product showcase*: their name as Sales Officer.
  * Salesman's *Target vs achievement*: their name, already searched.
  * Salesman's *My target*: their SO code, already searched.
  * ABM target: the ABM's name, already searched.
* **New names:** Challan entry is now **Sales**; Challan confirm is now **Confirmation**.
* **New look:** rose gold on cream, taken from the black ceramic watch with rose-gold markers.
  * The opening shows your watch photo turning in 3D inside rose-gold rings, then **AKAI DISTRIBUTORS** and **Authorised dealer** with your AD logo.
  * Headings use Crimson Text and everything else DM Sans. Both fonts are inside the app, so they work offline.
  * Bills have an espresso header with the rose-gold AD logo and the same fields in the same order.
* **App name:** installs as **AKAI DISTRIBUTORS**, with the AD logo as its icon.

---

## 1. Set up the HUB Google Sheet (needed for accounts)

Open `apps-script/AKAI_Hub.gs`. The steps are at the top of the file:

1. Create a new Google Sheet named *AKAI Hub*.
2. Go to Extensions → Apps Script, paste the file and click Save.
3. Run `setup`. It makes these tabs: Read me, Access, People, Admins, Accounts, Sign-in log, Settings and Backup.
4. Fill in the tabs:
   * **Access:** your 4 common codes.
   * **People:** every dealer, salesman, the ABM and office staff. Their code is the dealer code, SO code or office code. *Name in data sheets* must be written exactly as in your sheets, because the app fills it in automatically.
   * **Admins:** your name and admin password.
5. Deploy → New deployment → Web app. Set *Execute as: Me* and *Who has access: Anyone*, then copy the `/exec` link.
6. Paste that link into `HUB: ""` in `config.js`.

Until the HUB link is set, the app works the old way: your owner code alone signs in.

## 2. Put it online (GitHub Pages)

1. Open your repository on github.com, for example `AKAIDISTRIBUTORS_APP`.
2. Click **Add file → Upload files**. Then **drag** everything inside this folder from your computer onto the page, folders included: `core`, `modules`, `icons`, `fonts`, `apps-script` and the files beside them. Click Commit. Drag them rather than using *choose your files*, because that picker can't select folders and the app can't start without them. If a file is missing, the app names it on screen.
3. Check before moving on: the repository's front page lists `index.html` and the `core` folder side by side, not inside another folder.
4. Go to **Settings → Pages**, set Branch `main` and folder `/ (root)`, then click Save. The first time, the link is ready in 1 to 2 minutes.

`VERSION` in `config.js` is 4.0.0, so phones that already have the app show "A new version of the app is ready" with an *Update now* button.

## 3. Admin console

* **Sheet links:** the Apps Script link for each Google Sheet, with a *Check link* button.
* **Sections:** switch on or off, rename, change group or order, copy a section's own link, and give one section a different Google Sheet.
* **Access codes:** the common codes (code, name, role, active). Switch a code off to stop new sign-ins with it. People who are already signed in are blocked from the **Accounts** tab instead.
* **Roles:** tick which sections each role gets (admin, office, sales, abm, dealer).
* **Lists:** service dealers, sales executives, complaint options, job offer number, brand rows, and the challan bill offset.
* **Speed and offline:** how long lists are kept, how long to wait for a slow sheet, and how many sections stay open.
* **Backup:** download what is on this device, or a complete `config.js` built from the current settings.

## 4. Managing people (in the HUB sheet)

* **New person:** add a row in **People**, then give them the common code. They create their own account.
* **Forgot password:** type a new password into their *Password* cell in **Accounts** and tell them. You can also delete their Accounts row, so they can sign up again.
* **Block someone:** set *Active* to `NO` in **Accounts** or **People**. The next time their app opens online, it signs them out.
* **Sign-in log:** every sign-up, sign-in, password change and wrong try.

## 5. Install like an app

* **Windows / Mac:** in Chrome or Edge, click the install icon in the address bar, or the **Install app** button in the top bar.
* **Android:** tap **Install** on the home screen card, or Chrome's ⋮ menu → *Install app*.
* **iPhone:** in Safari, tap Share → *Add to Home Screen*.

## 6. Offline and speed

* Lists open instantly from the device and refresh in the background. The last result of every lookup is kept for when there is no internet.
* An entry submitted with no internet is saved on the device. It is sent automatically, in order, when the internet returns. *Waiting to send* on the home screen shows it.
* Up to 6 sections stay open, so switching between them is instant.
* Signing in needs internet. After that the app works offline until you sign out.

## 7. Please know

* Passwords are visible in the **Accounts** and **Admins** tabs, as you asked. Don't share the HUB sheet, and ask people not to reuse a banking or email password.
* Your Apps Script links are open to anyone who has the link, just as with the old websites. The sign-in protects the app.
* *My service status* looks up by **SRF number**, so it can't open with the dealer code filled in. If your service sheet script can search by dealer code, that can be added.
* A salesman's *My target* searches the target sheet with their **SO code**. If that sheet only lists dealer codes, their *Target vs achievement* is the right view, and it already opens with their name.
* A challan made offline shows "Delivery No: PENDING (offline)". The real number appears in *Sent to Google Sheets* after it syncs.
* Fonts: DM Sans and Crimson Text are free fonts under the SIL Open Font License; the licence files are in the `fonts` folder.
