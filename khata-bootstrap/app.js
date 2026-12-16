const WA = "996880770399";

const HOTELS = [
  { id: "samara", name: "Samara",       img: "images/samara.jpg", price: { std: 45, comf: 65, suite: 95 } },
  { id: "kausar", name: "Kausar Hotel", img: "images/kausar.jpg", price: { std: 40, comf: 55, suite: 80 } },
  { id: "piter",  name: "Piter Parker", img: "images/piter.jpg",  price: { std: 50, comf: 70, suite: 100 } },
  { id: "baiel",  name: "Baiel",        img: "images/baiel.jpg",  price: { std: 55, comf: 75, suite: 110 } },
  { id: "art",    name: "Hotel Art",    img: "images/art.jpg",    price: { std: 60, comf: 85, suite: 130 } }
];

const T = {
  ru: {
    prices:"Цены", offers:"Акции", top:"Не пропустите", eyebrow:"ВАШЕ ВРЕМЯ. ВАШ ОТДЫХ.", h1a:"Большой комфорт", h1b:"в каждом отеле",
    priceNote:"Цены указаны за одну ночь в долларах США и могут меняться.",
    offer1t:"Длинное проживание", offer1:"Остановитесь от 3 ночей и спросите у нас о скидке.",
    offer2t:"Поздний выезд", offer2:"По возможности продлим выезд. Уточните при бронировании.",
    offer3t:"Групповые заявки", offer3:"Едете большой компанией? Напишите нам, подберём варианты.",
    home:"Главная", hotels:"Отели", about:"О нас", contacts:"Контакты",
    heroTitle:"Найдите свой отель", heroText:"Выберите отель, комнату и даты. Заявка придёт нам в WhatsApp.",
    choose:"Выбрать отель", featured:"Популярные отели", viewAll:"Все отели",
    from:"от", night:"/ночь", book:"Забронировать", room:"Комната", view:"Вид из окна",
    checkin:"Заезд", checkout:"Выезд", name:"Ваше имя", phone:"Телефон", msg:"Сообщение", gender:"Пол",
    male:"Мужской", female:"Женский", nights:"Ночей", total:"Итого", send:"Отправить в WhatsApp", sendMsg:"Написать в WhatsApp",
    std:"Стандарт", comf:"Комфорт", suite:"Люкс", city:"На город", yard:"Во двор",
    errFill:"Укажите имя", errDates:"Выезд должен быть позже заезда", contactsText:"Напишите или позвоните нам.",
    why1t:"Проверенные отели", why1:"Мы показываем только отели, которые знаем сами.",
    why2t:"Понятная цена", why2:"Сумма за все ночи считается сразу, без скрытых платежей.",
    why3t:"Быстрый ответ", why3:"Заявка приходит прямо в WhatsApp, и мы отвечаем в течение дня.",
    aboutTitle:"О нас", aboutText:"Хата Алихана помогает путешественникам быстро выбрать отель, комнату и даты. Мы собираем заявку и подтверждаем её лично.",
    faqTitle:"Частые вопросы",
    faq1q:"Как забронировать?", faq1a:"Выберите отель, комнату, вид и даты. Нажмите «Отправить в WhatsApp», и мы подтвердим бронь в чате.",
    faq2q:"Нужно ли платить на сайте?", faq2a:"Нет. Сайт только собирает заявку. Условия оплаты мы согласуем с вами в WhatsApp."
  },
  en: {
    prices:"Prices", offers:"Offers", top:"Don’t miss", eyebrow:"YOUR TIME. YOUR STAY.", h1a:"Big comfort", h1b:"in every hotel",
    priceNote:"Prices are per night in US dollars and may change.",
    offer1t:"Long stay", offer1:"Stay 3 nights or more and ask us about a discount.",
    offer2t:"Late check-out", offer2:"We extend check-out when possible. Ask when booking.",
    offer3t:"Group requests", offer3:"Travelling with a big group? Write to us and we will find options.",
    home:"Home", hotels:"Hotels", about:"About", contacts:"Contacts",
    heroTitle:"Find your hotel", heroText:"Choose a hotel, room and dates. Your request reaches us on WhatsApp.",
    choose:"Choose a hotel", featured:"Popular hotels", viewAll:"All hotels",
    from:"from", night:"/night", book:"Book now", room:"Room", view:"Window view",
    checkin:"Check-in", checkout:"Check-out", name:"Your name", phone:"Phone", msg:"Message", gender:"Gender",
    male:"Male", female:"Female", nights:"Nights", total:"Total", send:"Send via WhatsApp", sendMsg:"Write on WhatsApp",
    std:"Standard", comf:"Comfort", suite:"Suite", city:"City view", yard:"Courtyard",
    errFill:"Enter your name", errDates:"Check-out must be after check-in", contactsText:"Write or call us.",
    why1t:"Verified hotels", why1:"We list only hotels we know ourselves.",
    why2t:"Clear prices", why2:"The total for all nights is calculated instantly, with no hidden fees.",
    why3t:"Fast reply", why3:"Your request arrives on WhatsApp and we answer within a day.",
    aboutTitle:"About us", aboutText:"Khata Alikhana helps travellers pick a hotel, a room and dates quickly. We collect the request and confirm it personally.",
    faqTitle:"FAQ",
    faq1q:"How do I book?", faq1a:"Choose a hotel, room, view and dates. Press “Send via WhatsApp” and we confirm the booking in the chat.",
    faq2q:"Do I pay on the website?", faq2a:"No. The site only collects the request. We agree on payment with you on WhatsApp."
  },
  ky: {
    prices:"Баалар", offers:"Акциялар", top:"Өткөрүп жибербеңиз", eyebrow:"СИЗДИН УБАКЫТ. СИЗДИН ДЕМ АЛУУ.", h1a:"Чоң жайлуулук", h1b:"ар бир мейманканада",
    home:"Башкы бет", hotels:"Мейманканалар", about:"Биз жөнүндө", contacts:"Байланыш",
    heroTitle:"Мейманканаңызды табыңыз", heroText:"Мейманкана, бөлмө жана күндөрдү тандаңыз. Өтүнүч бизге WhatsApp аркылуу келет.",
    choose:"Мейманкана тандоо", featured:"Популярдуу мейманканалар", viewAll:"Бардык мейманканалар",
    from:"баштап", night:"/түн", book:"Брондоо", room:"Бөлмө", view:"Терезеден көрүнүш",
    checkin:"Келүү", checkout:"Кетүү", name:"Атыңыз", phone:"Телефон", msg:"Билдирүү", gender:"Жынысы",
    male:"Эркек", female:"Аял", nights:"Түн", total:"Жалпысы", send:"WhatsApp аркылуу жөнөтүү", sendMsg:"WhatsApp'ка жазуу",
    std:"Стандарт", comf:"Комфорт", suite:"Люкс", city:"Шаарга", yard:"Короого",
    errFill:"Атыңызды жазыңыз", errDates:"Кетүү күнү келүүдөн кийин болушу керек", contactsText:"Бизге жазыңыз же чалыңыз."
  },
  kk: {
    prices:"Бағалар", offers:"Акциялар", top:"Жіберіп алмаңыз", eyebrow:"СІЗДІҢ УАҚЫТ. СІЗДІҢ ДЕМАЛЫС.", h1a:"Үлкен жайлылық", h1b:"әр қонақүйде",
    home:"Басты бет", hotels:"Қонақүйлер", about:"Біз туралы", contacts:"Байланыс",
    heroTitle:"Өз қонақүйіңізді табыңыз", heroText:"Қонақүй, бөлме және күндерді таңдаңыз. Өтінім бізге WhatsApp арқылы келеді.",
    choose:"Қонақүй таңдау", featured:"Танымал қонақүйлер", viewAll:"Барлық қонақүйлер",
    from:"бастап", night:"/түн", book:"Брондау", room:"Бөлме", view:"Терезеден көрінім",
    checkin:"Келу", checkout:"Кету", name:"Атыңыз", phone:"Телефон", msg:"Хабарлама", gender:"Жынысы",
    male:"Ер", female:"Әйел", nights:"Түн", total:"Барлығы", send:"WhatsApp арқылы жіберу", sendMsg:"WhatsApp-қа жазу",
    std:"Стандарт", comf:"Комфорт", suite:"Люкс", city:"Қалаға", yard:"Аулаға",
    errFill:"Атыңызды жазыңыз", errDates:"Кету күні келуден кейін болуы керек", contactsText:"Бізге жазыңыз немесе қоңырау шалыңыз."
  },
  uz: {
    prices:"Narxlar", offers:"Aksiyalar", top:"Qo‘ldan boy bermang", eyebrow:"SIZNING VAQTINGIZ. SIZNING DAM OLISHINGIZ.", h1a:"Katta qulaylik", h1b:"har bir mehmonxonada",
    home:"Bosh sahifa", hotels:"Mehmonxonalar", about:"Biz haqimizda", contacts:"Aloqa",
    heroTitle:"Mehmonxonangizni toping", heroText:"Mehmonxona, xona va sanalarni tanlang. Ariza bizga WhatsApp orqali keladi.",
    choose:"Mehmonxona tanlash", featured:"Mashhur mehmonxonalar", viewAll:"Barcha mehmonxonalar",
    from:"dan", night:"/kecha", book:"Bron qilish", room:"Xona", view:"Deraza ko‘rinishi",
    checkin:"Kelish", checkout:"Ketish", name:"Ismingiz", phone:"Telefon", msg:"Xabar", gender:"Jins",
    male:"Erkak", female:"Ayol", nights:"Kecha", total:"Jami", send:"WhatsApp orqali yuborish", sendMsg:"WhatsApp’ga yozish",
    std:"Standart", comf:"Komfort", suite:"Lyuks", city:"Shaharga", yard:"Hovliga",
    errFill:"Ismingizni kiriting", errDates:"Ketish sanasi kelishdan keyin bo‘lishi kerak", contactsText:"Bizga yozing yoki qo‘ng‘iroq qiling."
  }
};
const LANG_NAMES = { ru:"Русский", en:"English", ky:"Кыргызча", kk:"Қазақша", uz:"Oʻzbekcha" };

