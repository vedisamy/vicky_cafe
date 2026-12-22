# VICKY CAFE website

A responsive cafe menu and WhatsApp ordering website.

## Files
- `index.html` – website structure
- `style.css` – responsive design
- `script.js` – menu, cart, order number and WhatsApp ordering

## Run locally
1. Extract the ZIP.
2. Open `index.html` in Chrome, Edge or Firefox.
3. Add menu items to the cart and test the order form.

## IMPORTANT: Connect the cafe WhatsApp number
1. Open `script.js`.
2. Find this line near the top:
   `const CAFE_WHATSAPP = "919999999999";`
3. Replace it with the cafe's WhatsApp number including country code, digits only.
   Example format for India: `919876543210`
4. Save and upload the updated files.

## Edit the menu and prices
In `script.js`, edit the `MENU` array. Each item has:
- `id`: unique number
- `name`: menu item name
- `category`: `Tea & Coffee`, `Snacks`, or `Cool Drinks`
- `price`: price in rupees
- `emoji`: visual icon
- `desc`: short description
- `tag`: optional highlight

## Order flow
Customer selects items → cart calculates total → customer enters name and mobile → website creates an order reference such as `VC-123456` → WhatsApp opens with the order details prefilled.

The customer must press Send in WhatsApp. The order reference is generated in the browser; it is not a central server-side sequence. This starter website does not include an admin panel, online payment, or a shared order database. Those require a backend/database integration.

## Publish free
You can deploy this folder using GitHub Pages, Netlify, or Render Static Site. Upload all three website files while keeping their names and relative locations unchanged.
