/* Imperial Paving Stone — shared data + components */
const COMPANY = {
  name: "Imperial Paving Stone",
  tagline: "Natural sandstone and limestone, cut in Morena.",
  address: "Phoolpur Banmore, Morena (M.P.) - 476444",
  phones: ["+91 7987763193", "+91 9039937607"],   // TODO: replace with real numbers
  email: "imperialpavingstone@gmail.com",             // TODO: replace
  hours: "Mon - Sat, 9:00 am - 6:00 pm",
  social: {
    Instagram: "https://www.instagram.com/imperialpavingstone/", Facebook: "#", WhatsApp: "#", LinkedIn: "#", YouTube: "#"
  }
};

const REVIEWS = [
  { n: "Rajesh Sharma", r: "Architect, Gwalior", t: "The sandstone slabs arrived calibrated and well packed. Laying was quick and the colour matched the sample we approved." },
  { n: "Meera Kapoor", r: "Interior designer, Delhi", t: "We used their wall panels for a feature wall. The finish is crisp and the team answered every question on site details." },
  { n: "Anil Verma", r: "Contractor, Agra", t: "Good consistency in size and thickness across a large driveway order. Delivery came on the date they promised." },
  { n: "Sunita Rao", r: "Homeowner, Bhopal", t: "Our limestone terrace looks calm and clean. They helped us choose the finish that works around the pool." },
  { n: "Vikram Singh", r: "Landscape designer, Jaipur", t: "The cobbles and steppers are exactly what I wanted for a courtyard garden. Fair pricing and honest advice." },
  { n: "Priya Nair", r: "Developer, Pune", t: "Their CNC jaali panels were cut to our drawing with clean detail. A sample first made approval easy." }
];

const ICON = {
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg>',
  gem: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M9 3l3 6 3-6M12 21 9 9m3 12 3-12"/></svg>',
  hand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-8-4.4-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.6-8 11-8 11z"/></svg>',
  Instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  Facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.2C16.700 2.150 15.800 2 14.700 2 12.300 2 10.700 3.400 10.700 6.100v2.400H8v3.500h2.700V22H14v-10h2.600l.4-3.500z"/></svg>',
  WhatsApp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21l1.6-4.8A8.500 8.500 0 1 1 8 19.500z"/><path d="M9 9.500c0 3 2.500 5.500 5.500 5.500l1-1.200-1.800-1-.8.600c-.8-.4-1.600-1.200-2-2l.6-.8-1-1.800z" fill="currentColor" stroke="none"/></svg>',
  LinkedIn: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.500 8.800h3.300V20H4.500zM6.150 3.500a1.900 1.900 0 1 1 0 3.800 1.900 1.900 0 0 1 0-3.800zM10 8.800h3.100v1.500c.5-.9 1.600-1.800 3.300-1.800 3.400 0 4 2.200 4 5.100V20h-3.300v-5.500c0-1.300 0-3-1.800-3s-2.100 1.400-2.100 2.900V20H10z"/></svg>',
  YouTube: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.600 7.200a2.500 2.500 0 0 0-1.800-1.800C18.200 5 12 5 12 5s-6.200 0-7.800.4A2.500 2.500 0 0 0 2.400 7.200C2 8.800 2 12 2 12s0 3.200.4 4.800a2.500 2.500 0 0 0 1.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 0 0 1.800-1.800c.4-1.600.4-4.800.4-4.800s0-3.200-.4-4.800zM10 15V9l5.200 3z"/></svg>'
};

const LOGO = '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="2" y="24" width="36" height="12" rx="3" fill="#b47a5b"/><rect x="2" y="12" width="24" height="10" rx="3" fill="#e6e3dc"/><rect x="28" y="12" width="10" height="10" rx="3" fill="#6f8b7d"/><rect x="8" y="2" width="20" height="8" rx="3" fill="currentColor" opacity=".55"/></svg>';

const PAGES = [["index.html", "Home"], ["products.html", "Products"], ["about.html", "About"], ["contact.html", "Contact Us"]];

function currentPage() {
  const p = location.pathname.split("/").pop() || "index.html";
  return (p === "product.html" || p === "category.html") ? "products.html" : p;
}

function renderHeader() {
  const el = document.getElementById("site-header");
  if (!el) return;
  const cur = currentPage();
  const solid = el.dataset.solid === "true" ? "always-solid" : "";
  el.className = "site-header " + solid;
  el.innerHTML = `<div class="wrap nav">
    <a class="brand" href="index.html" aria-label="${COMPANY.name} home">${LOGO}<span>${COMPANY.name}<small>Sandstone &amp; limestone</small></span></a>
    <button class="nav-toggle" aria-label="Open menu" aria-expanded="false"><span></span></button>
    <nav class="nav-links" aria-label="Main">
      ${PAGES.map(([h, l]) => `<a href="${h}" ${h === cur ? 'aria-current="page"' : ""}>${l}</a>`).join("")}
      <a class="btn btn-primary" href="contact.html">Get a quote</a>
    </nav></div>`;
  const btn = el.querySelector(".nav-toggle");
  btn.addEventListener("click", () => {
    const open = document.body.classList.toggle("nav-open");
    btn.setAttribute("aria-expanded", open);
  });
  el.querySelectorAll(".nav-links a").forEach(a => a.addEventListener("click", () => document.body.classList.remove("nav-open")));
  if (!solid) {
    const on = () => el.classList.toggle("solid", scrollY > 40);
    on(); addEventListener("scroll", on, { passive: true });
  }
}

