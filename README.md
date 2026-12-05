# CLAUSHOP website

Plain HTML/CSS/JS, walang build step, walang install. Multi-page.

## Pages
- `index.html`    Home
- `products.html` Lahat ng products (filter, search, sort)
- `about.html`    About Us
- `contact.html`  Contact + paano umorder

## Folders
- `js/products.js`  **Dito i-edit ang products, presyo, FB/IG link, email**
- `js/main.js`      cart, filters, snow
- `css/style.css`   design
- `assets/images/`  product pictures
- `assets/art/`     Santa, igloo, trees, hills, gift at background patterns (SVG)

## Deploy sa GitHub Pages
1. I-upload lahat ng laman nito sa GitHub repo (nasa root ang `index.html`)
2. Settings > Pages > Source: `main` branch, `/ (root)` > Save

## Bago i-upload
- Palitan ang presyong may `// TODO price` sa `js/products.js`
- Ilagay ang tamang Facebook page link (`facebookUrl`)

## Tip
Pareho ang header at footer sa 4 na HTML files. Kung magbabago ka ng menu o footer, palitan sa lahat ng 4.
