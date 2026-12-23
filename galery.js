// DAFTAR FOTO: taruh file di folder assets/, lalu tulis namanya di sini (huruf besar/kecil harus sama)
const galeri = {
  "Foto bersama": ["b1.jpg", "b2.jpg", "b3.jpg", "b4.jpg", "b5.jpg", "b6.jpg"],
  "Foto event": ["e1.jpg", "e2.jpg", "e3.jpg", "e4.jpg", "e5.jpg", "e6.jpg", "e7.jpg", "e8.jpg", "e9.jpg", "e10.jpg", "e11.jpg"],
  "Foto random": ["r1.jpg", "r2.jpg", "r3.jpg", "r4.jpg", "r5.jpg", "r6.jpg", "r7.jpg", "r8.jpg", "r9.jpg", "r10.jpg", "r11.jpg", "r12.jpg"]
};
// KETERANGAN FOTO: "b1.jpg": "tulisan". Yang kosong memakai judul slider
const keterangan = {};

const album = document.getElementById("album");
const besar = document.getElementById("besar");

Object.entries(galeri).forEach(([judul, foto]) => {
  const el = document.createElement("div");
  el.className = "set";
  el.innerHTML = `<h3>${judul}</h3><div class="panggung">${foto.map((f, i) =>
    `<div class="slide"><img src="assets/${f}" data-file="${f}" alt="${judul} ${i + 1}" loading="lazy"><button class="lihat"><i class="fa-solid fa-eye"></i> Lihat</button></div>`
  ).join("")}</div><div class="tombol"><button aria-label="Sebelumnya"><i class="fa-solid fa-chevron-left"></i></button><span></span><button aria-label="Berikutnya"><i class="fa-solid fa-chevron-right"></i></button></div>`;
  album.append(el);

  // Foto yang tidak ditemukan diganti kotak kosong
  el.querySelectorAll("img").forEach(img => {
    img.onerror = () => {
      const kosong = document.createElement("div");
      kosong.className = "kosong";
      kosong.innerHTML = '<i class="fa-solid fa-camera"></i>';
      img.replaceWith(kosong);
    };
  });

  let ke = 0;
  const n = foto.length, kartu = el.querySelectorAll(".slide");
  const atur = d => {
    ke = (ke + d + n) % n;
    kartu.forEach((k, i) => k.className = "slide" + (i === ke ? " tengah" : i === (ke + 1) % n ? " kanan" : i === (ke - 1 + n) % n ? " kiri" : ""));
    el.querySelector(".tombol span").textContent = `${ke + 1} / ${n}`;
  };
  const [a, b] = el.querySelectorAll(".tombol button");
  a.onclick = () => atur(-1);
  b.onclick = () => atur(1);

  let x;
  const pg = el.querySelector(".panggung");
  pg.ontouchstart = e => x = e.touches[0].clientX;
  pg.ontouchend = e => {
    const d = e.changedTouches[0].clientX - x;
    if (Math.abs(d) > 40) atur(d < 0 ? 1 : -1);
  };
  atur(0);
});

album.addEventListener("click", e => {
  const t = e.target.closest(".lihat");
  if (!t) return;
  const img = t.parentElement.querySelector("img");
  if (!img) return;
  const gambar = besar.querySelector("img");
  gambar.src = img.src;
  gambar.alt = img.alt;
  document.getElementById("ket").textContent = keterangan[img.dataset.file] || t.closest(".set").querySelector("h3").textContent;
  besar.showModal();
});
// Tutup dengan animasi mengecil
let menutup = false;
const tutupFoto = () => {
  if (menutup) return;
  if (!besar.animate || matchMedia("(prefers-reduced-motion:reduce)").matches) return besar.close();
  menutup = true;
  const anim = besar.animate([{scale:1,opacity:1},{scale:.3,opacity:0}], {duration:250, easing:"ease-in", fill:"forwards"});
  anim.onfinish = () => { besar.close(); anim.cancel(); menutup = false; };
};
document.getElementById("tutup").onclick = tutupFoto;
besar.onclick = e => { if (e.target === besar) tutupFoto(); };
besar.addEventListener("cancel", e => { e.preventDefault(); tutupFoto(); });
