STITCH PRIME - Website package
================================
index.html        main page
css/style.css     all styling
js/app.js         all logic + PRODUCT DATA (search for "PRODUCT DATA")
images/logo.png   your logo (white)
images/products/  all product and cap photos

HOW TO PUBLISH
- Upload the whole folder contents to your hosting (cPanel public_html, Netlify, Vercel, GitHub Pages, Cloudflare Pages).
- index.html must stay in the root folder next to css/, js/, images/.

HOW TO TEST ON YOUR COMPUTER
- Do not double-click index.html if you want the custom color picker to work; open the folder with VS Code + "Live Server",
  or run:  python -m http.server 8000   then open http://localhost:8000
  (Browsers block pixel access to local files, so only the custom-color preview needs a server. Everything else works.)

HOW TO EDIT
- WhatsApp number: top of js/app.js -> const WA="923000000000"
- Products, prices, colors: the list "const P=[" in js/app.js
- Photos: the list "const IMG=" in js/app.js (path per product + color)
- Add a new product: add a row in P and its photos in IMG with the same name.
- Payments/login/orders need a backend: see the comment INTEGRATION POINT in function place().
