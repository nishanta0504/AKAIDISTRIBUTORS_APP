/**
 * AKAI DISTRIBUTORS — HUB SHEET  (version 4: accounts and passwords)
 * ======================================================================
 * SET UP ONCE (about 10 minutes)
 *  1. Create a new Google Sheet and name it "AKAI Hub".
 *  2. Extensions → Apps Script. Delete what is there, paste this whole file, click Save.
 *  3. At the top, choose the function "setup" → Run → allow access when Google asks.
 *     This makes the tabs: Read me, Access, People, Admins, Accounts, Sign-in log,
 *     Settings and Backup. Running it again never deletes anything.
 *  4. Fill in the tabs (the "Read me" tab explains each one):
 *       Access  → the 4 common codes: one for dealers, sales, office and admin.
 *       People  → every dealer, salesman, ABM and office worker allowed to sign up.
 *       Admins  → your own name and admin password.
 *  5. Deploy → New deployment → gear icon → Web app
 *        Execute as: Me          Who has access: Anyone
 *     Click Deploy and copy the link that ends in /exec. Send that link to Claude,
 *     or paste it in config.js → URLS → HUB.
 *  6. Later changes to this script: Deploy → Manage deployments → pencil →
 *     Version: New version → Deploy. The link stays the same.
 *
 * WHAT THE APP DOES WITH THIS SHEET
 *  • Step 1: the person types a common code from the Access tab. The code decides
 *    whether they are a dealer, salesman, office worker or admin.
 *  • Step 2, first time: they create an account with name, phone, their own code
 *    (dealer code / SO code / office code) and a password. It must match a row in
 *    People. The new account is written to Accounts, password included.
 *  • Step 2, after signing out: phone number + password. Admins use name + password
 *    from the Admins tab.
 *  • Passwords can be changed in the app (old password, then new). To reset a
 *    forgotten password, type a new one into the Password cell in Accounts and tell
 *    the person, or delete their Accounts row so they can sign up again.
 *  • NO in an Active column blocks that person the next time the app checks
 *    (every time it opens online).
 *
 * PRIVACY: passwords are kept readable in Accounts and Admins because you asked to
 * see them. Share this sheet with nobody, and ask people not to reuse a password
 * they use for banking or email. The app never receives a password back from here.
 */

var SALT = "akai-hub|";            // must match the app; do not change
var TOKEN_SALT = "akai-device|";
var MIN_PASSWORD = 4, MAX_PASSWORD = 40;
var MAX_TRIES = 5, LOCK_MINUTES = 15, MAX_DEVICES = 6, LOG_LIMIT = 8000;

var ACCESS_HEAD   = ["Code", "Name", "Role", "Sections", "Dealer Code", "Active", "Notes"];
var PEOPLE_HEAD   = ["Name", "Phone", "Work", "Their code", "Name in data sheets", "Active", "Notes"];
var ADMINS_HEAD   = ["Name", "Password", "Active", "Notes", "Last sign-in", "Devices"];
var ACCOUNTS_HEAD = ["Created", "Name", "Phone", "Work", "Their code", "Name in data sheets", "Password",
                     "Password changed", "Last sign-in", "Sign-ins", "Active", "Devices"];
var LOG_HEAD      = ["Time", "Name", "Phone", "Work", "What", "Result"];

/* Which People "Work" values each Access role may sign up as */
var ROLE_WORK = { dealer: ["dealer"], sales: ["sales", "abm"], office: ["office"] };