let lang = "ru";
try { lang = localStorage.getItem("lang") || "ru"; } catch (e) {}
if (!T[lang]) lang = "ru";
const t = k => T[lang][k] ?? T.ru[k] ?? k;
const $ = id => document.getElementById(id);
let cur = null;

function hotelCard(h, withBook) {
  const action = withBook
    ? `<button class="btn btn-orange" data-id="${h.id}" data-bs-toggle="dialog" data-bs-target="#dlg">${t("book")}</button>`
    : `<a class="btn btn-orange" href="hotels.html">${t("book")}</a>`;
  return `
    <div class="col-12 md:col-6 lg:col-4">
      <article class="card h-100">
        <img src="${h.img}" class="card-img-top" alt="${h.name}" loading="lazy">
        <div class="card-body d-flex flex-row justify-content-between align-items-center">
          <div>
            <h3 class="fs-xl mb-0">${h.name}</h3>
            <small class="muted">${t("from")} <b>$${h.price.std}</b>${t("night")}</small>
          </div>
          ${action}
        </div>
      </article>
    </div>`;
}

function renderHotels() {
  if ($("grid")) $("grid").innerHTML = HOTELS.map(h => hotelCard(h, true)).join("");
  if ($("featured")) $("featured").innerHTML = HOTELS.slice(0, 3).map(h => hotelCard(h, false)).join("");
}