function renderFooter() {
  const el = document.getElementById("site-footer");
  if (!el) return;
  el.className = "site-footer";
  el.innerHTML = `<div class="wrap">
    <div class="foot-grid">
      <div>
        <a class="brand" href="index.html">${LOGO}<span>${COMPANY.name}</span></a>
        <p class="tagline">${COMPANY.tagline}</p>
        <div class="social">${Object.entries(COMPANY.social).map(([n, u]) => `<a href="${u}" aria-label="${n}" target="_blank" rel="noopener">${ICON[n]}</a>`).join("")}</div>
      </div>
      <div>
        <h4>Explore</h4>
        <ul>${PAGES.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join("")}</ul>
      </div>
      <div>
        <h4>${COMPANY.name}</h4>
        <ul>
          <li>${COMPANY.address}</li>
          ${COMPANY.phones.map(p => `<li><a href="tel:${p.replace(/\s/g, "")}">${p}</a></li>`).join("")}
          <li><a href="mailto:${COMPANY.email}">${COMPANY.email}</a></li>
        </ul>
      </div>
    </div>
    <div class="foot-bottom"><span>&copy; ${new Date().getFullYear()} ${COMPANY.name}. All rights reserved.</span><span>Morena, Madhya Pradesh, India</span></div>
  </div>`;
}

function tileHTML(t) {
  return `<a class="tile" href="${t.href}">
    <div class="tile-img"><img src="assets/img/${t.img}.jpg" alt="${t.name}" loading="lazy" width="960" height="720"></div>
    <h3>${t.name}${ICON.arrow}</h3><p>${t.blurb}</p></a>`;
}
const catOf = slug => CATEGORIES.find(c => c.slug === slug);
const firstOf = c => PRODUCTS.find(p => p.cat === c.slug);
// A category tile opens the sub-category page, or goes straight to the product when it has no sub-categories.
const catTile = c => ({ name: c.name, blurb: c.blurb, img: firstOf(c).slug, href: c.sub ? `category.html?c=${c.slug}` : `product.html?p=${firstOf(c).slug}` });
const prodTile = p => ({ name: p.name, blurb: p.blurb, img: p.slug, href: `product.html?p=${p.slug}` });

function renderProducts() {
  const el = document.getElementById("product-grid");
  if (el) el.innerHTML = CATEGORIES.map(c => tileHTML(catTile(c))).join("");
  const tr = document.getElementById("trending-grid");
  if (tr) tr.innerHTML = ["sandstone-paving", "limestone-paving", "wall-panels", "cnc-products"].map(s => tileHTML(catTile(catOf(s)))).join("");
}

function renderCategory() {
  const el = document.getElementById("sub-grid");
  if (!el) return;
  const c = catOf(new URLSearchParams(location.search).get("c"));
  if (!c || !c.sub) {
    document.getElementById("cat-title").textContent = "Category not found";
    el.innerHTML = `<p class="lead">That link doesn't match a category.</p><p><a class="btn btn-dark" href="products.html">View all products</a></p>`;
    return;
  }
  document.title = `${c.name} | ${COMPANY.name}`;
  document.getElementById("cat-title").textContent = c.name;
  document.getElementById("cat-crumb").textContent = c.name;
  document.getElementById("cat-blurb").textContent = c.blurb;
  el.innerHTML = PRODUCTS.filter(p => p.cat === c.slug).map(p => tileHTML(prodTile(p))).join("");
}

