# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Dealers (100+)**: watch retailers who buy from AKAI Distributors. They use their own phones, often low-cost Android, to check their monthly target against achievement and the service status of customers' watches.
- **Office staff on laptops**: create approval challans, confirm challans, run Spare, SDB and Allocation stock matches, record service entries, look up targets by dealer and ABM, and print address labels.
- **Sales officers on phones**: in the field, often on mobile data. They place dealer orders through the Product showcase, make challans and check dealer targets.
- **Warehouse staff**: scan watch QR codes and spare-part barcodes with the phone camera all day to tick off stock against invoices and allocations.

## Product Purpose

AKAI Distributors is a distributor of Titan Company watches (Titan, Sonata, Fastrack, Edge, Xylus, clocks and others) and their spares. AKAI Hub puts the company's separate work websites into one installable app with one access code per person. Every section reads and writes the company's existing Google Sheets through Apps Script. Success means daily stock, dispatch, service and target work gets done fast, keeps working without internet, and never loses an entry.

## Positioning

AKAI's own tool, built around its own sheets, codes and workflows. It is not a generic ERP or POS. One code opens exactly the sections a person needs: a dealer gets their own small dealer app, office staff get everything.

## Operating Context

- Phones in shops, warehouses and on the road, with weak or no internet. Laptops in the office.
- QR scanning for watches (product UID → variant + MRP) and 1D barcode scanning for spare parts (suffix //1, //5, //10 sets the quantity).
- Confirmation by photo, selfie or drawn signature, then a JPG challan, order slip or match report is downloaded and sent to dealers.
- Google Sheets are the source of truth. Offline entries queue on the device and sync in order.

## Capabilities and Constraints

- 13 sections: Challan entry, Challan confirm, Product showcase, Spare match, Allocation match, SDB match, New service entry, Service query, My service status, Target vs achievement, ABM target, My target, Address labels. Plus an Admin console (sheet links, sections, access codes, roles, lists, speed settings, backup).
- Static web app (HTML/CSS/JS) hosted on GitHub Pages, installable as a PWA. Service worker for offline use. No build step.
- The section logic is the user's existing code and must keep working unchanged. Its look is re-skinned.
- The downloaded JPG challan, order slip and match reports may be restyled. Their fields and order must stay the same.
- External libraries load from cdnjs/unpkg and are cached for offline use.

## Brand Commitments

- Name: AKAI Distributors. The mark is the "AD" monogram; there is no other logo file.
- Titan Company brand names appear only as data (brand rows in target tables, product variants). No Titan logos or trademarks are used as decoration.

## Evidence on Hand

- Real dealer names, sales executives, complaint options and brand lists in `config.js`.
- No testimonials, customer counts or performance claims exist; none are to be invented.

## Product Principles

1. Speed in the hand beats spectacle: every screen opens instantly from the device, and nothing waits on decoration.
2. Never lose an entry: offline work is saved, visible and sent automatically.
3. One code, the right app: each person sees only their sections, and a dealer only their own data.
4. Editable by the owner, not a developer: links, codes, sections and lists change from the Admin console.
5. Works the same on a ₹8,000 Android phone and an office laptop.

## Accessibility & Inclusion

Readable in bright daylight on low-end phone screens. Large touch targets for one-handed use while holding stock. Respect reduced-motion settings.
