// Menú en celular y selector de protocolos. Sin JavaScript, todo el contenido se ve igual.
document.documentElement.classList.add("con-js");
const abrir = document.querySelector(".abrir");
abrir.addEventListener("click", () => {
  const abierto = document.querySelector(".cab").classList.toggle("abierto");
  abrir.setAttribute("aria-expanded", abierto);
});

const elegir = document.querySelector(".elegir");
if (elegir) {
  const botones = [...elegir.querySelectorAll("button")];
  const mostrar = (b) => botones.forEach((x) => {
    const activo = x === b;
    x.setAttribute("aria-selected", activo);
    x.tabIndex = activo ? 0 : -1;
    document.getElementById(x.getAttribute("aria-controls")).hidden = !activo;
  });
  elegir.hidden = false;
  botones.forEach((b, i) => {
    b.addEventListener("click", () => mostrar(b));
    b.addEventListener("keydown", (e) => {
      const paso = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!paso) return;
      const otro = botones[(i + paso + botones.length) % botones.length];
      mostrar(otro);
      otro.focus();
    });
  });
  // permite enlazar directo a una ficha: servicios.html#ansiedad
  mostrar(botones.find((b) => "#" + b.getAttribute("aria-controls") === location.hash) || botones[0]);
}