/* ============================== SETUP ============================== */
function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();

  var readme = tab_(ss, "Read me", null);
  if (readme.getLastRow() === 0) {
    readme.getRange(1, 1, 12, 1).setValues([
      ["AKAI DISTRIBUTORS — HUB sheet"],
      [""],
      ["Access: the common codes people type first. Role must be one of: dealer, sales, office, admin. One code can be shared by everyone of that kind. Active NO switches a code off for new sign-ins (blank or YES = on)."],
      ["People: everyone allowed to make an account. Work must be Dealer, Sales, ABM or Office. Their code = dealer code for dealers, SO code for sales/ABM, office code for office. Name in data sheets = exactly how the name is written in your challan / target / service sheets (used to fill it in automatically). Keep only ONE row with Work = ABM; it signs up with the sales code."],
      ["Admins: your name and admin password. Admins sign in with the admin code, then this name and password."],
      ["Accounts: filled in by the app when someone signs up. You can edit Password (to reset it) or set Active to NO (to block). Do not edit the Devices column."],
      ["Sign-in log: every sign-up, sign-in, password change and failed try."],
      ["Settings and Backup: used by the app's Admin console and offline backup. Do not edit by hand."],
      [""],
      ["Phone numbers: type 10 digits. +91 or a leading 0 is fine; the last 10 digits are compared."],
      ["Matching is not case-sensitive. Extra spaces are ignored."],
      ["Never share this sheet: passwords are visible here."]
    ]);
    readme.getRange(1, 1).setFontWeight("bold").setFontSize(14);
    readme.setColumnWidth(1, 900);
    readme.getRange(1, 1, 12, 1).setWrap(true).setVerticalAlignment("top");
  }

  var a = tab_(ss, "Access", ACCESS_HEAD);
  if (a.getLastRow() === 1) {
    a.getRange(2, 1, 4, 7).setValues([
      ["CHANGE-ME-ADMIN",  "Admin",       "admin",  "", "", "YES", "Change every code before sharing the app"],
      ["CHANGE-ME-DEALER", "All dealers", "dealer", "", "", "YES", "One code shared by all dealers"],
      ["CHANGE-ME-SALES",  "Sales team",  "sales",  "", "", "YES", "Salesmen and the ABM"],
      ["CHANGE-ME-OFFICE", "Office",      "office", "", "", "YES", "Office staff"]
    ]);
  }
  textCols_(a, [1, 5]);
  yesNo_(a, 6);
  list_(a, 3, ["admin", "dealer", "sales", "office"]);

  var p = tab_(ss, "People", PEOPLE_HEAD);
  if (p.getLastRow() === 1) {
    p.getRange(2, 1, 4, 7).setValues([
      ["Example Watch Co", "9800000001", "Dealer", "D1001", "EXAMPLE WATCH CO", "YES", "Example row: replace with your dealers"],
      ["Example Salesman", "9800000002", "Sales",  "SO01",  "EXAMPLE SALESMAN", "YES", "Example row"],
      ["Example ABM",      "9800000003", "ABM",    "ABM01", "EXAMPLE ABM",      "YES", "Keep only one ABM row"],
      ["Example Office",   "9800000004", "Office", "OF01",  "",                 "YES", "Example row"]
    ]);
  }
  textCols_(p, [2, 4]);
  yesNo_(p, 6);
  list_(p, 3, ["Dealer", "Sales", "ABM", "Office"]);

  var ad = tab_(ss, "Admins", ADMINS_HEAD);
  if (ad.getLastRow() === 1) ad.getRange(2, 1, 1, 4).setValues([["Your name", "change-this-password", "YES", "Admin code + this name + this password"]]);
  textCols_(ad, [2]);
  yesNo_(ad, 3);

  var acc = tab_(ss, "Accounts", ACCOUNTS_HEAD);
  textCols_(acc, [3, 5, 7]);
  yesNo_(acc, 11);

  tab_(ss, "Sign-in log", LOG_HEAD);

  var s = ss.getSheetByName("Settings") || ss.insertSheet("Settings");
  if (s.getLastRow() === 0) {
    s.getRange("A1:B4").setValues([["Revision", ""], ["Saved by", ""], ["Saved at", ""], ["Settings (made by the Admin console — do not edit by hand)", "{}"]]);
    s.setColumnWidth(1, 330); s.setColumnWidth(2, 600);
  }
  var b = ss.getSheetByName("Backup") || ss.insertSheet("Backup");
  if (b.getLastRow() === 0) b.appendRow(["Received", "Entry ID", "Saved on device", "User", "Section", "Summary", "Sent offline?", "Data", "Google reply"]);
  head_(b, 9);

  var old = ss.getSheetByName("Sheet1");
  if (old && old.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(old);
}

