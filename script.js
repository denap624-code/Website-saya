/* =========================================================
   UNDANGAN PERNIKAHAN DIGITAL
   -------------------------------------------------------
   Pembeli/pemilik cukup mengedit bagian CONFIG di bawah ini.
   Jangan ubah tanda kutip (" ") atau koma (,) di akhir baris.
   ========================================================= */
const CONFIG = {

  /* ---------- MEMPELAI ---------- */
  groom: {
    nick: "Aditya",                         // nama panggilan (tampil besar)
    full: "Aditya Pratama, S.T.",           // nama lengkap
    parentsLine: "Putra pertama dari",
    father: "Bapak Data Contoh",
    mother: "Ibu Data Contoh",
    photo: "img/groom.jpg"                  // taruh foto di folder img/
  },
  bride: {
    nick: "Nabila",
    full: "Nabila Safira Putri, S.Pd.",
    parentsLine: "Putri kedua dari",
    father: "Bapak Data Contoh",
    mother: "Ibu Data Contoh",
    photo: "img/bride.jpg"
  },

  /* ---------- TANGGAL ---------- */
  // Format: TAHUN-BULAN-TANGGAL T JAM:MENIT:00 +07:00 (WIB)
  weddingDate: "2027-12-20T08:00:00+07:00",
  location: "Bandung",                      // dipakai di judul kalender

  /* ---------- FOTO LATAR ---------- */
  // Kosongkan ("") untuk memakai latar hijau polos.
  coverPhoto: "img/cover.jpg",
  heroPhoto: "img/hero.jpg",

  /* ---------- ACARA ---------- */
  events: [
    {
      title: "Akad nikah",
      date: "2027-12-20",                   // TAHUN-BULAN-TANGGAL
      time: "08.00 – 10.00 WIB",
      place: "Masjid Agung (Contoh)",
      address: "Jl. Contoh No. 1, Kota Bandung, Jawa Barat",
      mapUrl: ""                            // kosongkan = dibuat otomatis dari alamat
    },
    {
      title: "Resepsi",
      date: "2027-12-20",
      time: "11.00 – 14.00 WIB",
      place: "Gedung Serbaguna (Contoh)",
      address: "Jl. Contoh No. 2, Kota Bandung, Jawa Barat",
      mapUrl: ""                            // atau tempel link Google Maps di sini
    }
  ],

  /* ---------- GALERI (tambah/kurangi sesuka hati) ---------- */
  gallery: [
    "img/gallery-1.jpg",
    "img/gallery-2.jpg",
    "img/gallery-3.jpg",
    "img/gallery-4.jpg",
    "img/gallery-5.jpg",
    "img/gallery-6.jpg"
  ],

  /* ---------- HADIAH ---------- */
  gifts: [
    { bank: "BCA",     number: "1234567890", name: "a.n. Aditya Pratama" },
    { bank: "Mandiri", number: "9876543210", name: "a.n. Nabila Safira Putri" }
  ],
  giftAddress: {
    name: "Nabila Safira Putri",
    text: "Jl. Contoh No. 3, Kota Bandung, Jawa Barat 40100 (Telp. 0812-3456-7890)"
  },

  /* ---------- LAIN-LAIN ---------- */
  music: "audio/music.mp3",                 // taruh file musik di folder audio/
  whatsapp: "6281234567890",                // nomor WA penerima RSVP, awali 62 tanpa + atau 0. Kosongkan jika tidak mau.
  storageKey: "undangan-aditya-nabila"      // ganti jika satu website dipakai banyak undangan
};

/* =========================================================
   KODE PROGRAM — tidak perlu diubah
   ========================================================= */
