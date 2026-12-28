---
id: TC-MOB-01
title: Browse the product catalog on a device with the same data as web
reqs: ["REQ-MOB-01"]
priority: high
type: functional
layer: mobile
mode: deferred
effort: M
risk: medium
grade: REQ-MOB-01 is planned and catalog parity can only be checked on a mobile app and device; risk is from the requirement only (no impact data).
---

## Preconditions
Mobile app installed on the device (run on iOS and on Android). App and web point to the same backend. Product A's name, price and description are recorded from http://localhost.

## Steps
1. Launch the mobile app and open the product catalog. => The catalog loads without errors and lists products.
2. Scroll to the end of the catalog and compare the product names and prices with the web catalog. => The same products with the same prices are shown on mobile and web.
3. Tap Product A. => Product details open with the same name, price and description as on web.
4. Navigate back. => The catalog is shown again and is usable.

## Notes
Parity check for REQ-CAT-01. Planned requirement (DRIFT-033): execute in the mobile iteration.
