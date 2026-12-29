/* ==========================================================================
   FEATURES.JS
   script.js içindeki masallara dokunmadan siteye eklenen her şey burada:
   1. Masal analizi verisi (Google Colab)        5. Masal manzarası (saat, fener, köy)
   2. Güneş, ay ve saat hesapları                6. Rozetler, ezgi, "Masalı bana oku"
   3. Gökyüzü: yıldız, yağmur, kar (canvas)      7. Masalını Düşle oyunu
   4. Konum ve hava (BigDataCloud, Open-Meteo)   8. Duyguya göre masal seçme   9. Animasyonlar
   ========================================================================== */

/* ==========================================================================
   1. MASAL ANALİZİ
   Bu bloğu analiz/masal_metin_analizi.ipynb yazdırır (bölüm 17).
   ========================================================================== */
const MASAL_ANALIZI = {
  1: {"ad": "Kül Eşek", "dk": 4, "okuma": "Uzun okuma", "yas": "10+", "tema": {"Macera": 1.2, "Gerilim": 5.1, "Sihir": 0.6, "Sevgi": 1.4}, "motif": {"kardeş": 20, "ateş": 8, "dev": 7, "kocakarı": 7, "kedi": 6, "yılan": 5, "köy": 3, "mağara": 3, "su": 3, "ağaç": 2, "eşek": 2, "av": 1, "beddua": 1, "dağ": 1, "kuş": 1, "taş": 1, "çeşme": 1}},
  2: {"ad": "Mitişik Kız", "dk": 3, "okuma": "Uzun okuma", "yas": "8+", "tema": {"Macera": 0.9, "Gerilim": 3.9, "Sihir": 0.0, "Sevgi": 0.3}, "motif": {"dev": 11, "su": 7, "kalbur": 6, "tuturuk": 4, "baklava": 3, "börek": 3, "ırmak": 3, "ateş": 2}},
  3: {"ad": "Dürümcekli Kadın", "dk": 3, "okuma": "Uzun okuma", "yas": "8+", "tema": {"Macera": 2.1, "Gerilim": 2.1, "Sihir": 0.0, "Sevgi": 0.5}, "motif": {"böcek": 12, "fare": 9, "tilki": 5, "dere": 4, "deve": 4, "konak": 4, "su": 4, "horoz": 3, "kalbur": 1, "kervan": 1}},
  4: {"ad": "Cihan Şah", "dk": 3, "okuma": "Uzun okuma", "yas": "10+", "tema": {"Macera": 2.1, "Gerilim": 4.0, "Sihir": 4.6, "Sevgi": 1.8}, "motif": {"padişah": 6, "taş": 4, "ejderha": 3, "elma": 3, "han": 3, "karyola": 3, "nakkaş": 3, "rüya": 3, "saray": 3, "kuş": 2, "vezir": 2, "zindan": 2, "ülke": 2, "av": 1, "büyü": 1, "delikanlı": 1, "düğün": 1, "su": 1}},
  5: {"ad": "Kaplumbağa Kabuğu", "dk": 2, "okuma": "Kısa okuma", "yas": "8+", "tema": {"Macera": 1.6, "Gerilim": 3.2, "Sihir": 4.8, "Sevgi": 1.3}, "motif": {"padişah": 8, "taş": 6, "çeşme": 6, "dev": 3, "kutu": 3, "mezarlık": 3, "altın": 2, "kocakarı": 2, "konak": 2, "kurbağa": 2, "vezir": 2, "yüzük": 2, "üzüm": 2, "ateş": 1, "ağaç": 1, "deve": 1, "elma": 1, "kaplumbağa": 1, "ülke": 1}},
  6: {"ad": "Tütüncü Kızı", "dk": 3, "okuma": "Uzun okuma", "yas": "6+", "tema": {"Macera": 3.7, "Gerilim": 0.0, "Sihir": 0.0, "Sevgi": 3.2}, "motif": {"tütün": 18, "padişah": 14, "av": 7, "ülke": 3, "düğün": 2, "saray": 2}},
  7: {"ad": "Tasa Kuşu", "dk": 2, "okuma": "Kısa okuma", "yas": "8+", "tema": {"Macera": 1.7, "Gerilim": 1.3, "Sihir": 5.0, "Sevgi": 3.4}, "motif": {"sultan": 16, "kuş": 11, "tasa": 7, "şehzade": 3, "ağaç": 2, "delikanlı": 2, "düğün": 2, "saray": 2, "av": 1, "beddua": 1, "büyü": 1, "dağ": 1, "köy": 1, "orman": 1, "padişah": 1, "çoban": 1, "ülke": 1}},
  8: {"ad": "Sihirli Çeşme", "dk": 2, "okuma": "Kısa okuma", "yas": "6+", "tema": {"Macera": 5.6, "Gerilim": 0.4, "Sihir": 5.6, "Sevgi": 1.4}, "motif": {"delikanlı": 15, "büyü": 9, "köy": 7, "su": 6, "orman": 5, "sarmaşık": 4, "çeşme": 4, "rüya": 2, "ülke": 2, "ağaç": 1, "dağ": 1, "düğün": 1, "mağara": 1, "padişah": 1}}
};

const masalBul = id => masallar.find(m => m.id === Number(id));
const TEMA_ADLARI = ["Macera", "Gerilim", "Sihir", "Sevgi"];
const azHareket = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const gsapVar = typeof gsap !== "undefined" && !azHareket;
if (gsapVar && typeof ScrollTrigger !== "undefined") gsap.registerPlugin(ScrollTrigger);

// Bir motifin ya da temanın en yoğun olduğu masal
function enYogunMasal(anahtar) {
  const puan = a => a.tema[anahtar] ?? (a.motif[anahtar] || 0);
  return Number(Object.keys(MASAL_ANALIZI).reduce((x, y) => puan(MASAL_ANALIZI[y]) > puan(MASAL_ANALIZI[x]) ? y : x));
}

