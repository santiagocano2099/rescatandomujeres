/* =========================================================
   CONFIGURA AQUÍ los datos de contacto reales de la asociación.
   Todo el sitio toma los enlaces de este objeto.
   ========================================================= */
const CONTACTO = {
  whatsapp: "521XXXXXXXXXX",                          // TODO: número con lada, sin espacios ni "+"
  facebook: "https://www.facebook.com/",               // TODO: URL de la página de Facebook
  instagram: "https://www.instagram.com/",             // TODO: URL de Instagram
  email: "contacto@rescatandomujeres.com",             // TODO: correo real
};

const waLink = (msg) => `https://wa.me/${CONTACTO.whatsapp}?text=${encodeURIComponent(msg)}`;

/* ---------- Enlaces de contacto ---------- */
document.querySelectorAll("[data-link]").forEach((a) => {
  const k = a.dataset.link;
  a.href = k === "email" ? `mailto:${CONTACTO.email}` : k === "whatsapp" ? waLink("Hola, Rescatando Mujeres 👋") : CONTACTO[k];
  if (k !== "email") { a.target = "_blank"; a.rel = "noopener"; }
});
document.querySelectorAll("[data-wa]").forEach((a) => {
  a.href = waLink(a.dataset.wa); a.target = "_blank"; a.rel = "noopener";
});
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Nav: ocultar al bajar, menú móvil ---------- */
const nav = document.getElementById("nav");
const burger = nav.querySelector(".nav__burger");
let lastY = 0;
addEventListener("scroll", () => {
  const y = scrollY;
  nav.classList.toggle("is-hidden", y > lastY && y > 300 && !nav.classList.contains("is-open"));
  lastY = y;
}, { passive: true });
burger.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  burger.setAttribute("aria-expanded", open);
});
nav.querySelectorAll(".nav__links a").forEach((a) => a.addEventListener("click", () => {
  nav.classList.remove("is-open"); burger.setAttribute("aria-expanded", false);
}));

/* ---------- Rotador del hero ---------- */
const frases = [
  "abriga el invierno.",
  "abre un libro nuevo.",
  "vuelve a caminar.",
  "regala una tarde de juego.",
  "cambia el día.",
];
const word = document.querySelector(".rotator__word");
let fi = 0;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduce) setInterval(() => {
  word.classList.add("out");
  setTimeout(() => { fi = (fi + 1) % frases.length; word.textContent = frases[fi]; word.classList.remove("out"); }, 450);
}, 2800);

/* ---------- Ruta de tianguis ---------- */
const TOTAL_TIANGUIS = 11; // actualiza este número con cada nuevo tianguis
const track = document.querySelector(".route__track");
for (let i = 1; i <= TOTAL_TIANGUIS + 1; i++) {
  const d = document.createElement("div");
  d.className = "stop" + (i === TOTAL_TIANGUIS ? " stop--last" : "") + (i > TOTAL_TIANGUIS ? " stop--next" : "");
  d.innerHTML = i > TOTAL_TIANGUIS ? `#${i}<small>próximo</small>` : `#${i}<small>${i === TOTAL_TIANGUIS ? "el más reciente" : "realizado"}</small>`;
  d.style.transitionDelay = `${i * 70}ms`;
  track.appendChild(d);
}