function tab_(ss, name, head) {
  var sh = ss.getSheetByName(name) || ss.insertSheet(name);
  if (head && sh.getLastRow() === 0) sh.appendRow(head);
  if (head) head_(sh, head.length);
  return sh;
}
function head_(sh, n) {
  sh.setFrozenRows(1);
  sh.getRange(1, 1, 1, n).setFontWeight("bold").setBackground("#0a1745").setFontColor("#ffd27a");
}
function textCols_(sh, cols) {
  cols.forEach(function (c) { sh.getRange(2, c, Math.max(sh.getMaxRows() - 1, 1), 1).setNumberFormat("@"); });
}
function yesNo_(sh, col) { list_(sh, col, ["YES", "NO"]); }
function list_(sh, col, values) {
  sh.getRange(2, col, Math.max(sh.getMaxRows() - 1, 1), 1)
    .setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(values, true).setAllowInvalid(true).build());
}

/* ============================== WEB ============================== */
function doGet(e) {
  var p = (e && e.parameter) || {};
  if (p.action === "verify") return json_(verify_(p.code || "", p.hash || ""));
  if (p.action === "settings") return json_(readSettings_());
  if (p.type === "ping") return json_({ ok: true });
  return json_({ ok: true, service: "AKAI Hub", version: 4 });
}

function doPost(e) {
  var body = {};
  try { body = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false, status: "error", message: "Bad request" }); }
  try {
    switch (body.action) {
      case "checkCode":      return json_(checkCode_(body));
      case "signup":         return json_(signup_(body));
      case "signin":         return json_(signin_(body));
      case "me":             return json_(me_(body));
      case "changePassword": return json_(changePassword_(body));
      case "signout":        return json_(signout_(body));
      case "backup":         return json_(backup_(body));
    }
    if (!isAdmin_(body.auth)) return json_({ ok: false, status: "error", message: "Only an active admin code from the Access tab can do this." });
    if (body.action === "saveSettings") return json_(saveSettings_(body.settings, body.by));
    if (body.action === "listCodes")    return json_({ ok: true, status: "ok", codes: listCodes_() });
    if (body.action === "saveCodes")    return json_(saveCodes_(body.codes || []));
    return json_({ ok: false, status: "error", message: "Unknown action" });
  } catch (err) {
    return json_({ ok: false, status: "error", message: "The sheet could not finish that. Please try again." });
  }
}

/* ============================== ACCOUNTS ============================== */

/* Step 1: the common code → which kind of person */
function checkCode_(b) {
  var v = verify_(b.code || "", "");
  if (!v.ok) return { ok: false, message: v.revoked ? "This code has been switched off. Ask the office for the new one." : "That code is not right. Check it and try again." };
  if (["admin", "dealer", "sales", "office"].indexOf(v.role) === -1) return { ok: false, message: "This code has no role set in the Access tab." };
  return { ok: true, role: v.role };
}

/* Step 2 (first time): create the account */
function signup_(b) {
  var code = verify_(b.code || "", "");
  if (!code.ok) return { ok: false, message: "Your access code is no longer valid. Go back and type it again." };
  if (code.role === "admin") return { ok: false, message: "Admins sign in with the name and password from the Admins tab." };
  var name = clean_(b.name), phone = phone_(b.phone), theirCode = clean_(b.theirCode).toUpperCase(), pw = String(b.password || "");
  if (name.length < 2) return { ok: false, field: "name", message: "Type your name." };
  if (phone.length !== 10) return { ok: false, field: "phone", message: "Type a 10-digit phone number." };
  if (!theirCode) return { ok: false, field: "theirCode", message: "Type your " + codeLabel_(code.role) + "." };
  var bad = passwordProblem_(pw); if (bad) return { ok: false, field: "password", message: bad };
  if (locked_(phone)) return lockedReply_();

  var person = findPerson_(phone, theirCode, name, code.role);
  if (!person) {
    fail_(phone);
    log_(name, phone, code.role, "Sign up", "No match in People");
    return { ok: false, message: "These details don't match our list. Check your phone number and " + codeLabel_(code.role) + ", or ask the office to add you." };
  }
  if (!person.active) return { ok: false, message: "Your access is switched off. Please contact the office." };

  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var acc = sheet_("Accounts"), rows = values_(acc);
    for (var i = 0; i < rows.length; i++) {
      if (phone_(rows[i][2]) === phone && lower_(rows[i][3]) === person.work) {
        return { ok: false, exists: true, message: "You already have an account. Sign in with your phone number and password. Forgot it? Ask the office to reset it." };
      }
    }
    var token = newToken_(), now = new Date();
    var row = [now, name, phone, cap_(person.work), person.code, person.sheetName, pw, now, now, 1, "YES", hash_(token)];
    var r = acc.getLastRow() + 1;
    [3, 5, 7].forEach(function (c) { acc.getRange(r, c).setNumberFormat("@"); });
    acc.getRange(r, 1, 1, row.length).setValues([row]);
    log_(name, phone, person.work, "Sign up", "OK");
    clearFails_(phone);
    return { ok: true, token: token, profile: profile_(name, phone, person) };
  } finally { lock.releaseLock(); }
}