/* ==========================================================================
   2. GÜNEŞ, AY VE SAAT
   Ay evresi, bilinen bir yeni aydan bu yana geçen süreyle hesaplanır.
   ========================================================================== */
const AY_DONGUSU = 29.530588853;
const YENI_AY = Date.UTC(2000, 0, 6, 18, 14);

function ayEvresi(tarih = new Date()) {
  const gun = (((tarih - YENI_AY) / 864e5) % AY_DONGUSU + AY_DONGUSU) % AY_DONGUSU;
  const adlar = ["Yeni ay", "Hilal", "İlk dördün", "Şişkin ay", "Dolunay", "Şişkin ay", "Son dördün", "Hilal"];
  return { oran: gun / AY_DONGUSU, ad: adlar[Math.round(gun / AY_DONGUSU * 8) % 8] };
}

// Ayın o günkü aydınlık kısmı
function ayYolu(oran, r) {
  const buyuyen = oran < 0.5;
  const k = Math.cos(2 * Math.PI * oran);            // 1: yeni ay, -1: dolunay
  return `M0 ${-r}A${r} ${r} 0 0 ${buyuyen ? 1 : 0} 0 ${r}A${Math.abs(k) * r} ${r} 0 0 ${(k > 0) === buyuyen ? 0 : 1} 0 ${-r}Z`;
}
const ayCiz = (oran, r, ek = "") => `<svg viewBox="${-r - 4} ${-r - 4} ${2 * r + 8} ${2 * r + 8}" aria-hidden="true">
  <circle r="${r}" fill="#3a2f8f"/><path d="${ayYolu(oran, r)}" fill="#ffe89a"/>${ek}</svg>`;

// Güneşin doğuş ve batış anı (gökbilim formülü). Hava servisi yanıt vermezse yedek olarak kullanılır.
function gunesHesapla(enlem, boylam, tarih = new Date()) {
  const rad = Math.PI / 180;
  const n = Math.round(tarih / 864e5 + 2440587.5 - 2451545 + boylam / 360);
  const oglen = n - boylam / 360;
  const M = (357.5291 + 0.98560028 * oglen) % 360;
  const C = 1.9148 * Math.sin(M * rad) + 0.02 * Math.sin(2 * M * rad) + 0.0003 * Math.sin(3 * M * rad);
  const L = (M + C + 282.9372) % 360;
  const gecis = 2451545 + oglen + 0.0053 * Math.sin(M * rad) - 0.0069 * Math.sin(2 * L * rad);
  const egim = Math.asin(Math.sin(L * rad) * Math.sin(23.44 * rad));
  const aci = Math.acos((Math.sin(-0.833 * rad) - Math.sin(enlem * rad) * Math.sin(egim)) / (Math.cos(enlem * rad) * Math.cos(egim))) / rad;
  const an = j => new Date((j - 2440587.5) * 864e5);
  return { dogus: an(gecis - aci / 360), batis: an(gecis + aci / 360) };
}

let rozetBilgisi = { enlem: 41.01, boylam: 28.95, dilim: "Europe/Istanbul", gunBatimi: null };
const saatYaz = (tarih, dilim) => tarih.toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit", timeZone: dilim });

function ayRozetiYaz() {
  const ay = ayEvresi(), { gunBatimi } = rozetBilgisi;
  document.getElementById("ayRozeti").innerHTML =
    `${ayCiz(ay.oran, 10)}<span>${ay.ad}${gunBatimi ? ` · Gün batımı ${gunBatimi}` : ""}</span>`;
}

/* ==========================================================================
   3. GÖKYÜZÜ: YILDIZ, YAĞMUR, KAR
   Havanın ne olduğunu Open-Meteo söyler, damlaları bu tuval çizer.
   ========================================================================== */