/* ---------- Reveal + contadores ---------- */
const countUp = (el) => {
  const end = +el.dataset.count; const t0 = performance.now(); const dur = 1400;
  const step = (t) => {
    const p = Math.min((t - t0) / dur, 1);
    el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  };
  reduce ? (el.textContent = end) : requestAnimationFrame(step);
};
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("is-in");
    e.target.querySelectorAll?.("[data-count]").forEach(countUp);
    if (e.target.matches("[data-count]")) countUp(e.target);
    if (e.target.classList.contains("route")) track.querySelectorAll(".stop").forEach((s) => s.classList.add("is-in"));
    io.unobserve(e.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal, .hero__stats").forEach((el) => io.observe(el));

/* ---------- Parallax del collage ---------- */
if (!reduce && matchMedia("(pointer:fine)").matches) {
  const tiles = document.querySelectorAll(".tile");
  const hero = document.querySelector(".hero");
  hero.addEventListener("mousemove", (e) => {
    const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
    tiles.forEach((t, i) => {
      const f = (i + 1) * 6;
      t.style.translate = `${x * f}px ${y * f}px`;
    });
  });
}

/* ---------- Wizard de donación ---------- */
const DONACIONES = {
  ropa:      { prog: "Tianguis Solidario", text: "Tu ropa se clasifica y llega gratis a familias en el próximo tianguis.", tip: "Tip: limpia, doblada y en buen estado. Las chamarras son prioridad esta temporada.", msg: "Hola, quiero donar ropa/chamarras para el Tianguis Solidario" },
  libros:    { prog: "Letras Solidarias", text: "Tus libros vuelven a abrirse en manos de niñas, niños y jóvenes que los esperan.", tip: "Tip: cuentos, novelas, libros escolares y de consulta en buen estado.", msg: "Hola, quiero donar libros para Letras Solidarias" },
  movilidad: { prog: "Muletas y sillas de ruedas", text: "Tu muleta, andadera o silla de ruedas le devuelve la movilidad a alguien que no puede pagarla.", tip: "Tip: si necesita una pequeña reparación, avísanos igual. Lo vemos juntos.", msg: "Hola, quiero donar muletas / silla de ruedas" },
  reciclaje: { prog: "Reciclando y Transformando · Reciclum", text: "Tus electrónicos y reciclables se procesan de forma responsable y tu comunidad recibe un apoyo.", tip: "Tip: organiza a tus vecinos. Entre más juntan, mayor es el apoyo para la colonia.", msg: "Hola, quiero participar en Reciclando y Transformando con mis vecinos" },
  juguetes:  { prog: "Feria de la Comunidad", text: "Tus juguetes llegan a las ferias con inflables y a los tianguis, directo a manos infantiles.", tip: "Tip: completos, limpios y funcionando. Los peluches, bien lavados.", msg: "Hola, quiero donar juguetes" },
  tiempo:    { prog: "Voluntariado", text: "Tu tiempo es la donación más valiosa: sin voluntarios no hay lona tendida ni inflable inflado.", tip: "Tip: no necesitas experiencia, solo ganas. Te decimos cuándo es el próximo evento.", msg: "Hola, quiero ser voluntari@ de Rescatando Mujeres" },
};
const picks = document.querySelectorAll(".pick");
const impact = document.querySelector(".impact");
const waBtn = document.getElementById("waBtn");
function selectType(type) {
  const d = DONACIONES[type]; if (!d) return;
  picks.forEach((p) => {
    const on = p.dataset.type === type;
    p.classList.toggle("is-active", on); p.setAttribute("aria-checked", on);
  });
  document.getElementById("impactProgram").textContent = d.prog;
  document.getElementById("impactText").textContent = d.text;
  document.getElementById("impactTip").textContent = d.tip;
  waBtn.href = waLink(d.msg);
  impact.classList.remove("flash"); void impact.offsetWidth; impact.classList.add("flash");
}
picks.forEach((p) => p.addEventListener("click", () => selectType(p.dataset.type)));
document.querySelectorAll("[data-donate]").forEach((a) => a.addEventListener("click", () => selectType(a.dataset.donate)));
selectType("ropa");

/* ---------- Lightbox ---------- */
const lb = document.getElementById("lightbox");
document.querySelectorAll(".masonry figure, .strip img").forEach((el) => {
  el.addEventListener("click", () => {
    const img = el.tagName === "IMG" ? el : el.querySelector("img");
    lb.querySelector("img").src = img.src;
    lb.querySelector("img").alt = img.alt;
    lb.querySelector("p").textContent = el.querySelector?.("figcaption")?.textContent || img.alt;
    lb.showModal();
  });
});
lb.addEventListener("click", (e) => { if (e.target === lb || e.target.classList.contains("lightbox__close")) lb.close(); });
