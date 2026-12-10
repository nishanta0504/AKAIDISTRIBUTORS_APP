/**
 * AKAI HUB — access codes, admin settings and backup log
 * ------------------------------------------------------------------
 * SET UP ONCE (5 minutes):
 *  1. Create a new Google Sheet, name it "AKAI Hub".
 *  2. Extensions → Apps Script → delete what is there → paste this file → Save.
 *  3. Choose the function "setup" at the top → Run → allow access.
 *     This makes 3 tabs: Access, Settings, Backup.
 *  4. In the Access tab, change CHANGE-ME-ADMIN to your own admin code.
 *  5. Deploy → New deployment → type: Web app
 *        Execute as: Me        Who has access: Anyone
 *     Copy the link that ends in /exec.
 *  6. Paste it in config.js →  URLS: { ... HUB: "paste here" }  and upload config.js.
 *
 * After that everything is managed from the app's Admin console:
 * sheet links, sections, roles, lists and every person's access code.
 *
 * Access tab columns: Code | Name | Role | Sections | Dealer Code | Active | Notes
 *   Sections: leave empty to use the role, or list section ids separated by commas
 *   Active:   FALSE blocks the code (the person is signed out within 12 hours)
 */

var SALT = "akai-hub|";
var ACCESS_HEAD = ["Code", "Name", "Role", "Sections", "Dealer Code", "Active", "Notes"];

function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var a = ss.getSheetByName("Access") || ss.insertSheet("Access");
  if (a.getLastRow() === 0) {
    a.appendRow(ACCESS_HEAD);
    a.appendRow(["CHANGE-ME-ADMIN", "Owner", "admin", "", "", true, "Change this code before sharing the app"]);
  }
  style_(a, ACCESS_HEAD.length);
  var s = ss.getSheetByName("Settings") || ss.insertSheet("Settings");
  if (s.getLastRow() === 0) {
    s.getRange("A1:B4").setValues([["Revision", ""], ["Saved by", ""], ["Saved at", ""], ["Settings (made by the Admin console — do not edit by hand)", "{}"]]);
    s.setColumnWidth(1, 330); s.setColumnWidth(2, 600);
  }
  var b = ss.getSheetByName("Backup") || ss.insertSheet("Backup");
  if (b.getLastRow() === 0) b.appendRow(["Received", "Entry ID", "Saved on device", "User", "Section", "Summary", "Sent offline?", "Data", "Google reply"]);
  style_(b, 9);
}
function style_(sh, n) {
  sh.setFrozenRows(1);
  sh.getRange(1, 1, 1, n).setFontWeight("bold").setBackground("#0b1736").setFontColor("#f3dfae");
}

/* ───────────── GET ───────────── */
function doGet(e) {
  var p = (e && e.parameter) || {};
  if (p.action === "verify") return json_(verify_(p.code || "", p.hash || ""));
  if (p.action === "settings") return json_(readSettings_());
  if (p.type === "ping") return json_({ ok: true });
  return json_({ ok: true, service: "AKAI Hub" });
}

/* ───────────── POST ───────────── */
function doPost(e) {
  var body = {};
  try { body = JSON.parse(e.postData.contents); } catch (err) { return json_({ status: "error", message: "Bad request" }); }
  if (body.action === "backup") return json_(backup_(body));
  var admin = isAdmin_(body.auth);
  if (!admin) return json_({ status: "error", message: "Only an active admin code from the Access tab can do this." });
  if (body.action === "saveSettings") return json_(saveSettings_(body.settings, body.by));
  if (body.action === "listCodes")    return json_({ status: "ok", codes: listCodes_() });
  if (body.action === "saveCodes")    return json_(saveCodes_(body.codes || []));
  return json_({ status: "error", message: "Unknown action" });
}