const gokyuzu = (() => {
  const tuval = document.getElementById("yildizlar");
  const c = tuval.getContext("2d");
  let yildizlar = [], kayanlar = [], taneler = [], yagisTuru = null, ruzgar = 0, aciklik = 1, G = 0, Y = 0, sonrakiKayan = 2500;

  function kur() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    G = innerWidth; Y = innerHeight;
    tuval.width = G * dpr; tuval.height = Y * dpr;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    const adet = Math.round(Math.min(260, G * Y / 5200) * aciklik);
    yildizlar = Array.from({ length: adet }, () => ({
      x: Math.random() * G, y: Math.random() * Y, r: 0.5 + Math.random() * 1.4,
      hiz: 0.6 + Math.random() * 1.8, faz: Math.random() * 6.28,
      renk: ["255,255,255", "131,231,255", "208,255,164", "232,160,255"][Math.random() * 4 | 0]
    }));
    const kar = yagisTuru === "karli";
    taneler = !yagisTuru || azHareket ? [] : Array.from({ length: Math.min(kar ? 130 : 190, G / (kar ? 9 : 6)) | 0 }, () => ({
      x: Math.random() * G, y: Math.random() * Y, der: 0.4 + Math.random() * 0.6, faz: Math.random() * 6.28
    }));
    if (azHareket) ciz(0);
  }

  // Rüzgâr hızı arttıkça damlalar eğilir, kar savrulur
  function yagisCiz(t) {
    if (yagisTuru === "karli") {
      c.fillStyle = "rgba(255,255,255,0.85)";
      for (const k of taneler) {
        k.y += 0.9 * k.der + 0.3; k.x += ruzgar * 0.05 * k.der + Math.sin(t / 900 + k.faz) * 0.5;
        c.beginPath(); c.arc(k.x, k.y, 1 + k.der * 2.6, 0, 6.29); c.fill();
      }
    } else {
      const egim = Math.min(0.6, ruzgar / 60);
      c.lineWidth = 1.6; c.strokeStyle = "rgba(131,231,255,0.5)"; c.beginPath();
      for (const d of taneler) {
        const hiz = 9 + d.der * 8, boy = 12 + d.der * 12;
        d.y += hiz; d.x += hiz * egim;
        c.moveTo(d.x, d.y); c.lineTo(d.x - boy * egim, d.y - boy);
      }
      c.stroke();
    }
    for (const d of taneler) {
      if (d.y > Y + 20) { d.y = -20; d.x = Math.random() * G; }
      if (d.x > G + 20) d.x -= G + 40;
    }
  }

  function ciz(t) {
    c.clearRect(0, 0, G, Y);
    for (const y of yildizlar) {
      const p = 0.35 + 0.65 * Math.abs(Math.sin(t / 1000 * y.hiz * 0.6 + y.faz));
      c.fillStyle = `rgba(${y.renk},${p})`;
      c.beginPath(); c.arc(y.x, y.y, y.r, 0, 6.29); c.fill();
    }
    for (const k of kayanlar) {
      k.x += 7; k.y += 3.4; k.omur -= 0.014;
      const iz = c.createLinearGradient(k.x, k.y, k.x - 110, k.y - 53);
      iz.addColorStop(0, `rgba(255,255,255,${Math.max(0, k.omur)})`); iz.addColorStop(1, "rgba(131,231,255,0)");
      c.strokeStyle = iz; c.lineWidth = 2;
      c.beginPath(); c.moveTo(k.x, k.y); c.lineTo(k.x - 110, k.y - 53); c.stroke();
    }
    kayanlar = kayanlar.filter(k => k.omur > 0);
    if (taneler.length) yagisCiz(t);
  }

  function dongu(t) {
    if (t > sonrakiKayan) {
      if (Math.random() < aciklik) kayanlar.push({ x: Math.random() * G * 0.7, y: Math.random() * Y * 0.4, omur: 1 });
      sonrakiKayan = t + 2500 + Math.random() * 5000;
    }
    ciz(t);
    requestAnimationFrame(dongu);
  }

  let bekle;
  addEventListener("resize", () => { clearTimeout(bekle); bekle = setTimeout(kur, 150); });
  kur();
  if (!azHareket) requestAnimationFrame(dongu);

  // Bulut arttıkça yıldız azalır, yağışta daha da seyrekleşir
  return {
    ayarla({ bulut, yagis, hiz, gunduz }) {
      aciklik = Math.max(0.12, (1 - bulut / 100 * 0.75) * (yagis ? 0.5 : 1) * (gunduz ? 0.4 : 1));
      yagisTuru = yagis; ruzgar = hiz; kur();
    },
    durum: () => ({ yildiz: yildizlar.length, tane: taneler.length })
  };
})();

/* ==========================================================================
   4. KONUM VE HAVA
   ========================================================================== */
const ISTANBUL = { enlem: 41.01, boylam: 28.95, sehir: "İstanbul", dilim: "Europe/Istanbul" };

async function jsonGetir(adres) {
  const iptal = new AbortController();
  const sure = setTimeout(() => iptal.abort(), 9000);
  try {
    const y = await fetch(adres, { signal: iptal.signal });
    if (!y.ok) throw new Error(`${y.status} ${adres}`);
    return await y.json();
  } finally { clearTimeout(sure); }
}