/* Step 2 (after signing out): phone + password, or admin name + password */
function signin_(b) {
  var code = verify_(b.code || "", "");
  if (!code.ok) return { ok: false, message: "Your access code is no longer valid. Go back and type it again." };
  var pw = String(b.password || "");
  if (!pw) return { ok: false, field: "password", message: "Type your password." };

  if (code.role === "admin") {
    var aname = clean_(b.name);
    if (!aname) return { ok: false, field: "name", message: "Type your admin name." };
    var key = "admin:" + norm_(aname);
    if (locked_(key)) return lockedReply_();
    var lockA = LockService.getScriptLock(); lockA.waitLock(20000);
    try {
      var ad = sheet_("Admins"), arows = values_(ad);
      for (var j = 0; j < arows.length; j++) {
        if (norm_(arows[j][0]) !== norm_(aname)) continue;
        if (String(arows[j][1]) !== pw) break;
        if (!isActive_(arows[j][2])) return { ok: false, message: "This admin is switched off in the Admins tab." };
        var tokenA = newToken_();
        ad.getRange(j + 2, 5, 1, 2).setValues([[new Date(), addDevice_(arows[j][5], tokenA)]]);
        log_(arows[j][0], "", "admin", "Sign in", "OK");
        clearFails_(key);
        return { ok: true, token: tokenA, profile: { name: clean_(arows[j][0]), phone: "", work: "admin", theirCode: "", sheetName: "" } };
      }
    } finally { lockA.releaseLock(); }
    fail_(key); log_(aname, "", "admin", "Sign in", "Wrong name or password");
    Utilities.sleep(600);
    return { ok: false, message: "Wrong name or password." };
  }

  var phone = phone_(b.phone);
  if (phone.length !== 10) return { ok: false, field: "phone", message: "Type your 10-digit phone number." };
  if (locked_(phone)) return lockedReply_();
  var works = ROLE_WORK[code.role] || [];
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var acc = sheet_("Accounts"), rows = values_(acc), found = false;
    for (var i = 0; i < rows.length; i++) {
      var work = lower_(rows[i][3]);
      if (phone_(rows[i][2]) !== phone || works.indexOf(work) === -1) continue;
      found = true;
      if (String(rows[i][6]) !== pw) break;
      if (!isActive_(rows[i][10])) return { ok: false, message: "Your access is switched off. Please contact the office." };
      var person = findPerson_(phone, rows[i][4], "", code.role);
      if (!person || !person.active) return { ok: false, message: "You are no longer on our list. Please contact the office." };
      var token = newToken_();
      acc.getRange(i + 2, 9, 1, 4).setValues([[new Date(), (Number(rows[i][9]) || 0) + 1, rows[i][10], addDevice_(rows[i][11], token)]]);
      log_(rows[i][1], phone, work, "Sign in", "OK");
      clearFails_(phone);
      return { ok: true, token: token, profile: profile_(clean_(rows[i][1]), phone, person) };
    }
    fail_(phone);
    log_("", phone, code.role, "Sign in", found ? "Wrong password" : "No account");
  } finally { lock.releaseLock(); }
  Utilities.sleep(600);
  if (!found) return { ok: false, noAccount: true, message: "No account with this phone number yet. Tap Create account." };
  return { ok: false, message: "Wrong phone number or password." };
}

