/* =====================================================================
   AKAI HUB — SETTINGS  (everything you can change lives here)
   ---------------------------------------------------------------------
   Two ways to change things:
     1. Admin console inside the app (recommended) → saved to the HUB
        Google Sheet and pushed to every installed phone and computer.
     2. Edit this file and upload it. Raise VERSION (1.0.0 → 1.0.1) so
        every device picks up the new file.
   Values saved from the Admin console override the defaults below.
   ===================================================================== */
self.AKAI_CONFIG = {

  APP_NAME: "AKAI Distributors",
  VERSION:  "3.0.0",

  /* The watch on the opening and sign-in screens. Leave empty to use the built-in 3D watch.
     To show your own product photo instead: put a PNG or WebP with a transparent background
     (about 600 x 1200 px, watch standing upright) in the icons folder, then write its path here,
     for example "icons/my-watch.webp". */
  WATCH_PHOTO: "",

  /* ---------- 1. GOOGLE SHEET LINKS (Apps Script /exec links) ----------
     One link per Google Sheet. The same links your old websites used,
     so all data keeps going to the same sheets. */
  URLS: {
    CHALLAN: "https://script.google.com/macros/s/AKfycbz_VAjxgrMJHPYWmJQAVJKiHtPo7z705wPVNMMXQk0cNj1PcU-9YZ9f7MyjNdP3OjRC/exec",
    MATCH:   "https://script.google.com/macros/s/AKfycbxXKW92Jb1DebvH7Vy5r6MXxq1O-4-aD88nd_JxaPy7tf0D6EDt81SXdNOv89dcbVco6w/exec",
    ORDER:   "https://script.google.com/macros/s/AKfycbx8IA_aq1feOgIWnXB3gF_VuS-bNi7ACaNobZdlj8CfYTbOGfAmrK6E63ehRUBEID7p/exec",
    SERVICE: "https://script.google.com/macros/s/AKfycbzyegqh7qxr8MF08nze2E4iTvt-fIIc4aWZRAAI4hP5XBPDTrfPeQAHnVQE5DuB3Xxj/exec",
    TVA:     "https://script.google.com/macros/s/AKfycbzA5FoK_Rz1y5Qh9i4InkbowjdKg2iXAC6WdeVrl-zdYd5dLCqrJ8tU_D6zArVu79mh/exec",
    LABELS:  "https://script.google.com/macros/s/AKfycbyC7scwZ00OYMmlQkYnYgMMZCzdG_na3zkPm1U4qRk8DWmfz7qbje28MLfiUbFXnn9a/exec",

    /* The AKAI Hub sheet (apps-script/AKAI_Hub.gs). Needed for the Admin
       console to save for everyone, for access codes kept in a sheet, and
       for the Backup tab. This one link can only be changed here. */
    HUB: ""
  },

  /* ---------- 2. SHEET NAMES shown in the Admin console ---------- */
  URL_LABELS: {
    CHALLAN: "Approval Challan sheet", MATCH: "Match sheet (Spare, SDB, Allocation)",
    ORDER: "Product Showcase / Order sheet", SERVICE: "Service sheet",
    TVA: "Target vs Achievement sheet", LABELS: "Labels sheet"
  },

  /* ---------- 3. SECTIONS (each one is its own small website) ----------
     module = which page file runs it, view = which inner page of it,
     uses   = which sheet link above it reads and writes,
     link   = optional: a different sheet for THIS section only.         */
  GROUPS: [
    { id:"sales",   title:"Sales and dispatch" },
    { id:"match",   title:"Stock match" },
    { id:"service", title:"Service centre" },
    { id:"perf",    title:"Targets and performance" },
    { id:"tools",   title:"Office tools" }
  ],
  SECTIONS: [
    { id:"challan-entry",   module:"challan", view:"entry",      uses:"CHALLAN", group:"sales",   icon:"challan", title:"Challan entry",       sub:"Scan watches, submit and download the approval challan" },
    { id:"challan-confirm", module:"challan", view:"confirm",    uses:"CHALLAN", group:"sales",   icon:"confirm", title:"Challan confirm",     sub:"Find a challan, add photo or signature, download bills" },
    { id:"order",           module:"order",   view:"",           uses:"ORDER",   group:"sales",   icon:"order",   title:"Product showcase",    sub:"Scan products and place a dealer order" },
    { id:"match-spare",     module:"match",   view:"spare",      uses:"MATCH",   group:"match",   icon:"spare",   title:"Spare match",         sub:"Tick off spare parts by invoice number" },
    { id:"match-allocation",module:"match",   view:"allocation", uses:"MATCH",   group:"match",   icon:"alloc",   title:"Allocation match",    sub:"Tick off a dealer's allocation" },
    { id:"match-sdb",       module:"match",   view:"sdb",        uses:"MATCH",   group:"match",   icon:"sdb",     title:"SDB match",           sub:"Tick off SDB stock by invoice number" },
    { id:"service-entry",   module:"office",  view:"receipt",    uses:"SERVICE", group:"service", icon:"service", title:"New service entry",   sub:"Record a watch received for service" },
    { id:"service-query",   module:"office",  view:"srf",        uses:"SERVICE", group:"service", icon:"query",   title:"Service query",       sub:"Look up any SRF number" },
    { id:"service-status",  module:"dealer",  view:"srf",        uses:"SERVICE", group:"service", icon:"status",  title:"My service status",   sub:"Check where a customer's watch is" },
    { id:"tva",             module:"office",  view:"tva",        uses:"TVA",     group:"perf",    icon:"tva",     title:"Target vs achievement", sub:"Search dealers by name, with SO totals" },
    { id:"abm",             module:"office",  view:"abm",        uses:"TVA",     group:"perf",    icon:"abm",     title:"ABM target",          sub:"Every dealer under an ABM" },
    { id:"my-target",       module:"dealer",  view:"tva",        uses:"TVA",     group:"perf",    icon:"target",  title:"My target",           sub:"Your month's target, brand by brand" },
    { id:"labels",          module:"labels",  view:"",           uses:"LABELS",  group:"tools",   icon:"labels",  title:"Address labels",      sub:"Print A4 sheets of 16 labels" }
  ],

  /* ---------- 4. ROLES: which sections each kind of user gets ---------- */
  ROLES: {
    admin:  ["challan-entry","challan-confirm","order","match-spare","match-allocation","match-sdb","service-entry","service-query","service-status","tva","abm","my-target","labels"],
    office: ["challan-entry","challan-confirm","order","match-spare","match-allocation","match-sdb","service-entry","service-query","tva","abm","labels"],
    sales:  ["challan-entry","challan-confirm","order","tva","my-target"],
    dealer: ["my-target","service-status"]
  },

  /* ---------- 5. ACCESS CODES that work without the HUB sheet ----------
     Stored only as fingerprints. Make new lines in Admin console →
     Access codes → "Code line for config.js". */
  CODES: [
    { hash:"3985c32a987d4479c167368219c1e38ea5ff1219d8116bc4ffd6804cddffbd35", name:"User", role:"sales" },
    { hash:"127d879f03a24c04dd6ccb67078436c6e1c3e0414149227de28b3bb0638a25ff", name:"User", role:"dealer" },
    { hash:"c2ee0075ad29597b3d8161c60cec78a889164212b67ef67445aaf921fcfdf2cf", name:"User", role:"office" },
    { hash:"a7d03802eb97ba53990549b8cb9f155f3154ece46305a79d2c0834f45afb55aa", name:"Owner", role:"admin" }
  ],

  /* ---------- 6. LISTS used inside the sections ---------- */
  LISTS: {
    serviceDealers: ["A.C BANERJEE & SONS","AKAI DISTRIBUTORS","AKAI ELECTRONICS","ANANDA WATCH CO.","ASHALATA WATCH","BANIK WATCH","BASAK RADIO & WATCH","BERIWAL DISTRIBUTOR","BISHNU WATCH CO","BUNTY WATCH CO","CALCUTTA WATCH TRADING CO","CAPITAL WATCH CO. (DHP)","CHATTERJEE WATCH CO.","EASTERN WATCH CO.","FASHION SQUARE","GANESH WATCH CO","GHARI HOUSE","GHARI MAHAL ( BLG)","GHARI MAHAL (MLD)","GUPTA ELECTRONICS","GUPTA WATCH CO.","HIND WATCH CO.","HIND WATCH CO. (RAI)","JANATA WATCH CO.","JAY GURU TIME CO.","KOHINOOR WATCH MAKERS","LITON WATCH CO","M.B. WATCH ENTERPRISE","M/s B.ROY","M/S SONY TIMES","MANGALDEEP","MAPLE WATCH WORLD","MAYA WATCH CO","MAZUMDAR WATCH","MODERN WATCH CO","MUKUL WATCH CO","NEW GENEVA WATCH CO.","NEW RATAN WATCH CO.","NEW RUBY WATCH","NEW TIME AND SOUND","NORTH BENGAL WATCH & ELECTRICALS","ORIENT GLOBAL PVT LTD(RAI)","ORIENT GLOBAL PVT.LTD.(ALP)","ORIENT WATCH & RADIO CO","PANDIT SUDAMA MISHRA","PAUL BROTHER","PAUL WATCH CO","POPULAR WATCH CO.","PRANAB & BROTHERS","PRISTINE","PURANMAL RADHAKISHAN","RAHUL ENTERPRISE","RAJ KUMARI DEVI","RAJ WATCH CO (SLG)","RAJ WATCH CO.","REGENT WATCH CO.","ROYAL WATCH CO (SLG)","ROYAL'S COLLECTION","RUBY WATCH CO (D)","SAHA ELECTRONICS","SAHA WATCH CO.","SARKAR WATCH CENTRE","SARWAN WATCH CENTER","SIDARTH COMMUNICATION","SINGTAM WATCH HOUSE","SOUMIK ENTERPRISE","SRI KRISHNA WATCH CO.","STYLO","SWISS WATCH CO","THE MAPLE","TIME CENTRE","TIME HOUSE","TIME HOUSE (MATIGARA)","TIME HOUSE & OPTICALS","TIME KING","TIME MONARCH","UNION ENTERPRISE","WATCH AND OPTIC CENTRE"],
    salesExecutives: ["SAMARENDRA CHANDRA SARKA","AJAY SINGHA","SOMEN DAS","CHANDAN DAS"],
    complaints: ["STRAP BROKEN","STOP","SPEAKER ISSUE","RUNNING SLOW","NOTIFICATION ISSUE","M.G CHANGE","LOCK PROBLEM","LIGHT ISSUE","HANDS PROBLEM","DISPLAY PROBLEM","DIGITAL PROBLEM","DAY DATE PROBLEM","DAIL SPOT","CROWN ISSUE","CHARGING ISSUE","CHAIN DISCOLOUR","CASE/CHAIN DISCOLOUR","CASE STONE MISSING","CASE DISCOLOUR","BEZEL MISSING/LOOSE","BATTARY DRAINING VERY FAST"],
    jobPrefix: "JOAE34526270",
    officeBrands: ["Titan","Sonata","Fastrack","WK","WN","Clock","LB","Edge","Xylus"],
    dealerBrands: ["Titan","Sonata","Fastrack","FT Smart","Titan Smart","Clock","International Brands","Edge","Xylus"],
    challanBillOffset: 0
  },

  /* ---------- 7. SPEED & OFFLINE (safe defaults) ---------- */
  LIST_MAX_AGE_HOURS: 6,      // lists open instantly from the device, refreshed quietly in the background
  NETWORK_TIMEOUT_MS: 15000,  // a lookup slower than this shows the saved copy instead
  RECHECK_CODE_HOURS: 12,     // how often a device re-checks that its code is still active
  KEEP_OPEN_SECTIONS: 6       // sections kept open in memory for instant switching
};