// BigDataCloud yalnızca cihazdan gelen gerçek konumla çağrılır (kullanım koşulu).
// Bu yüzden izin yokken İstanbul'un adı buradan sorulmaz.
async function sehirBul(enlem, boylam) {
  const s = await jsonGetir(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${enlem}&longitude=${boylam}&localityLanguage=tr`);
  return (s.city || s.principalSubdivision || s.locality || "Bulunduğun yer").replace(/ (ili|İli)$/, "");
}

async function havaGetir(enlem, boylam) {
  const v = await jsonGetir("https://api.open-meteo.com/v1/forecast?" + new URLSearchParams({
    latitude: enlem, longitude: boylam,
    current: "temperature_2m,weather_code,is_day,cloud_cover,wind_speed_10m",
    daily: "sunset", forecast_days: "1", timezone: "auto"
  }));
  return {
    derece: Math.round(v.current.temperature_2m), kod: v.current.weather_code, gece: v.current.is_day === 0,
    bulut: v.current.cloud_cover, ruzgar: v.current.wind_speed_10m, gunBatimi: v.daily.sunset[0].slice(11, 16), dilim: v.timezone
  };
}

const konumIste = () => new Promise((tamam, olmadi) => {
  if (!navigator.geolocation) return olmadi(new Error("Konum desteklenmiyor"));
  navigator.geolocation.getCurrentPosition(p => tamam(p.coords), olmadi, { timeout: 60000, maximumAge: 6e5 });
});

let havaSirasi = 0, sonYer = ISTANBUL, sonHava = 0;
let gunHavasi = { tur: "gece" };

async function havayiGoster(yer) {
  const sira = ++havaSirasi;
  sonYer = yer; sonHava = Date.now();
  let hava = null;
  try { hava = await havaGetir(yer.enlem, yer.boylam); }
  catch (h) { console.warn("Hava bilgisi alınamadı:", h); }
  if (sira === havaSirasi) atmosferiKur(yer, hava);
}

// Sayfa açık kaldıkça hava 15 dakikada bir tazelenir; sekmeye geri dönünce de bakılır
const tazele = () => { if (!document.hidden && Date.now() - sonHava > 9e5) havayiGoster(sonYer); };
setInterval(tazele, 60000);
document.addEventListener("visibilitychange", tazele);


/* ==========================================================================
   5. MASAL MANZARASI
   ========================================================================== */
// Dünya Meteoroloji Örgütü hava kodları
function havaTuru({ kod, gece, derece, bulut }) {
  if ([71, 73, 75, 77, 85, 86].includes(kod)) return "karli";
  if (kod >= 51) return "yagisli";
  if (gece) return "gece";
  if (kod >= 3 || bulut > 70 || derece < 12) return "serin";
  return "gunesli";
}

// Her havanın masalını analiz seçer: karda ateşi, yağmurda suyu, gece rüyayı en çok anan masal
const HAVALAR = {
  gunesli: { ad: "güneşli", ara: "Macera", soz: "Güneşli günler yola çıkmak ister. Bu, arşivin en maceracı masalı." },
  yagisli: { ad: "yağışlı", ara: "su", soz: "Dışarıda damlalar varken, içinde en çok su geçen masalı dinle." },
  karli: { ad: "karlı", ara: "ateş", soz: "Dışarısı kar, içerisi sıcak olsun. Ocağı en çok yanan masal bu." },
  serin: { ad: "serin", ara: "Sevgi", soz: "Serin havada iç ısıtan, sevgisi en bol masal." },
  gece: { ad: "gece", ara: "rüya", soz: "Gece rüya saatidir. Bu masalda en çok rüya geçer." }
};

const YUZ = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="#120042" stroke-width="3" stroke-linecap="round">
  <circle cx="-9" cy="-3" r="2.6" fill="#120042" stroke="none"/><circle cx="9" cy="-3" r="2.6" fill="#120042" stroke="none"/>
  <path d="M-6 5Q0 11 6 5"/><g fill="#ff9ecb" stroke="none"><circle cx="-16" cy="4" r="3.4"/><circle cx="16" cy="4" r="3.4"/></g></g>`;
const BULUT = `<path d="M34 84a19 19 0 0 1 3-37.700a27 27 0 0 1 51-5a21 21 0 0 1 2 42.700z" fill="#ffffff" stroke="#83E7FF" stroke-width="3"/>`;
const damla = (x, i) => `<path class="damla" data-i="${i}" d="M${x} 90c5 7 7 10 7 13a7 7 0 0 1-14 0c0-3 2-6 7-13z" fill="#006EE9"/>`;
const tane = (x, i) => `<g class="damla" data-i="${i}" stroke="#4b7bd8" stroke-width="2.6" stroke-linecap="round"><path d="M${x - 6} 100h12M${x - 3} 95l6 10M${x + 3} 95l-6 10"/></g>`;

const GUNES = `<svg viewBox="0 0 120 120" aria-hidden="true"><g class="isinlar" stroke="#ffb52e" stroke-width="6" stroke-linecap="round">${
  Array.from({ length: 10 }, (_, i) => `<path d="M60 12v11" transform="rotate(${i * 36} 60 60)"/>`).join("")
}</g><circle cx="60" cy="60" r="29" fill="#ffd65c" stroke="#ffb52e" stroke-width="3"/>${YUZ(60, 60)}</svg>`;

// Gece o günkü evresiyle ay görünür; yarıdan fazlası aydınlıksa gülümser
function ayGovdesi() {
  const { oran } = ayEvresi(), aydinlik = (1 - Math.cos(2 * Math.PI * oran)) / 2;
  return ayCiz(oran, 40, aydinlik > 0.5 ? YUZ(oran < 0.5 ? 9 : -9, 2, 0.95) : "");
}

function bulutlariKur(tur, bulut) {
  const yagis = tur === "yagisli" ? [42, 63, 84].map(damla) : tur === "karli" ? [42, 63, 84].map(tane) : [];
  const adet = yagis.length || bulut > 65 ? 3 : bulut > 25 ? 1 : 0;
  document.getElementById("bulutlar").innerHTML = Array.from({ length: adet }, (_, i) =>
    `<svg class="bulut bulut-${i}" viewBox="10 0 106 116" aria-hidden="true">${BULUT}${YUZ(63, 64)}${i === 0 ? yagis.join("") : ""}</svg>`).join("");
}

// Gökyüzü saati: gündüz güneş, gece ay, doğuştan batışa kadar yay üzerinde ilerler
function saatiYerlestir() {
  const simdi = new Date(), { enlem, boylam } = rozetBilgisi;
  const gun = n => gunesHesapla(enlem, boylam, new Date(simdi.getTime() + n * 864e5));
  const bugunku = gun(0);
  const gunduz = simdi >= bugunku.dogus && simdi < bugunku.batis;
  const [bas, son] = gunduz ? [bugunku.dogus, bugunku.batis]
    : simdi < bugunku.dogus ? [gun(-1).batis, bugunku.dogus] : [bugunku.batis, gun(1).dogus];
  const ilerleme = Math.min(1, Math.max(0, (simdi - bas) / (son - bas)));
  const cisim = document.getElementById("gokCismi");
  cisim.style.setProperty("--x", ilerleme);
  cisim.style.setProperty("--y", Math.pow(Math.sin(Math.PI * ilerleme), 0.6));
  document.getElementById("gokSaat").textContent = saatYaz(simdi, rozetBilgisi.dilim);

  // Gün doğumu ve batımına 40 dakikadan az kala gökyüzü kızarır
  const dk = Math.min(Math.abs(simdi - bugunku.dogus), Math.abs(simdi - bugunku.batis)) / 60000;
  document.body.toggleAttribute("data-alaca", dk < 40);
  if (cisim.dataset.tur !== (gunduz ? "gunes" : "ay")) {
    cisim.dataset.tur = gunduz ? "gunes" : "ay";
    document.getElementById("gokGovde").innerHTML = gunduz ? GUNES : ayGovdesi();
    document.body.dataset.vakit = gunduz ? "gunduz" : "gece";
    canlandir();
  }
  return gunduz;
}
setInterval(() => { saatiYerlestir(); ayRozetiYaz(); }, 5000);

function atmosferiKur(yer, hava) {
  const enlem = Number(yer.enlem), boylam = Number(yer.boylam);
  const dilim = hava?.dilim || yer.dilim || Intl.DateTimeFormat().resolvedOptions().timeZone;
  rozetBilgisi = { enlem, boylam, dilim, gunBatimi: hava?.gunBatimi || saatYaz(gunesHesapla(enlem, boylam).batis, dilim) };
  const gunduz = saatiYerlestir();
  const tur = hava ? havaTuru({ ...hava, gece: !gunduz }) : gunduz ? "serin" : "gece";
  const yagis = tur === "yagisli" || tur === "karli" ? tur : null;
  gunHavasi = { tur };
  document.body.dataset.hava = tur;
  ayRozetiYaz();
  bulutlariKur(tur, hava ? hava.bulut : 30);
  gokyuzu.ayarla({ bulut: hava ? hava.bulut : 20, yagis, hiz: hava?.ruzgar || 0, gunduz });

  const bilgi = HAVALAR[tur], id = enYogunMasal(bilgi.ara), masal = masalBul(id);
  document.getElementById("fenerSehir").textContent = yer.sehir;
  document.getElementById("fenerDerece").textContent = hava ? `${hava.derece}°` : "";
  document.getElementById("fenerHava").textContent = hava ? (tur === "gece" ? (hava.bulut > 60 ? "bulutlu" : "açık") : bilgi.ad) : "";
  document.getElementById("havaResim").src = masal.gorsel;
  document.getElementById("havaMasal").textContent = masal.baslik;
  document.getElementById("havaSoz").textContent = hava || tur === "gece" ? bilgi.soz : "Sevgisi en bol masalla başla.";
  document.getElementById("havaOku").onclick = () => openReader(masal);
  document.getElementById("havaKart").classList.add("hazir");
  canlandir();
}

// Güneşin ışınları döner, ay ve fener sallanır, bulutlar süzülüp damla ya da kar bırakır
function canlandir() {
  if (!gsapVar) return;
  gsap.killTweensOf("#gokGovde svg, #gokGovde .isinlar, #bulutlar .bulut, #bulutlar .damla");
  const oynat = (sec, ayar) => document.querySelector(sec) && gsap.to(sec, { repeat: -1, yoyo: true, ease: "sine.inOut", ...ayar });
  oynat("#gokGovde .isinlar", { rotation: 360, svgOrigin: "60 60", duration: 24, ease: "none", yoyo: false });
  if (document.getElementById("gokCismi").dataset.tur === "ay") oynat("#gokGovde svg", { rotation: 8, duration: 2.8 });
  oynat("#bulutlar .bulut", { x: 34, duration: 7, stagger: 1.2 });
  document.querySelectorAll("#bulutlar .damla").forEach((d, i) =>
    gsap.fromTo(d, { y: -8, opacity: 0 }, { y: 14, opacity: 1, duration: document.body.dataset.hava === "karli" ? 2.4 : 1.1, delay: i * 0.35, repeat: -1, ease: "power1.in" }));
}

/* ==========================================================================
   6. KART ROZETLERİ, EZGİ VE "MASALI BANA OKU"
   ========================================================================== */
const rozetler = id => {
  const a = MASAL_ANALIZI[id];
  return `<span class="rozet">${a.okuma} · ${a.dk} dk</span><span class="rozet">${a.yas} yaş</span>`;
};

function kartlariSusle() {
  storyGrid.querySelectorAll(".story-card:not([data-rozet])").forEach(kart => {
    const m = masallar.find(x => x.baslik === kart.querySelector("h3").textContent);
    kart.dataset.rozet = m.id;
    kart.querySelector(".card-excerpt").insertAdjacentHTML("beforebegin", `<div class="rozetler">${rozetler(m.id)}</div>`);
  });
}
kartlariSusle();
new MutationObserver(kartlariSusle).observe(storyGrid, { childList: true }); // Arama ve filtre sonrası

// Ezgi hazır ses dosyası değildir: masalın baskın teması makamı, gerilimi hızı belirler
const DIZILER = {
  Macera: [0, 2, 4, 7, 9, 12, 14], Gerilim: [0, 1, 4, 5, 7, 8, 12],   // Hicaz benzeri dizi
  Sihir: [0, 2, 4, 6, 7, 11, 12], Sevgi: [0, 2, 3, 5, 7, 8, 12]
};
let ses = null, sesDuzeyi = null, ezgiSaati = null;
const ezgiDugme = document.getElementById("ezgiDugme");

function ezgiDurdur() {
  clearTimeout(ezgiSaati);
  if (ses) { ses.close(); ses = sesDuzeyi = null; }
  ezgiDugme.textContent = "♪ Masalın ezgisini çal";
  ezgiDugme.setAttribute("aria-pressed", "false");
}

function ezgiCal(id) {
  ses = new (window.AudioContext || window.webkitAudioContext)();
  const { tema } = MASAL_ANALIZI[id];
  const dizi = DIZILER[TEMA_ADLARI.reduce((x, y) => tema[y] > tema[x] ? y : x)];
  const vurus = 0.52 - tema.Gerilim * 0.035;
  const kok = 196 * Math.pow(2, (id % 5) / 12);
  let tohum = id * 7919;
  const rastgele = () => (tohum = (tohum * 16807) % 2147483647) / 2147483647;
  const ana = sesDuzeyi = ses.createGain(); ana.gain.value = okunuyor ? 0.12 : 0.5; ana.connect(ses.destination);

  const nota = (frekans, an, sure, guc, dalga) => {
    const o = ses.createOscillator(), g = ses.createGain();
    o.type = dalga; o.frequency.value = frekans;
    g.gain.setValueAtTime(0.0001, an);
    g.gain.exponentialRampToValueAtTime(guc, an + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, an + sure);
    o.connect(g).connect(ana); o.start(an); o.stop(an + sure + 0.05);
  };

  // Her masalın 16 notalık cümlesi sabittir, hep aynı ezgi çalar
  let i = 2;
  const cumle = Array.from({ length: 16 }, (_, n) => {
    i = Math.max(0, Math.min(dizi.length - 1, i + Math.round(rastgele() * 4 - 2)));
    return n === 15 ? dizi[0] : rastgele() < 0.14 ? null : dizi[i];
  });
  let bas = ses.currentTime + 0.1;
  (function tekrar() {
    cumle.forEach((n, s) => {
      const an = bas + s * vurus;
      if (n !== null) nota(kok * 2 * Math.pow(2, n / 12), an, vurus * 2.2, 0.16, "triangle");
      if (s % 4 === 0) nota(kok * (s % 8 ? 0.75 : 0.5), an, vurus * 4, 0.12, "sine");
    });
    bas += 16 * vurus;
    ezgiSaati = setTimeout(tekrar, (16 * vurus - 0.4) * 1000);
  })();
  ezgiDugme.textContent = "■ Ezgiyi durdur";
  ezgiDugme.setAttribute("aria-pressed", "true");
}

/* Sesli okuma: tarayıcının kendi sesi (Web Speech API). Masal cümle cümle okunur,
   okunan cümle parlar. Ezgi açıksa okurken kısılır ve fona geçer. */
const okuDugme = document.getElementById("okuDugme");
const okuNot = document.getElementById("okuNot");
let okunuyor = 0; // 0: kapalı, diğer: o okumanın numarası
let okumaNo = 0;

function cumlelereBol(metin) {
  modalStoryContent.replaceChildren(...metin.split(/(?<=[.!?…]["”’)]?\s)|(?<=\n)/).filter(Boolean).map(c => {
    const e = document.createElement("span");
    e.textContent = c;
    return e;
  }));
}

const turkceSes = () => speechSynthesis.getVoices().find(v => v.lang.toLowerCase().startsWith("tr"));

// Sesler bazı tarayıcılarda geç yüklenir
async function turkceSesBekle() {
  for (let i = 0; i < 10; i++) {
    const v = turkceSes();
    if (v) return v;
    await new Promise(t => setTimeout(t, 150));
  }
  return null;
}

function okumayiDurdur() {
  if (okunuyor) speechSynthesis.cancel();
  okunuyor = 0;
  modalStoryContent.querySelector(".okunan")?.classList.remove("okunan");
  okuDugme.textContent = "Masalı bana oku";
  okuDugme.setAttribute("aria-pressed", "false");
  if (sesDuzeyi) sesDuzeyi.gain.value = 0.5;
}

async function okumayiBaslat() {
  const no = okunuyor = ++okumaNo;
  okuNot.textContent = "";
  okuDugme.textContent = "Okumayı durdur";
  okuDugme.setAttribute("aria-pressed", "true");
  const v = await turkceSesBekle();
  if (okunuyor !== no) return;
  if (!v) {
    okumayiDurdur();
    okuNot.textContent = "Bu cihazda Türkçe okuma sesi yüklü değil.";
    return;
  }
  if (sesDuzeyi) sesDuzeyi.gain.value = 0.12;
  const cumleler = [...modalStoryContent.children].filter(c => /[a-zçğıöşü]/i.test(c.textContent));
  (function siradaki(i) {
    if (okunuyor !== no) return;
    cumleler[i - 1]?.classList.remove("okunan");
    if (i >= cumleler.length) return okumayiDurdur();
    cumleler[i].classList.add("okunan");
    cumleler[i].scrollIntoView({ block: "center", behavior: azHareket ? "auto" : "smooth" });
    const soz = new SpeechSynthesisUtterance(cumleler[i].textContent.trim());
    soz.voice = v; soz.lang = v.lang; soz.rate = 0.92;
    soz.onend = () => siradaki(i + 1);
    soz.onerror = () => { if (okunuyor === no) okumayiDurdur(); };
    speechSynthesis.speak(soz);
  })(0);
}

if ("speechSynthesis" in window) {
  speechSynthesis.getVoices();
  okuDugme.addEventListener("click", () => okunuyor ? okumayiDurdur() : okumayiBaslat());
  addEventListener("pagehide", () => speechSynthesis.cancel());
} else okuDugme.hidden = true;

// script.js'teki openReader korunur, üzerine rozet ve ezgi eklenir
let acikMasal = null;
const asilOpenReader = openReader;
openReader = function (masal) {
  if (readerDialog.open) readerDialog.close();
  ezgiDurdur();
  okumayiDurdur();
  okuNot.textContent = "";
  acikMasal = masal.id;
  asilOpenReader(masal);
  cumlelereBol(masal.metin);
  readerDialog.scrollTop = 0;
  document.getElementById("okurRozet").innerHTML = rozetler(masal.id);
};
ezgiDugme.addEventListener("click", () => ses ? ezgiDurdur() : ezgiCal(acikMasal));
readerDialog.addEventListener("close", () => { ezgiDurdur(); okumayiDurdur(); });

/* ==========================================================================
   7. MASALINI DÜŞLE
   Parçalar masallardaki motiflerden gelir; resmi Pollinations çizer (anahtarsız).
   ========================================================================== */
// motif: [ekrandaki ad, resim için İngilizce karşılığı]
const PARCALAR = {
  kahraman: {
    "dev": ["dev", "a friendly giant"], "eşek": ["eşek", "a little grey donkey"], "kuş": ["kuş", "a magical blue bird"],
    "tilki": ["tilki", "a clever red fox"], "kaplumbağa": ["kaplumbağa", "a wise old turtle"], "fare": ["fare", "a tiny mouse in a vest"],
    "padişah": ["padişah", "a kind Ottoman fairy-tale king with a turban"], "ejderha": ["ejderha", "a small friendly dragon"]
  },
  nesne: {
    "elma": ["elma", "a glowing magic apple"], "yüzük": ["yüzük", "a glowing magic ring"], "çeşme": ["çeşme", "a glowing magic stone fountain"],
    "kutu": ["kutu", "a glowing magic wooden box"], "üzüm": ["üzüm", "glowing magic grapes"], "kalbur": ["kalbur", "a glowing magic round sieve"]
  },
  yer: {
    "orman": ["ormanda", "in an enchanted forest"], "mağara": ["mağarada", "in a crystal cave"], "saray": ["sarayda", "in an Anatolian palace courtyard"],
    "köy": ["köyde", "in an old Anatolian stone village"], "dere": ["dere kenarında", "beside a small stream"], "dağ": ["dağın tepesinde", "on top of a mountain"]
  }
};
const HAVA_RESMI = { gunesli: "bright sunny day", yagisli: "gentle rain", karli: "soft falling snow", serin: "cloudy pastel sky", gece: "starry night" };
const HAVA_SOZU = { gunesli: "Güneşli bir günde", yagisli: "Yağmur çiselerken", karli: "Kar lapa lapa yağarken", serin: "Serin bir günde", gece: "Yıldızlı bir gecede" };
const GUNLUK_HAK = 6, BEKLEME = 45;

const secim = { kahraman: "tilki", nesne: "elma", yer: "orman" };
const duslaCiz = document.getElementById("duslaCiz");
const duslaDurum = document.getElementById("duslaDurum");
const duslaResim = document.getElementById("duslaResim");
const bugun = new Date().toDateString();
let kullanilan = 0, bekleyen = 0, ciziliyor = false;
try { const k = JSON.parse(localStorage.getItem("dusla")); if (k?.gun === bugun) kullanilan = k.adet; } catch { /* depolama kapalı */ }

function cumleKur() {
  const [k, n, y] = ["kahraman", "nesne", "yer"].map(t => PARCALAR[t][secim[t]][0]);
  return `${HAVA_SOZU[gunHavasi.tur]}, ${y} bir ${k} sihirli bir ${n} bulmuş.`;
}

// Seçilen üç motifi en çok kullanan masal
function motifinMasali() {
  const m = Object.values(secim);
  const puan = id => { const x = MASAL_ANALIZI[id].motif; return m.filter(a => x[a]).length * 100 + m.reduce((t, a) => t + (x[a] || 0), 0); };
  return Number(Object.keys(MASAL_ANALIZI).reduce((a, b) => puan(b) > puan(a) ? b : a));
}

function duslaGuncelle() {
  document.querySelectorAll(".parca").forEach(b => b.setAttribute("aria-pressed", String(secim[b.dataset.tur] === b.dataset.ad)));
  document.getElementById("duslaCumle").textContent = cumleKur();
  const kalan = GUNLUK_HAK - kullanilan;
  duslaCiz.disabled = ciziliyor || kalan <= 0 || bekleyen > 0;
  duslaCiz.textContent = ciziliyor ? "Çiziliyor…" : kalan <= 0 ? "Bugünlük bitti" : bekleyen > 0 ? `Boyalar kuruyor (${bekleyen})` : "Resmini çiz";
  document.getElementById("duslaHak").textContent = kalan > 0 ? `Bugün ${kalan} resim hakkın var.` : "Yarın 6 yeni resim hakkın olacak.";
}

function beklemeBaslat() {
  bekleyen = BEKLEME;
  const s = setInterval(() => { if (--bekleyen <= 0) clearInterval(s); duslaGuncelle(); }, 1000);
}

function resimCiz() {
  const p = t => PARCALAR[t][secim[t]][1];
  const istem = `Simple flat children's illustration with cute rounded shapes, ${p("kahraman")} finds ${p("nesne")} ${p("yer")}, ${HAVA_RESMI[gunHavasi.tur]}, soft pastel lavender, navy and mint colors, no text`;
  const cumle = cumleKur(), masal = masalBul(motifinMasali());
  const adres = `https://image.pollinations.ai/prompt/${encodeURIComponent(istem)}?width=768&height=512&seed=${Math.random() * 1e6 | 0}`;

  ciziliyor = true;
  duslaResim.classList.add("ciziliyor");
  duslaDurum.textContent = "Ressam peri fırçasını hazırlıyor. Bu bir dakikaya kadar sürebilir.";
  duslaGuncelle();

  const img = new Image();
  const bitir = oldu => {
    if (!ciziliyor) return;
    clearTimeout(sure); img.onload = img.onerror = null;
    ciziliyor = false;
    duslaResim.classList.remove("ciziliyor");
    if (oldu) {
      kullanilan++;
      try { localStorage.setItem("dusla", JSON.stringify({ gun: bugun, adet: kullanilan })); } catch { /* depolama kapalı */ }
      img.alt = cumle;
      duslaResim.replaceChildren(img);
      if (gsapVar) gsap.from(img, { opacity: 0, scale: 0.94, duration: 0.9, ease: "power2.out" });
      duslaDurum.replaceChildren("Bu motiflere en yakın masal: ");
      const b = document.createElement("button");
      b.type = "button"; b.className = "yazi-dugme"; b.textContent = masal.baslik;
      b.onclick = () => openReader(masal);
      duslaDurum.append(b);
    } else {
      duslaDurum.textContent = "Ressam peri şu an yetişemedi. Hakkın eksilmedi, birazdan yeniden dene.";
    }
    beklemeBaslat();
    duslaGuncelle();
  };
  const sure = setTimeout(() => bitir(false), 90000);
  img.onload = () => bitir(true);
  img.onerror = () => bitir(false);
  img.src = adres;
}

for (const [tur, liste] of Object.entries(PARCALAR)) {
  const kap = document.querySelector(`[data-parca="${tur}"]`);
  for (const [ad, [yazi]] of Object.entries(liste)) {
    const b = document.createElement("button");
    b.type = "button"; b.className = "filter-btn parca";
    b.dataset.tur = tur; b.dataset.ad = ad;
    b.textContent = tur === "nesne" ? `sihirli ${yazi}` : yazi;
    b.onclick = () => { secim[tur] = ad; duslaGuncelle(); };
    kap.append(b);
  }
}
document.getElementById("duslaKaristir").onclick = () => {
  for (const [tur, liste] of Object.entries(PARCALAR)) {
    const a = Object.keys(liste).filter(x => x !== secim[tur]);
    secim[tur] = a[Math.random() * a.length | 0];
  }
  duslaGuncelle();
};
duslaCiz.onclick = resimCiz;
duslaGuncelle();
// Hava değişince cümle de değişir
new MutationObserver(duslaGuncelle).observe(document.body, { attributes: true, attributeFilter: ["data-hava"] });

/* ==========================================================================
   8. BUGÜN CANIN NE İSTİYOR?
   Colab'daki tema puanları yıldıza çevrilir ve masallar seçilen duyguya göre sıralanır.
   ========================================================================== */
const duyguListe = document.getElementById("duyguListe");
let duygu = "Sihir", yasSiniri = 99;
const EN_COK = Object.fromEntries(TEMA_ADLARI.map(t => [t, Math.max(...Object.values(MASAL_ANALIZI).map(a => a.tema[t]))]));

function duyguSirala() {
  document.querySelectorAll("[data-duygu]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.duygu === duygu)));
  document.querySelectorAll("[data-yas]").forEach(b => b.setAttribute("aria-pressed", String(Number(b.dataset.yas) === yasSiniri)));

  const sirali = Object.entries(MASAL_ANALIZI)
    .filter(([, a]) => parseInt(a.yas) <= yasSiniri)
    .sort(([, x], [, y]) => y.tema[duygu] - x.tema[duygu]);

  duyguListe.replaceChildren(...sirali.map(([id, a]) => {
    const masal = masalBul(id), puan = a.tema[duygu];
    const yildiz = puan === 0 ? 0 : Math.max(1, Math.round(5 * puan / EN_COK[duygu]));
    const li = document.createElement("li");
    li.innerHTML = `<button type="button" class="duygu-masal${yildiz ? "" : " sonuk"}">
      <img src="${masal.gorsel}" alt="" loading="lazy">
      <span><strong>${masal.baslik}</strong><small>${a.yas} yaş · ${a.dk} dk</small></span>
      <span class="parilti" role="img" aria-label="${duygu}: 5 üzerinden ${yildiz}">${"<i></i>".repeat(yildiz)}${"<i class='sonuk'></i>".repeat(5 - yildiz)}</span>
    </button>`;
    li.firstChild.onclick = () => openReader(masal);
    return li;
  }));
  if (gsapVar) gsap.from(duyguListe.children, { opacity: 0, y: 18, duration: 0.45, stagger: 0.05, ease: "power2.out" });
}
document.querySelectorAll("[data-duygu]").forEach(b => { b.onclick = () => { duygu = b.dataset.duygu; duyguSirala(); }; });
document.querySelectorAll("[data-yas]").forEach(b => { b.onclick = () => { yasSiniri = Number(b.dataset.yas); duyguSirala(); }; });
duyguSirala();

/* ==========================================================================
   9. AÇILIŞ ANİMASYONLARI (GSAP + ScrollTrigger)
   ========================================================================== */
if (gsapVar) {
  gsap.timeline({ defaults: { duration: 0.9, ease: "power3.out" } })
    .from("#fener", { y: -230, duration: 1.4, ease: "bounce.out" })
    .from("#gokCismi", { opacity: 0, duration: 1.2 }, "<")
    .from("#manzara .tepe", { yPercent: 40, stagger: 0.12 }, "<")
    .from("#ayRozeti", { y: -18, opacity: 0 }, "<0.2")
    .from("header h1", { y: 34, opacity: 0 }, "-=0.6")
    .from("header > p", { y: 20, opacity: 0 }, "-=0.65")
    .from("#havaKart", { y: 40, opacity: 0, scale: 0.96 }, "-=0.6");

  gsap.fromTo("#fenerSalla", { rotation: -4 }, { rotation: 4, transformOrigin: "50% 0%", duration: 2.6, repeat: -1, yoyo: true, ease: "sine.inOut" });

  if (typeof ScrollTrigger !== "undefined") {
    const kartlar = gsap.utils.toArray(".story-card");
    gsap.set(kartlar, { opacity: 0, y: 46, transition: "none" });
    ScrollTrigger.batch(kartlar, {
      start: "top 92%", once: true,
      // clearProps: kartın üzerine gelince yükselme efekti (CSS) bozulmasın
      onEnter: k => gsap.to(k, { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power3.out", clearProps: "transform,opacity,transition" })
    });
    gsap.utils.toArray(".acilir").forEach(b =>
      gsap.from(b, { opacity: 0, y: 50, duration: 1, ease: "power3.out", scrollTrigger: { trigger: b, start: "top 85%", once: true } }));
    addEventListener("load", () => ScrollTrigger.refresh());
  }
}

/* Her şey hazır: konumu ve havayı sor */
(async function basla() {
  saatiYerlestir();
  ayRozetiYaz();
  havayiGoster(ISTANBUL);                       // İzin beklenirken sayfa boş kalmaz
  try {
    const k = await konumIste();
    const enlem = k.latitude.toFixed(3), boylam = k.longitude.toFixed(3);
    const sehir = await sehirBul(enlem, boylam).catch(() => "Bulunduğun yer");
    havayiGoster({ enlem, boylam, sehir });
  } catch { /* İzin verilmedi: İstanbul kalır */ }
})();