/* Each time the app opens online: is this device still allowed? */
function me_(b) {
  var hit = byToken_(b.token);
  if (!hit) return { ok: false, signedOut: true, message: "Please sign in again." };
  if (hit.admin) {
    if (!isActive_(hit.row[2])) return { ok: false, signedOut: true, message: "This admin is switched off." };
    return { ok: true, profile: { name: clean_(hit.row[0]), phone: "", work: "admin", theirCode: "", sheetName: "" } };
  }
  var r = hit.row;
  if (!isActive_(r[10])) return { ok: false, signedOut: true, message: "Your access is switched off. Please contact the office." };
  var role = lower_(r[3]) === "abm" ? "sales" : lower_(r[3]);
  var person = findPerson_(phone_(r[2]), r[4], "", role);
  if (!person || !person.active) return { ok: false, signedOut: true, message: "You are no longer on our list. Please contact the office." };
  return { ok: true, profile: profile_(clean_(r[1]), phone_(r[2]), person) };
}

function changePassword_(b) {
  var oldPw = String(b.oldPassword || ""), newPw = String(b.newPassword || "");
  var bad = passwordProblem_(newPw); if (bad) return { ok: false, field: "newPassword", message: bad };
  if (newPw === oldPw) return { ok: false, field: "newPassword", message: "The new password is the same as the old one." };
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var hit = byToken_(b.token);
    if (!hit) return { ok: false, signedOut: true, message: "Please sign in again first." };
    var key = hit.admin ? "admin:" + norm_(hit.row[0]) : phone_(hit.row[2]);
    if (locked_(key)) return lockedReply_();
    var current = String(hit.admin ? hit.row[1] : hit.row[6]);
    if (current !== oldPw) {
      fail_(key); log_(hit.admin ? hit.row[0] : hit.row[1], hit.admin ? "" : phone_(hit.row[2]), hit.admin ? "admin" : hit.row[3], "Change password", "Wrong old password");
      return { ok: false, field: "oldPassword", message: "The old password is not right." };
    }
    if (hit.admin) {
      hit.sheet.getRange(hit.index + 2, 2).setNumberFormat("@").setValue(newPw);
    } else {
      hit.sheet.getRange(hit.index + 2, 7).setNumberFormat("@"); hit.sheet.getRange(hit.index + 2, 7, 1, 2).setValues([[newPw, new Date()]]);
    }
    clearFails_(key);
    log_(hit.admin ? hit.row[0] : hit.row[1], hit.admin ? "" : phone_(hit.row[2]), hit.admin ? "admin" : hit.row[3], "Change password", "OK");
    return { ok: true, message: "Password changed." };
  } finally { lock.releaseLock(); }
}

function signout_(b) {
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var hit = byToken_(b.token);
    if (!hit) return { ok: true };
    var col = hit.admin ? 6 : 12, cell = hit.admin ? hit.row[5] : hit.row[11];
    var h = hash_(b.token);
    hit.sheet.getRange(hit.index + 2, col).setValue(String(cell || "").split(" ").filter(function (x) { return x && x !== h; }).join(" "));
    log_(hit.admin ? hit.row[0] : hit.row[1], hit.admin ? "" : phone_(hit.row[2]), hit.admin ? "admin" : hit.row[3], "Sign out", "OK");
    return { ok: true };
  } finally { lock.releaseLock(); }
}