/* ───────────── access ───────────── */
function rows_() {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Access");
  var v = sh.getDataRange().getValues(); v.shift(); return v;
}
function isActive_(x) { return !(x === false || String(x).trim().toUpperCase() === "FALSE" || String(x).trim().toUpperCase() === "NO"); }
function sections_(x) { return String(x || "").split(",").map(function (s) { return s.trim(); }).filter(String); }
function verify_(code, hash) {
  var norm = String(code).trim().toUpperCase(), rows = rows_();
  for (var i = 0; i < rows.length; i++) {
    var c = String(rows[i][0] || "").trim().toUpperCase();
    if (!c) continue;
    var match = norm ? (c === norm) : (hash && sha256_(SALT + c) === hash);
    if (!match) continue;
    if (!isActive_(rows[i][5])) return { ok: false, revoked: true, reason: "This code has been switched off" };
    return { ok: true, name: String(rows[i][1] || "User"), role: String(rows[i][2] || "dealer").trim().toLowerCase(),
             sections: sections_(rows[i][3]), dealerCode: String(rows[i][4] || "").trim() };
  }
  Utilities.sleep(700);                       // slows down guessing
  return { ok: false, revoked: !norm && !!hash, reason: "Wrong code" };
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
  var clean = [], seen = {};
  for (var i = 0; i < codes.length; i++) {
    var c = codes[i], code = String(c.code || "").trim().toUpperCase();
    if (!code) continue;
    if (seen[code]) return { status: "error", message: "The code " + code + " is used twice." };
    seen[code] = 1;
    clean.push([code, String(c.name || ""), String(c.role || "dealer").toLowerCase(), String(c.sections || ""), String(c.dealerCode || ""), c.active !== false, String(c.notes || "")]);
  }
  if (!clean.some(function (r) { return r[2] === "admin" && r[5]; })) return { status: "error", message: "Keep at least one active admin code, or nobody can open the Admin console." };
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Access");
    var last = sh.getLastRow();
    if (last > 1) sh.getRange(2, 1, last - 1, ACCESS_HEAD.length).clearContent();
    if (clean.length) sh.getRange(2, 1, clean.length, ACCESS_HEAD.length).setValues(clean);
  } finally { lock.releaseLock(); }
  return { status: "ok", count: clean.length };
}

/* ───────────── settings ───────────── */
function readSettings_() {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Settings");
  var v = sh.getRange("B1:B4").getValues();
  var settings = {}; try { settings = JSON.parse(v[3][0] || "{}"); } catch (e) {}
  return { ok: true, rev: String(v[0][0] || ""), by: String(v[1][0] || ""), at: String(v[2][0] || ""), settings: settings };
}
function saveSettings_(settings, by) {
  var text = JSON.stringify(settings || {});
  if (text.length > 45000) return { status: "error", message: "Settings are too large to save." };
  var rev = String(new Date().getTime());
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Settings").getRange("B1:B4").setValues([[rev], [by || ""], [new Date()], [text]]);
  } finally { lock.releaseLock(); }
  return { status: "ok", rev: rev };
}

/* ───────────── backup ───────────── */
function backup_(body) {
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Backup");
    var last = sh.getLastRow();
    if (last > 1) {
      var n = Math.min(300, last - 1), ids = sh.getRange(last - n + 1, 2, n, 1).getValues();
      for (var i = 0; i < ids.length; i++) if (String(ids[i][0]) === String(body.id)) return { status: "ok", duplicate: true };
    }
    sh.appendRow([new Date(), body.id, body.created, body.user, body.module, body.summary, body.offline ? "YES" : "",
                  String(body.data || "").slice(0, 45000), JSON.stringify(body.response || "").slice(0, 45000)]);
  } finally { lock.releaseLock(); }
  return { status: "ok" };
}

function sha256_(s) {
  var raw = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s, Utilities.Charset.UTF_8);
  return raw.map(function (b) { var v = (b < 0 ? b + 256 : b).toString(16); return v.length === 1 ? "0" + v : v; }).join("");
}
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
