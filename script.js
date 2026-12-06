const menuBtn = document.querySelector(".menu-btn");
const menu = document.querySelector("#menu");

menuBtn.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});

menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

const routines = {
  kuru: {
    title: "Kuru cilt için örnek rutin",
    morning: ["Nazik, köpürmeyen temizleyici", "Nemlendirici serum", "Zengin krem ve güneş kremi"],
    evening: ["Yağ bazlı temizlik", "Onarıcı nemlendirici", "Gece için daha yoğun krem"]
  },
  yagli: {
    title: "Yağlı cilt için örnek rutin",
    morning: ["Jel temizleyici", "Hafif, yağsız nemlendirici", "Mat bitişli güneş kremi"],
    evening: ["Çift temizlik", "Gözenek odaklı hafif serum", "İnce tabaka nemlendirici"]
  },
  karma: {
    title: "Karma cilt için örnek rutin",
    morning: ["Dengeli temizleyici", "T bölgesine hafif, yanaklara nemli krem", "Güneş kremi"],
    evening: ["Temizlik", "T bölgesine dengeleyici bakım", "Yanaklara daha yoğun nem"]
  },
  hassas: {
    title: "Hassas cilt için örnek rutin",
    morning: ["Parfümsüz, ılık suyla temizlik", "Sakinleştirici nemlendirici", "Mineral güneş kremi"],
    evening: ["Nazik temizlik", "Bariyer onarıcı krem", "Yeni ürünü önce küçük alanda dene"]
  }
};

const out = document.querySelector("#routine-out");
const typeButtons = document.querySelectorAll(".type-row button");

typeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const routine = routines[button.dataset.type];
    typeButtons.forEach((item) => item.classList.toggle("active", item === button));
    out.innerHTML = `
      <h3>${routine.title}</h3>
      <p>Sabah</p>
      <ul>${routine.morning.map((step) => `<li>${step}</li>`).join("")}</ul>
      <p>Akşam</p>
      <ul>${routine.evening.map((step) => `<li>${step}</li>`).join("")}</ul>
    `;
  });
});