/* ---------- helpers for accounts ---------- */
function findPerson_(phone, theirCode, name, role) {
  var works = ROLE_WORK[role] || [], want = clean_(theirCode).toUpperCase(), rows = values_(sheet_("People"));
  for (var i = 0; i < rows.length; i++) {
    var r = rows[i], work = lower_(r[2]);
    if (phone_(r[1]) !== phone || works.indexOf(work) === -1) continue;
    if (clean_(r[3]).toUpperCase() !== want) continue;
    if (name && !nameMatch_(name, r[0])) continue;
    return { work: work, code: clean_(r[3]).toUpperCase(), sheetName: clean_(r[4]) || clean_(r[0]), listName: clean_(r[0]), active: isActive_(r[5]) };
  }
  return null;
}
function profile_(name, phone, person) {
  return { name: name, phone: phone, work: person.work, theirCode: person.code, sheetName: person.sheetName };
}
function byToken_(token) {
  if (!token || String(token).length < 20) return null;
  var h = hash_(token);
  var acc = sheet_("Accounts"), rows = values_(acc);
  for (var i = 0; i < rows.length; i++) if (String(rows[i][11] || "").split(" ").indexOf(h) !== -1) return { admin: false, sheet: acc, index: i, row: rows[i] };
  var ad = sheet_("Admins"), arows = values_(ad);
  for (var j = 0; j < arows.length; j++) if (String(arows[j][5] || "").split(" ").indexOf(h) !== -1) return { admin: true, sheet: ad, index: j, row: arows[j] };
  return null;
}
function addDevice_(cell, token) {
  var list = String(cell || "").split(" ").filter(String);
  list.push(hash_(token));
  return list.slice(-MAX_DEVICES).join(" ");
}
function newToken_() { return Utilities.getUuid().replace(/-/g, "") + Utilities.getUuid().replace(/-/g, ""); }
function hash_(token) { return sha256_(TOKEN_SALT + token).slice(0, 32); }
function passwordProblem_(pw) {
  if (pw.length < MIN_PASSWORD) return "Use at least " + MIN_PASSWORD + " characters for the password.";
  if (pw.length > MAX_PASSWORD) return "Use at most " + MAX_PASSWORD + " characters for the password.";
  if (!pw.trim()) return "The password can't be only spaces.";
  return "";
}
function codeLabel_(role) { return role === "dealer" ? "dealer code" : role === "sales" ? "SO code" : "office code"; }
function nameMatch_(typed, listed) {
  var a = norm_(typed), b = norm_(listed);
  if (!b) return true;
  if (!a) return false;
  return a === b || (a.length >= 3 && b.indexOf(a) !== -1) || (b.length >= 3 && a.indexOf(b) !== -1);
}
function locked_(key) { return (Number(CacheService.getScriptCache().get("fail|" + key)) || 0) >= MAX_TRIES; }
function lockedReply_() { return { ok: false, locked: true, message: "Too many wrong tries. Please wait " + LOCK_MINUTES + " minutes and try again." }; }
function fail_(key) {
  var c = CacheService.getScriptCache(), k = "fail|" + key;
  c.put(k, String((Number(c.get(k)) || 0) + 1), LOCK_MINUTES * 60);
}
function clearFails_(key) { CacheService.getScriptCache().remove("fail|" + key); }
function log_(name, phone, work, what, result) {
  try {
    var sh = sheet_("Sign-in log");
    sh.appendRow([new Date(), clean_(name), phone ? "'" + phone : "", cap_(lower_(work)), what, result]);
    if (sh.getLastRow() > LOG_LIMIT + 500) sh.deleteRows(2, 500);
  } catch (e) {}
}

/* ---------- small helpers ---------- */
function sheet_(name) {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name);
  if (!sh) throw new Error("Missing tab " + name + ". Run setup once.");
  return sh;
}
function values_(sh) {
  if (sh.getLastRow() < 2) return [];
  return sh.getRange(2, 1, sh.getLastRow() - 1, sh.getLastColumn()).getValues();
}
function clean_(s) { return String(s == null ? "" : s).replace(/\s+/g, " ").trim(); }
function lower_(s) { return clean_(s).toLowerCase(); }
function norm_(s) { return String(s == null ? "" : s).toLowerCase().replace(/[^a-z0-9]/g, ""); }
function phone_(s) { var d = String(s == null ? "" : s).replace(/\D/g, ""); return d.length > 10 ? d.slice(-10) : d; }
function cap_(s) { s = String(s || ""); return s === "abm" ? "ABM" : s.charAt(0).toUpperCase() + s.slice(1); }