(() => {
  "use strict";

  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const esc = (t) => String(t).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const weddingTime = new Date(CONFIG.weddingDate);

  /* ---------- Tanggal otomatis ---------- */
  const fmt = (opts, d = weddingTime, tz = "Asia/Jakarta") => new Intl.DateTimeFormat("id-ID", { timeZone: tz, ...opts }).format(d);
  const DATA = {
    ...CONFIG,
    dateLong:  fmt({ weekday: "long", day: "numeric", month: "long", year: "numeric" }),
    dateShort: fmt({ day: "numeric", month: "long", year: "numeric" })
  };

  /* ---------- Toast ---------- */
  let toastTimer;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  /* ---------- Foto pengganti otomatis (jika file foto belum ada) ---------- */
  function placeholder(label = "", seed = 0) {
    const initial = esc((label || "♥").trim().charAt(0).toUpperCase());
    const tones = [["#899681", "#35483B"], ["#a3ae9b", "#4b6152"], ["#C7A66A", "#899681"]];
    const [a, b] = tones[seed % tones.length];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800">
      <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>
      <rect width="600" height="800" fill="url(#g)"/>
      <circle cx="300" cy="330" r="150" fill="none" stroke="#F7F3EC" stroke-opacity=".35"/>
      <circle cx="300" cy="330" r="190" fill="none" stroke="#F7F3EC" stroke-opacity=".18"/>
      <text x="300" y="385" text-anchor="middle" font-family="Georgia,serif" font-size="150" font-style="italic" fill="#F7F3EC" fill-opacity=".9">${initial}</text>
      <text x="300" y="700" text-anchor="middle" font-family="Arial,sans-serif" font-size="22" letter-spacing="4" fill="#F7F3EC" fill-opacity=".6">GANTI DENGAN FOTO</text></svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  function setPhoto(img, src, label, seed) {
    img.onerror = () => { img.onerror = null; img.src = placeholder(label, seed); };
    img.src = src || placeholder(label, seed);
  }
  function setBackground(el, src) {
    if (!src) return;
    const probe = new Image();
    probe.onload = () => { el.style.backgroundImage = `url("${src}")`; el.classList.add("has-photo"); };
    probe.src = src; // jika gagal dimuat, latar hijau tetap dipakai
  }
  const getPath = (obj, path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), obj);

  /* ---------- Isi konten dari CONFIG ---------- */
  function fillContent() {
    $$("[data-text]").forEach((el) => { el.textContent = getPath(DATA, el.dataset.text) ?? ""; });
    $$("[data-photo]").forEach((img, i) => {
      const label = getPath(DATA, img.dataset.label);
      setPhoto(img, getPath(DATA, img.dataset.photo), label, i);
    });
    setBackground($("#coverBg"), CONFIG.coverPhoto);
    setBackground($("#heroBg"), CONFIG.heroPhoto);

    // nama tamu dari link: ?to=Nama+Tamu
    const guest = new URLSearchParams(location.search).get("to");
    if (guest) {
      $("#guestName").textContent = guest.slice(0, 60);
      $("#rsvpName").value = guest.slice(0, 40);
      $("#wishName").value = guest.slice(0, 40);
    }
    document.title = `The Wedding of ${CONFIG.groom.nick} & ${CONFIG.bride.nick}`;
  }

  /* ---------- Acara ---------- */
  function renderEvents() {
    $("#events").innerHTML = CONFIG.events.map((e) => {
      const date = fmt({ weekday: "long", day: "numeric", month: "long", year: "numeric" }, new Date(e.date + "T00:00:00Z"), "UTC");
      const map = e.mapUrl || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(e.place + " " + e.address);
      return `<article class="event reveal">
        <h3>${esc(e.title)}</h3>
        <p class="event__date">${esc(date)}</p>
        <p class="event__time">${esc(e.time)}</p>
        <p class="event__place">${esc(e.place)}</p>
        <p class="muted">${esc(e.address)}</p>
        <a class="btn btn--outline" href="${esc(map)}" target="_blank" rel="noopener">Buka Google Maps</a>
      </article>`;
    }).join("");
  }

  /* ---------- Galeri + lightbox ---------- */
  function renderGallery() {
    const wrap = $("#gallery");
    CONFIG.gallery.forEach((src, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "reveal";
      btn.setAttribute("aria-label", `Lihat foto ${i + 1}`);
      const img = document.createElement("img");
      img.alt = `Foto galeri ${i + 1}`;
      img.loading = "lazy";
      setPhoto(img, src, "♥", i);
      btn.appendChild(img);
      btn.addEventListener("click", () => openLightbox(img.src));
      wrap.appendChild(btn);
    });
  }
  const lb = $("#lightbox");
  function openLightbox(src) { $("#lbImg").src = src; lb.hidden = false; }
  function closeLightbox() { lb.hidden = true; }
  $("#lbClose").addEventListener("click", closeLightbox);
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLightbox(); });

  /* ---------- Hadiah + salin ---------- */
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text; ta.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(ta); ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      if (!ok) throw new Error("copy gagal");
    }
  }
  function renderGifts() {
    $("#gifts").innerHTML = CONFIG.gifts.map((g) => `
      <div class="gift reveal">
        <div class="gift__bank">${esc(g.bank)}</div>
        <div class="gift__number">${esc(g.number)}</div>
        <div class="gift__name">${esc(g.name)}</div>
        <button class="btn btn--outline" type="button" data-copy="${esc(g.number)}" data-msg="Nomor rekening ${esc(g.bank)} disalin">Salin nomor rekening</button>
      </div>`).join("");
    $("#giftAddressName").textContent = CONFIG.giftAddress.name;
    $("#giftAddress").textContent = CONFIG.giftAddress.text;

    document.addEventListener("click", async (e) => {
      const btn = e.target.closest("[data-copy]");
      if (!btn) return;
      try { await copyText(btn.dataset.copy); toast(btn.dataset.msg || "Berhasil disalin"); }
      catch { toast("Gagal menyalin, silakan salin manual"); }
    });
    $("#copyAddrBtn").dataset.copy = `${CONFIG.giftAddress.name}\n${CONFIG.giftAddress.text}`;
    $("#copyAddrBtn").dataset.msg = "Alamat disalin";
  }

  /* ---------- Countdown ---------- */
  function startCountdown() {
    const ids = ["cdDays", "cdHours", "cdMins", "cdSecs"].map((i) => $("#" + i));
    const msg = $("#cdMsg");
    const pad = (n) => String(n).padStart(2, "0");
    function tick() {
      const diff = weddingTime - Date.now();
      if (diff <= 0) {
        ids.forEach((el) => (el.textContent = "00"));
        msg.textContent = "Hari bahagia telah tiba";
        return;
      }
      const s = Math.floor(diff / 1000);
      ids[0].textContent = pad(Math.floor(s / 86400));
      ids[1].textContent = pad(Math.floor((s % 86400) / 3600));
      ids[2].textContent = pad(Math.floor((s % 3600) / 60));
      ids[3].textContent = pad(s % 60);
      msg.textContent = "";
    }
    tick();
    setInterval(tick, 1000);
  }

  /* ---------- Simpan ke kalender (.ics) ---------- */
  $("#calBtn").addEventListener("click", () => {
    const toUTC = (d) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    const end = new Date(weddingTime.getTime() + 6 * 3600 * 1000);
    const ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Undangan Digital//ID", "BEGIN:VEVENT",
      `UID:${Date.now()}@undangan`, `DTSTAMP:${toUTC(new Date())}`,
      `DTSTART:${toUTC(weddingTime)}`, `DTEND:${toUTC(end)}`,
      `SUMMARY:Pernikahan ${CONFIG.groom.nick} & ${CONFIG.bride.nick}`,
      `LOCATION:${CONFIG.location}`, "END:VEVENT", "END:VCALENDAR"
    ].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    a.download = "pernikahan.ics";
    document.body.appendChild(a); a.click(); a.remove();
    toast("File kalender diunduh");
  });

  /* ---------- Penyimpanan lokal (RSVP & ucapan) ---------- */
  const store = {
    get(k, fallback) { try { return JSON.parse(localStorage.getItem(CONFIG.storageKey + ":" + k)) ?? fallback; } catch { return fallback; } },
    set(k, v) { try { localStorage.setItem(CONFIG.storageKey + ":" + k, JSON.stringify(v)); } catch { /* abaikan */ } }
  };

  /* ---------- RSVP ---------- */
  function setupRSVP() {
    const form = $("#rsvpForm"), guests = $("#rsvpGuests"), err = $("#rsvpError");
    $$('input[name="attend"]', form).forEach((r) => r.addEventListener("change", () => {
      guests.disabled = form.attend.value === "Tidak hadir";
    }));
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      if (!name) { err.textContent = "Nama wajib diisi."; form.name.focus(); return; }
      err.textContent = "";
      const attend = form.attend.value;
      const count = attend === "Hadir" ? guests.value : "0";

      const list = store.get("rsvp", []);
      list.push({ name, attend, count, at: Date.now() });
      store.set("rsvp", list);

      toast("Terima kasih, konfirmasi Anda terkirim");
      if (CONFIG.whatsapp) {
        const text = attend === "Hadir"
          ? `Halo, saya ${name} konfirmasi hadir (${count} orang) di pernikahan ${CONFIG.groom.nick} & ${CONFIG.bride.nick}. Terima kasih.`
          : `Halo, saya ${name}. Mohon maaf, saya tidak dapat hadir di pernikahan ${CONFIG.groom.nick} & ${CONFIG.bride.nick}. Selamat berbahagia.`;
        window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      }
      form.reset();
      guests.disabled = false;
    });
  }

  /* ---------- Ucapan & doa ---------- */
  function timeAgo(t) {
    const m = Math.floor((Date.now() - t) / 60000);
    if (m < 1) return "baru saja";
    if (m < 60) return `${m} menit lalu`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${h} jam lalu`;
    return `${Math.floor(h / 24)} hari lalu`;
  }
  function setupWishes() {
    const form = $("#wishForm"), list = $("#wishList"), err = $("#wishError");
    const seed = [
      { name: "Keluarga Besar (Contoh)", text: "Selamat menempuh hidup baru. Semoga menjadi keluarga sakinah, mawaddah, warahmah.", at: Date.now() - 86400000 * 2 },
      { name: "Sahabat (Contoh)", text: "Bahagia selalu untuk kalian berdua. Barakallahu lakuma!", at: Date.now() - 86400000 }
    ];
    function render() {
      const wishes = [...store.get("wishes", []), ...seed].sort((a, b) => b.at - a.at);
      list.innerHTML = wishes.map((w) => `
        <li class="wish">
          <div class="wish__head"><span class="wish__name">${esc(w.name)}</span><time>${timeAgo(w.at)}</time></div>
          <p>${esc(w.text)}</p>
        </li>`).join("");
    }
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#wishName").value.trim(), text = $("#wishText").value.trim();
      if (!name || !text) { err.textContent = "Nama dan ucapan wajib diisi."; return; }
      err.textContent = "";
      const mine = store.get("wishes", []);
      mine.push({ name, text, at: Date.now() });
      store.set("wishes", mine);
      $("#wishText").value = "";
      render();
      list.scrollTop = 0;
      toast("Terima kasih atas ucapannya");
    });
    render();
  }

  /* ---------- Musik ---------- */
  const audio = new Audio();
  audio.loop = true;
  audio.preload = "none";
  audio.src = CONFIG.music;
  const musicBtn = $("#musicBtn");
  audio.addEventListener("play",  () => musicBtn.classList.add("is-playing"));
  audio.addEventListener("pause", () => musicBtn.classList.remove("is-playing"));
  musicBtn.addEventListener("click", () => {
    if (audio.paused) {
      audio.play().catch(() => toast("File musik belum ditemukan di folder audio/"));
    } else {
      audio.pause();
    }
  });

  /* ---------- Animasi muncul & navigasi aktif ---------- */
  function startReveal() {
    const items = $$(".reveal");
    if (!("IntersectionObserver" in window)) { items.forEach((el) => el.classList.add("visible")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    items.forEach((el) => io.observe(el));
  }
  function startNavSpy() {
    const links = $$("#nav a");
    if (!("IntersectionObserver" in window)) return;
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
      });
    }, { threshold: 0.45 });
    ["home", "mempelai", "acara", "galeri", "ucapan"].forEach((id) => { const s = document.getElementById(id); if (s) spy.observe(s); });
  }

  /* ---------- Buka undangan ---------- */
  $("#openBtn").addEventListener("click", () => {
    $("#cover").classList.add("is-open");
    document.body.classList.remove("locked");
    window.scrollTo(0, 0);
    $("#nav").hidden = false;
    musicBtn.hidden = false;
    audio.play().catch(() => { /* musik belum ada / diblokir browser: tombol musik tetap bisa dipakai */ });
    startReveal();
    startNavSpy();
    setTimeout(() => { $("#cover").style.display = "none"; }, 1400);
  });

  /* ---------- Jalankan ---------- */
  fillContent();
  renderEvents();
  renderGallery();
  renderGifts();
  startCountdown();
  setupRSVP();
  setupWishes();
})();