function renderDetail() {
  const el = document.getElementById("detail");
  if (!el) return;
  const p = PRODUCTS.find(x => x.slug === new URLSearchParams(location.search).get("p"));
  if (!p) {
    el.innerHTML = `<div><h1>Product not found</h1><p class="lead" style="margin:16px 0 24px">That link doesn't match a product. Browse the full range instead.</p><a class="btn btn-dark" href="products.html">View all products</a></div>`;
    return;
  }
  const c = catOf(p.cat);
  document.title = `${p.name} | ${COMPANY.name}`;
  document.getElementById("crumbs").innerHTML = `<a href="index.html">Home</a> / <a href="products.html">Products</a> / ${c.sub ? `<a href="category.html?c=${c.slug}">${c.name}</a> / ` : ""}<span>${p.name}</span>`;
  // Gallery: list real photo paths in the product's `images` array, or add files named <slug>-2.jpg, <slug>-3.jpg, <slug>-4.jpg
  const imgs = p.images || [1, 2, 3, 4].map(n => `assets/img/${p.slug}${n === 1 ? "" : "-" + n}.jpg`);
  const chips = a => `<div class="chips">${a.map(x => `<span class="chip">${x}</span>`).join("")}</div>`;
  el.innerHTML = `
    <div class="gallery">
      <div class="detail-img"><img id="main-img" src="${imgs[0]}" alt="${p.name}" width="960" height="720"></div>
      <div class="thumbs" role="group" aria-label="Product images">${imgs.map((src, n) => `<button type="button" class="thumb${n === 0 ? " active" : ""}" data-src="${src}" aria-label="Show image ${n + 1} of ${imgs.length}" aria-pressed="${n === 0}"><img src="${src}" alt="" loading="lazy"></button>`).join("")}</div>
    </div>
    <div>
      <h1>${p.name}</h1>
      <p class="lead">${p.desc}</p>
      <dl class="specs">
        <div><dt>Stone</dt><dd>${p.stone}</dd></div>
        <div><dt>Sizes</dt><dd>${p.sizes}</dd></div>
        <div><dt>Thickness</dt><dd>${p.thickness}</dd></div>
        <div><dt>Finishes</dt><dd>${chips(p.finishes)}</dd></div>
        <div><dt>Colours</dt><dd>${chips(p.colours)}</dd></div>
        <div><dt>Used for</dt><dd>${chips(p.uses)}</dd></div>
      </dl>
      <div class="hero-cta">
        <a class="btn btn-primary" href="contact.html?product=${encodeURIComponent(p.name)}">Request a quote</a>
        <a class="btn btn-ghost" href="${c.sub ? "category.html?c=" + c.slug : "products.html"}">${c.sub ? "Back to " + c.name : "All products"}</a>
      </div>
    </div>`;
  const mainImg = document.getElementById("main-img");
  el.querySelectorAll(".thumb").forEach(t => t.addEventListener("click", () => {
    mainImg.src = t.dataset.src;
    el.querySelectorAll(".thumb").forEach(o => { o.classList.toggle("active", o === t); o.setAttribute("aria-pressed", o === t); });
  }));
  const more = document.getElementById("related");
  if (more) {
    const sibs = c.sub ? PRODUCTS.filter(x => x.cat === c.slug && x.slug !== p.slug).map(prodTile) : [];
    const others = CATEGORIES.filter(x => x.slug !== c.slug).map(catTile);
    more.innerHTML = [...sibs, ...others].slice(0, 4).map(tileHTML).join("");
  }
}

function renderReviews() {
  const el = document.getElementById("review-track");
  if (!el) return;
  const card = r => `<figure class="review"><div class="stars" aria-label="5 out of 5 stars">★★★★★</div>
    <blockquote>${r.t}</blockquote>
    <figcaption class="who"><div class="avatar">${r.n[0]}</div><div><b>${r.n}</b><span>${r.r}</span></div></figcaption></figure>`;
  el.innerHTML = REVIEWS.map(card).join("") + REVIEWS.map(card).join("");
}

function initHero() {
  const slides = [...document.querySelectorAll(".hero-slide")];
  const dotsEl = document.getElementById("hero-dots");
  if (!slides.length || !dotsEl) return;
  const DUR = 6000;
  const hero = document.querySelector(".hero");
  hero.style.setProperty("--dur", DUR + "ms");
  let i = 0, timer;
  const dots = slides.map((_, n) => {
    const b = document.createElement("button");
    b.setAttribute("aria-label", "Show slide " + (n + 1));
    b.addEventListener("click", () => { go(n); });
    dotsEl.appendChild(b); return b;
  });
  function go(n) {
    i = n;
    slides.forEach((s, k) => s.classList.toggle("active", k === i));
    dots.forEach((d, k) => { d.classList.remove("active"); if (k === i) { void d.offsetWidth; d.classList.add("active"); } });
    clearTimeout(timer);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) timer = setTimeout(() => go((i + 1) % slides.length), DUR);
  }
  go(0);
}

function initContact() {
  const f = document.getElementById("contact-form");
  if (!f) return;
  const pre = new URLSearchParams(location.search).get("product");
  if (pre) {
    const sel = f.querySelector("[name=product]");
    if (![...sel.options].some(o => o.value === pre)) sel.add(new Option(pre, pre));
    sel.value = pre;
  }
  const note = f.querySelector(".form-note");
  f.addEventListener("submit", e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(f));
    if (!d.name.trim() || !d.message.trim() || !(d.phone.trim() || d.email.trim())) {
      note.className = "form-note err";
      note.textContent = "Add your name, a message, and a phone number or email so we can reply.";
      return;
    }
    // TODO: connect to a form service or backend. For now, open the visitor's email app.
    const body = `Name: ${d.name}\nPhone: ${d.phone}\nEmail: ${d.email}\nProduct: ${d.product}\n\n${d.message}`;
    location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent("Enquiry: " + (d.product || "General"))}&body=${encodeURIComponent(body)}`;
    note.className = "form-note ok";
    note.textContent = "Thanks, " + d.name.split(" ")[0] + ". Your email app should open with the enquiry ready to send.";
    f.reset();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderHeader(); renderFooter(); renderProducts(); renderCategory(); renderDetail(); renderReviews(); document.querySelectorAll(".vi").forEach(e=>{e.innerHTML=ICON[e.dataset.icon]}); initHero(); initContact();
});
