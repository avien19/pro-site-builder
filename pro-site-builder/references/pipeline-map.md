# Pipeline Map

Visual reference for what runs when.

```
START
  |
  v
+-------------------------+
| Step 0: Context         |
| - business name         |
| - vertical              |
| - location              |
| - language              |
+-------------------------+
  |
  v
+-------------------------+    <-- parallel
| project-discovery       |
| design-research         |
+-------------------------+
  |
  v
*** CHECKPOINT 1: PLAN ***
  |
  v
+-------------------------+    <-- sequential
| nextjs-scaffold         |
| design-system-builder   |
| image-pipeline          |
+-------------------------+
  |
  v
*** CHECKPOINT 2: FOUNDATION ***
  |
  v
+-------------------------+    <-- parallel
| ui-components           |
| micro-interactions      |
+-------------------------+
  |
  v
*** CHECKPOINT 3: COMPONENTS ***
  |
  v
+-------------------------+    <-- parallel (optional per need)
| booking-system          |
| gallery-lightbox        |
| menu-tabs               |
+-------------------------+
  |
  v
+-------------------------+    <-- always
| human-copy              |
+-------------------------+
  |
  v
*** CHECKPOINT 4: FEATURES ***
  |
  v
+-------------------------+    <-- sequential
| accessibility-performance|
| seo-complete            |
| deploy-and-handoff      |
+-------------------------+
  |
  v
*** CHECKPOINT 5: LAUNCH ***
  |
  v
END - site deployed, handoff docs delivered
```

## Which features to run

From discovery answers:

| If discovery says... | Run... |
|---|---|
| "takes reservations" / "books tables" / "appointments" | `booking-system` |
| "has a gallery" / "shows photos" / "portfolio images" | `gallery-lightbox` |
| "restaurant menu" / "cafe menu" / "pricing list" | `menu-tabs` |
| "analytics important" | enable analytics in `seo-complete` |
| "has physical location" / "local business" | enable local SEO in `seo-complete` |
| "needs cookies banner" / "EU audience" | enable legal pages in `deploy-and-handoff` |