/* ============================== ACCESS CODES ============================== */
function rows_() { return values_(sheet_("Access")); }
function isActive_(x) { var t = String(x).trim().toUpperCase(); return !(x === false || t === "FALSE" || t === "NO"); }
function sections_(x) { return String(x || "").split(",").map(function (s) { return s.trim(); }).filter(String); }
function verify_(code, hash) {
  var normc = String(code).trim().toUpperCase(), rows = rows_();
  for (var i = 0; i < rows.length; i++) {
    var c = String(rows[i][0] || "").trim().toUpperCase();
    if (!c) continue;
    var match = normc ? (c === normc) : (hash && sha256_(SALT + c) === hash);
    if (!match) continue;
    if (!isActive_(rows[i][5])) return { ok: false, revoked: true, reason: "This code has been switched off" };
    return { ok: true, name: String(rows[i][1] || "User"), role: String(rows[i][2] || "dealer").trim().toLowerCase(),
             sections: sections_(rows[i][3]), dealerCode: String(rows[i][4] || "").trim() };
  }
  Utilities.sleep(700);                       // slows down guessing
  return { ok: false, revoked: !normc && !!hash, reason: "Wrong code" };
}
function isAdmin_(auth) {
  if (!auth) return false;
  var rows = rows_();
  for (var i = 0; i < rows.length; i++) {
    var c = String(rows[i][0] || "").trim().toUpperCase();
    if (c && String(rows[i][2]).trim().toLowerCase() === "admin" && isActive_(rows[i][5]) && sha256_(SALT + c) === auth) return true;
  }
  return false;
}
function listCodes_() {
  return rows_().filter(function (r) { return String(r[0] || "").trim(); }).map(function (r) {
    return { code: String(r[0]).trim(), name: String(r[1] || ""), role: String(r[2] || "dealer").trim().toLowerCase(),
             sections: String(r[3] || ""), dealerCode: String(r[4] || ""), active: isActive_(r[5]), notes: String(r[6] || "") };
  });
}
function saveCodes_(codes) {
  var cleanRows = [], seen = {};
  for (var i = 0; i < codes.length; i++) {
    var c = codes[i], code = String(c.code || "").trim().toUpperCase();
    if (!code) continue;
    if (seen[code]) return { ok: false, status: "error", message: "The code " + code + " is used twice." };
    seen[code] = 1;
    cleanRows.push([code, String(c.name || ""), String(c.role || "dealer").toLowerCase(), String(c.sections || ""), String(c.dealerCode || ""), c.active !== false ? "YES" : "NO", String(c.notes || "")]);
  }
  if (!cleanRows.some(function (r) { return r[2] === "admin" && r[5] === "YES"; })) return { ok: false, status: "error", message: "Keep at least one active admin code, or nobody can open the Admin console." };
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var sh = sheet_("Access"), last = sh.getLastRow();
    if (last > 1) sh.getRange(2, 1, last - 1, ACCESS_HEAD.length).clearContent();
    if (cleanRows.length) sh.getRange(2, 1, cleanRows.length, ACCESS_HEAD.length).setValues(cleanRows);
  } finally { lock.releaseLock(); }
  return { ok: true, status: "ok", count: cleanRows.length };
}

/* ============================== SETTINGS ============================== */
function readSettings_() {
  var v = sheet_("Settings").getRange("B1:B4").getValues();
  var settings = {}; try { settings = JSON.parse(v[3][0] || "{}"); } catch (e) {}
  return { ok: true, rev: String(v[0][0] || ""), by: String(v[1][0] || ""), at: String(v[2][0] || ""), settings: settings };
}
function saveSettings_(settings, by) {
  var text = JSON.stringify(settings || {});
  if (text.length > 45000) return { ok: false, status: "error", message: "Settings are too large to save." };
  var rev = String(new Date().getTime());
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try { sheet_("Settings").getRange("B1:B4").setValues([[rev], [by || ""], [new Date()], [text]]); }
  finally { lock.releaseLock(); }
  return { ok: true, status: "ok", rev: rev };
}

/* ============================== BACKUP ============================== */
function backup_(body) {
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var sh = sheet_("Backup"), last = sh.getLastRow();
    if (last > 1) {
      var n = Math.min(300, last - 1), ids = sh.getRange(last - n + 1, 2, n, 1).getValues();
      for (var i = 0; i < ids.length; i++) if (String(ids[i][0]) === String(body.id)) return { ok: true, status: "ok", duplicate: true };
    }
    sh.appendRow([new Date(), body.id, body.created, body.user, body.module, body.summary, body.offline ? "YES" : "",
                  String(body.data || "").slice(0, 45000), JSON.stringify(body.response || "").slice(0, 45000)]);
  } finally { lock.releaseLock(); }
  return { ok: true, status: "ok" };
}

function sha256_(s) {
  var raw = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s, Utilities.Charset.UTF_8);
  return raw.map(function (b) { var v = (b < 0 ? b + 256 : b).toString(16); return v.length === 1 ? "0" + v : v; }).join("");
}
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
