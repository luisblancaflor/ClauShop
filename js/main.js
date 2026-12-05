(function () {
  "use strict";
  var P = window.CLAUSHOP_PRODUCTS || [];
  var CATS = window.CLAUSHOP_CATEGORIES || [];
  var CFG = window.CLAUSHOP_CONFIG || {};
  var CUR = CFG.currency || "Php";
  var KEY = "claushop-cart-v1";
  var $ = function (s) { return document.querySelector(s); };

  var catLabel = {};
  CATS.forEach(function (c) { catLabel[c.id] = c.label; });

  function money(n) {
    return CUR + " " + Number(n).toLocaleString("en-PH", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  /* ---------- cart state ---------- */
  var cart = {};
  try { cart = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { cart = {}; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} }
  function byId(id) { return P.filter(function (p) { return p.id === id; })[0]; }
  // drop stale ids
  Object.keys(cart).forEach(function (id) { if (!byId(id)) delete cart[id]; });

  /* ---------- product cards ---------- */
  function card(p, i) {
    var a = el("article", "card");
    a.style.animationDelay = Math.min(i * 50, 400) + "ms";
    var pic = el("div", "pic");
    var img = el("img");
    img.src = p.image; img.alt = p.name; img.loading = "lazy"; img.width = 300; img.height = 300;
    pic.appendChild(img);
    if (p.bestSeller) pic.appendChild(el("span", "tag", "Best Seller"));
    var info = el("div", "info");
    info.appendChild(el("h3", "", p.name));
    info.appendChild(el("p", "", p.desc || ""));
    var row = el("div", "row");
    row.appendChild(el("span", "price", money(p.price)));
    var b = el("button", "add", "Buy Now");
    b.type = "button";
    b.setAttribute("aria-label", "Add " + p.name + " to cart");
    b.addEventListener("click", function () { add(p.id); });
    row.appendChild(b);
    info.appendChild(row);
    a.appendChild(pic); a.appendChild(info);
    return a;
  }
  function fill(node, list) {
    node.textContent = "";
    list.forEach(function (p, i) { node.appendChild(card(p, i)); });
  }

  var best = $("#bestGrid");
  if (best) fill(best, P.filter(function (p) { return p.bestSeller; }));

  var grid = $("#grid"), filters = $("#filters");
  if (grid && filters) {
    var current = "all", query = "", sort = "default";
    var urlCat = new URLSearchParams(location.search).get("cat");
    if (urlCat && catLabel[urlCat]) current = urlCat;
    CATS.forEach(function (c) {
      var b = el("button", "chip", c.label);
      b.type = "button";
      b.setAttribute("role", "tab");
      b.dataset.cat = c.id;
      b.addEventListener("click", function () { current = c.id; renderAll(); });
      filters.appendChild(b);
    });
    var q = $("#q"), so = $("#sort");
    q.addEventListener("input", function () { query = q.value.trim().toLowerCase(); renderAll(); });
    so.addEventListener("change", function () { sort = so.value; renderAll(); });
    function renderAll() {
      Array.prototype.forEach.call(filters.children, function (b) {
        b.setAttribute("aria-selected", b.dataset.cat === current ? "true" : "false");
      });
      var list = P.filter(function (p) {
        return (current === "all" || p.category === current) &&
          (!query || (p.name + " " + (p.desc || "")).toLowerCase().indexOf(query) > -1);
      });
      if (sort === "low") list.sort(function (a, b) { return a.price - b.price; });
      if (sort === "high") list.sort(function (a, b) { return b.price - a.price; });
      if (sort === "az") list.sort(function (a, b) { return a.name.localeCompare(b.name); });
      fill(grid, list);
      $("#count").textContent = list.length + (list.length === 1 ? " product" : " products");
      $("#noResult").hidden = list.length > 0;
    }
    renderAll();
  }

  /* ---------- cart ---------- */
  var drawer = $("#drawer"), overlay = $("#overlay");
  function openCart() {
    overlay.hidden = false; drawer.classList.add("open"); drawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeCart() {
    overlay.hidden = true; drawer.classList.remove("open"); drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  $("#cartOpen").addEventListener("click", openCart);
  $("#cartClose").addEventListener("click", closeCart);
  overlay.addEventListener("click", closeCart);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeCart(); });

  var toastT;
  function toast(msg) {
    var t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove("show"); }, 2200);
  }
  function add(id) {
    cart[id] = (cart[id] || 0) + 1; save(); renderCart();
    toast("Added to cart 🎄 " + byId(id).name);
  }
  function setQty(id, q) {
    if (q <= 0) delete cart[id]; else cart[id] = q;
    save(); renderCart();
  }
  function totals() {
    var n = 0, sum = 0;
    Object.keys(cart).forEach(function (id) { n += cart[id]; sum += cart[id] * byId(id).price; });
    return { n: n, sum: sum };
  }
  function renderCart() {
    var box = $("#cartItems"); box.textContent = "";
    var ids = Object.keys(cart);
    if (!ids.length) {
      var e = el("div", "empty"); e.appendChild(el("b", "", "🎁"));
      e.appendChild(el("p", "", "Your cart is empty. Santa is waiting!"));
      box.appendChild(e);
    }
    ids.forEach(function (id) {
      var p = byId(id), q = cart[id];
      var it = el("div", "item");
      var im = el("img"); im.src = p.image; im.alt = ""; it.appendChild(im);
      var mid = el("div");
      mid.appendChild(el("h4", "", p.name));
      mid.appendChild(el("small", "", money(p.price)));
      var qty = el("div", "qty");
      var m = el("button", "", "−"); m.type = "button"; m.setAttribute("aria-label", "Decrease quantity");
      m.onclick = function () { setQty(id, q - 1); };
      var pl = el("button", "", "+"); pl.type = "button"; pl.setAttribute("aria-label", "Increase quantity");
      pl.onclick = function () { setQty(id, q + 1); };
      qty.appendChild(m); qty.appendChild(el("span", "", String(q))); qty.appendChild(pl);
      mid.appendChild(qty); it.appendChild(mid);
      var rm = el("button", "rm", "🗑"); rm.type = "button"; rm.setAttribute("aria-label", "Remove " + p.name);
      rm.onclick = function () { setQty(id, 0); };
      it.appendChild(rm);
      box.appendChild(it);
    });
    var t = totals();
    $("#cartCount").textContent = t.n;
    $("#cartTotal").textContent = money(t.sum);
  }
  renderCart();

  function summary() {
    var lines = ["Hello CLAUSHOP! I'd like to order:", ""];
    Object.keys(cart).forEach(function (id) {
      var p = byId(id);
      lines.push("• " + p.name + " x" + cart[id] + " — " + money(p.price * cart[id]));
    });
    lines.push("", "TOTAL: " + money(totals().sum), "");
    lines.push("Name: " + ($("#custName").value.trim() || "-"));
    lines.push("Address / notes: " + ($("#custNote").value.trim() || "-"));
    return lines.join("\n");
  }
  $("#checkout").addEventListener("click", function () {
    if (!totals().n) { toast("Your cart is empty"); return; }
    var url = "mailto:" + (CFG.email || "") + "?subject=" + encodeURIComponent("CLAUSHOP Order") +
      "&body=" + encodeURIComponent(summary());
    window.location.href = url;
  });
  $("#copyOrder").addEventListener("click", function () {
    if (!totals().n) { toast("Your cart is empty"); return; }
    var txt = summary();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () { toast("Order copied! Paste it in Messenger/IG 💌"); },
        function () { toast("Couldn't copy — please select it manually"); });
    } else { toast("Copy not supported on this browser"); }
  });

  /* ---------- nav / links ---------- */
  var nav = $("#nav"), burger = $("#burger");
  burger.addEventListener("click", function () {
    var o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o);
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }
  });
  function setHref(sel, href) {
    Array.prototype.forEach.call(document.querySelectorAll(sel), function (a) { a.href = href; });
  }
  if (CFG.email) { setHref("#cEmail,.fEmail", "mailto:" + CFG.email); }
  if (CFG.facebookUrl) setHref("#cFb,.fFb", CFG.facebookUrl);
  if (CFG.instagramUrl) setHref("#cIg,.fIg", CFG.instagramUrl);
  var form = $("#msgForm");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = form.elements;
    var body = f.msg.value + "\n\n— " + f.name.value + " (" + f.email.value + ")";
    window.location.href = "mailto:" + (CFG.email || "") + "?subject=" + encodeURIComponent("Message from " + f.name.value) + "&body=" + encodeURIComponent(body);
  });
  $("#year").textContent = new Date().getFullYear();

  /* ---------- gentle snowfall ---------- */
  var cv = $("#snow");
  if (cv.getContext && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var ctx = cv.getContext("2d"), W, H, flakes = [];
    function size() { W = cv.width = innerWidth; H = cv.height = innerHeight; }
    size(); addEventListener("resize", size);
    var count = innerWidth < 600 ? 28 : 55;
    for (var i = 0; i < count; i++) flakes.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 2.6 + 1, v: Math.random() * .7 + .3, d: Math.random() * Math.PI * 2 });
    (function tick() {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "rgba(255,255,255,.85)";
      ctx.shadowColor = "rgba(120,120,150,.45)"; ctx.shadowBlur = 3;
      flakes.forEach(function (f) {
        f.y += f.v; f.d += .012; f.x += Math.sin(f.d) * .4;
        if (f.y > H + 5) { f.y = -5; f.x = Math.random() * W; }
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
      });
      requestAnimationFrame(tick);
    })();
  }
})();