function renderPrices() {
  if (!$("priceBody")) return;
  $("priceBody").innerHTML = HOTELS.map(h => `<tr><th scope="row">${h.name}</th><td>$${h.price.std}</td><td>$${h.price.comf}</td><td>$${h.price.suite}</td></tr>`).join("");
}

function fillSelects() {
  if (!$("dlg")) return;
  const keep = { room: $("room").value, vw: $("vw").value, gen: $("gen").value };
  $("room").innerHTML = ["std", "comf", "suite"].map(k => `<option value="${k}">${t(k)}${cur ? " — $" + cur.price[k] : ""}</option>`).join("");
  $("vw").innerHTML = ["city", "yard"].map(k => `<option value="${k}">${t(k)}</option>`).join("");
  $("gen").innerHTML = ["male", "female"].map(k => `<option value="${k}">${t(k)}</option>`).join("");
  for (const k in keep) if (keep[k]) $(k).value = keep[k];
}

function nightsCount() {
  if (!$("din").value || !$("dout").value) return 0;
  return Math.round((new Date($("dout").value) - new Date($("din").value)) / 864e5);
}

function calc() {
  if (!$("dlg")) return;
  const n = nightsCount();
  $("nn").textContent = Math.max(n, 0);
  $("tt").textContent = "$" + (cur && n > 0 ? n * cur.price[$("room").value] : 0);
}

function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
  $("lang").value = lang;
  renderHotels(); renderPrices(); fillSelects(); calc();
}

function prepareBooking(id) {
  cur = HOTELS.find(h => h.id === id);
  $("dImg").src = cur.img; $("dImg").alt = cur.name; $("dName").textContent = cur.name;
  const iso = d => d.toISOString().slice(0, 10);
  $("din").min = iso(new Date());
  $("din").value = iso(new Date(Date.now() + 864e5));
  $("dout").value = iso(new Date(Date.now() + 3 * 864e5));
  $("err").textContent = "";
  fillSelects(); calc();
}

function openWhatsApp(lines) {
  window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(lines.join("\n")), "_blank");
}

if ($("dlg")) {
  $("grid").addEventListener("click", e => {
    const b = e.target.closest("button[data-id]");
    if (b) prepareBooking(b.dataset.id);
  });
  ["room", "din", "dout"].forEach(id => $(id).addEventListener("input", calc));

  $("bk").addEventListener("submit", e => {
    e.preventDefault();
    const n = nightsCount(), name = $("gname").value.trim();
    if (!name) { $("err").textContent = t("errFill"); return; }
    if (n < 1) { $("err").textContent = t("errDates"); return; }
    const R = T.ru;
    openWhatsApp([
      "Новая заявка — Хата Алихана",
      "Имя: " + name,
      "Пол: " + R[$("gen").value],
      "Язык сайта: " + LANG_NAMES[lang],
      "Отель: " + cur.name,
      "Комната: " + R[$("room").value],
      "Вид: " + R[$("vw").value],
      "Заезд: " + $("din").value,
      "Выезд: " + $("dout").value,
      "Ночей: " + n,
      "Итого: $" + n * cur.price[$("room").value]
    ]);
  });
}

if ($("cf")) {
  $("cf").addEventListener("submit", e => {
    e.preventDefault();
    const name = $("cn").value.trim();
    if (!name) { $("cerr").textContent = t("errFill"); return; }
    $("cerr").textContent = "";
    openWhatsApp([
      "Сообщение с сайта — Хата Алихана",
      "Имя: " + name,
      "Телефон: " + $("cp").value.trim(),
      "Язык сайта: " + LANG_NAMES[lang],
      "Сообщение: " + $("cm").value.trim()
    ]);
  });
}

$("lang").addEventListener("change", e => {
  lang = e.target.value;
  try { localStorage.setItem("lang", lang); } catch (err) {}
  applyLang();
});

if ($("waLink")) $("waLink").href = "https://wa.me/" + WA;
const hero = document.querySelector(".hero-bg");
if (hero) hero.style.backgroundImage = "url(" + HOTELS.find(h => h.id === "art").img + ")";

applyLang();