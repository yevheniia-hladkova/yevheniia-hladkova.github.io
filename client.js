(() => {
// Client area: services & prices, e-mail sign-in, chat with me, admin panel.
// Backend: Firebase Auth + Firestore (config in firebase-config.js, rules in firestore.rules).

const FB = "https://www.gstatic.com/firebasejs/10.12.2/";

// Starting list. Once the admin saves the list on the site, it is stored in Firestore
// (settings/site.services) and this default is no longer used.
const DEFAULT_SERVICES = [
  { id: "social", name: "Social Media", desc: "Gestion des réseaux sociaux, contenu, stratégies, promotion.", price: "" },
  { id: "graphic", name: "Graphic Design", desc: "Affiches, menus, flyers, listes de prix, supports publicitaires.", price: "" },
  { id: "branding", name: "Branding", desc: "Logos, identité visuelle, charte graphique.", price: "" },
  { id: "web", name: "Web Design", desc: "Création de sites web.", price: "" },
  { id: "photo", name: "Photo & Video", desc: "Retouche photo, montage vidéo.", price: "" },
  { id: "marketing", name: "Marketing & Business Support", desc: "Stratégies, études, analyses, organisation des ventes.", price: "" }
];
const services = () => (Array.isArray(st.settings.services) ? st.settings.services : DEFAULT_SERVICES);

const S = {
  fr: {
    title: "Espace client", services: "Services et prix", on_request: "Prix sur demande",
    d_social: "Gestion des réseaux sociaux, contenu, stratégies, promotion.",
    d_graphic: "Affiches, menus, flyers, listes de prix, supports publicitaires.",
    d_branding: "Logos, identité visuelle, charte graphique.",
    d_web: "Création de sites web.",
    d_photo: "Retouche photo, montage vidéo.",
    d_marketing: "Stratégies, études, analyses, organisation des ventes.",
    dev_title: "Espace client en développement",
    dev_text: "La réservation en ligne arrive bientôt. En attendant, écrivez-moi directement :",
    login: "Connexion", signup: "Inscription", email: "E-mail", password: "Mot de passe", name: "Prénom et nom",
    forgot: "Mot de passe oublié ?", do_login: "Se connecter", do_signup: "Créer mon compte",
    admin_login: "Connexion", reset_sent: "Un e-mail de réinitialisation a été envoyé.",
    verify_title: "Confirmez votre e-mail", verify_text: "Nous avons envoyé un lien de confirmation à",
    verify_done: "J'ai confirmé", resend: "Renvoyer l'e-mail", sent: "E-mail envoyé.",
    logout: "Se déconnecter", hello: "Bonjour",
    book_title: "Réserver / m'écrire", choose: "Service concerné", general: "Question générale",
    placeholder: "Votre message : besoin, délai, budget…", send: "Envoyer",
    empty_chat: "Écrivez-moi votre demande, je vous réponds ici.", me: "Yevheniia", you: "Vous",
    admin: "Administration", enable: "Espace client", on: "Activé — les clients peuvent se connecter et écrire",
    off: "Désactivé — les clients voient « en développement »",
    prices: "Prix des services", price_ph: "ex. dès CHF 80", save: "Enregistrer", saved: "Enregistré ✓",
    inbox: "Messages des clients", inbox_empty: "Aucun message pour l'instant.", back: "← Retour", reply: "Répondre…",
    not_configured: "La connexion n'est pas encore configurée (Firebase).",
    e_cred: "E-mail ou mot de passe incorrect.", e_used: "Un compte existe déjà avec cet e-mail.",
    e_weak: "Le mot de passe doit contenir au moins 6 caractères.", e_mail: "Adresse e-mail invalide.",
    e_generic: "Une erreur est survenue. Réessayez.",
    svc_admin: "Services, descriptions et prix", svc_name: "Nom", svc_desc: "Description", svc_price: "Prix", add_svc: "+ Ajouter un service", del_svc: "Supprimer"
  },
  en: {
    title: "Client area", services: "Services & prices", on_request: "Price on request",
    d_social: "Social media management, content, strategy, promotion.",
    d_graphic: "Posters, menus, flyers, price lists, advertising materials.",
    d_branding: "Logos, corporate identity, visual identity.",
    d_web: "Website design.",
    d_photo: "Photo editing, video editing.",
    d_marketing: "Strategy, research, analytics, sales organisation.",
    dev_title: "Client area under development",
    dev_text: "Online booking is coming soon. In the meantime, write to me directly:",
    login: "Sign in", signup: "Sign up", email: "Email", password: "Password", name: "Full name",
    forgot: "Forgot password?", do_login: "Sign in", do_signup: "Create account",
    admin_login: "Sign in", reset_sent: "A password reset email has been sent.",
    verify_title: "Confirm your email", verify_text: "We sent a confirmation link to",
    verify_done: "I've confirmed", resend: "Resend email", sent: "Email sent.",
    logout: "Sign out", hello: "Hello",
    book_title: "Book / write to me", choose: "Service", general: "General question",
    placeholder: "Your message: need, deadline, budget…", send: "Send",
    empty_chat: "Tell me what you need — I'll reply here.", me: "Yevheniia", you: "You",
    admin: "Admin", enable: "Client area", on: "On — clients can sign in and write",
    off: "Off — clients see “under development”",
    prices: "Service prices", price_ph: "e.g. from CHF 80", save: "Save", saved: "Saved ✓",
    inbox: "Client messages", inbox_empty: "No messages yet.", back: "← Back", reply: "Reply…",
    not_configured: "Sign-in is not configured yet (Firebase).",
    e_cred: "Wrong email or password.", e_used: "An account with this email already exists.",
    e_weak: "Password must be at least 6 characters.", e_mail: "Invalid email address.",
    e_generic: "Something went wrong. Please try again.",
    svc_admin: "Services, descriptions & prices", svc_name: "Name", svc_desc: "Description", svc_price: "Price", add_svc: "+ Add a service", del_svc: "Remove"
  },
  de: {
    title: "Kundenbereich", services: "Dienstleistungen & Preise", on_request: "Preis auf Anfrage",
    d_social: "Betreuung von Social-Media-Kanälen, Content, Strategien, Promotion.",
    d_graphic: "Plakate, Menükarten, Flyer, Preislisten, Werbematerial.",
    d_branding: "Logos, Corporate Design, visuelle Identität.",
    d_web: "Gestaltung von Websites.",
    d_photo: "Bildbearbeitung, Videoschnitt.",
    d_marketing: "Strategien, Recherchen, Analysen, Verkaufsorganisation.",
    dev_title: "Kundenbereich in Entwicklung",
    dev_text: "Die Online-Buchung kommt bald. Bis dahin schreiben Sie mir direkt:",
    login: "Anmelden", signup: "Registrieren", email: "E-Mail", password: "Passwort", name: "Vor- und Nachname",
    forgot: "Passwort vergessen?", do_login: "Anmelden", do_signup: "Konto erstellen",
    admin_login: "Anmelden", reset_sent: "Eine E-Mail zum Zurücksetzen wurde gesendet.",
    verify_title: "E-Mail bestätigen", verify_text: "Wir haben einen Bestätigungslink gesendet an",
    verify_done: "Ich habe bestätigt", resend: "E-Mail erneut senden", sent: "E-Mail gesendet.",
    logout: "Abmelden", hello: "Hallo",
    book_title: "Buchen / mir schreiben", choose: "Dienstleistung", general: "Allgemeine Frage",
    placeholder: "Ihre Nachricht: Bedarf, Termin, Budget…", send: "Senden",
    empty_chat: "Schreiben Sie mir Ihr Anliegen — ich antworte hier.", me: "Yevheniia", you: "Sie",
    admin: "Verwaltung", enable: "Kundenbereich", on: "Aktiv — Kunden können sich anmelden und schreiben",
    off: "Inaktiv — Kunden sehen «in Entwicklung»",
    prices: "Preise", price_ph: "z. B. ab CHF 80", save: "Speichern", saved: "Gespeichert ✓",
    inbox: "Kundennachrichten", inbox_empty: "Noch keine Nachrichten.", back: "← Zurück", reply: "Antworten…",
    not_configured: "Die Anmeldung ist noch nicht eingerichtet (Firebase).",
    e_cred: "E-Mail oder Passwort falsch.", e_used: "Mit dieser E-Mail gibt es bereits ein Konto.",
    e_weak: "Das Passwort muss mindestens 6 Zeichen haben.", e_mail: "Ungültige E-Mail-Adresse.",
    e_generic: "Ein Fehler ist aufgetreten. Bitte erneut versuchen.",
    svc_admin: "Dienstleistungen, Beschreibungen & Preise", svc_name: "Name", svc_desc: "Beschreibung", svc_price: "Preis", add_svc: "+ Dienstleistung hinzufügen", del_svc: "Entfernen"
  },
  uk: {
    title: "Кабінет клієнта", services: "Послуги та ціни", on_request: "Ціна за запитом",
    d_social: "Ведення соцмереж, контент, стратегії, просування.",
    d_graphic: "Постери, меню, флаєри, прайс-листи, рекламні матеріали.",
    d_branding: "Логотипи, фірмовий стиль, візуальна ідентичність.",
    d_web: "Створення сайтів.",
    d_photo: "Обробка фото, монтаж відео.",
    d_marketing: "Стратегії, дослідження, аналітика, організація продажів.",
    dev_title: "Кабінет клієнта в розробці",
    dev_text: "Онлайн-запис скоро з'явиться. А поки пишіть мені напряму:",
    login: "Вхід", signup: "Реєстрація", email: "E-mail", password: "Пароль", name: "Ім'я та прізвище",
    forgot: "Забули пароль?", do_login: "Увійти", do_signup: "Створити акаунт",
    admin_login: "Вхід", reset_sent: "Лист для відновлення пароля надіслано.",
    verify_title: "Підтвердьте e-mail", verify_text: "Ми надіслали посилання для підтвердження на",
    verify_done: "Я підтвердила/підтвердив", resend: "Надіслати ще раз", sent: "Лист надіслано.",
    logout: "Вийти", hello: "Вітаю",
    book_title: "Записатися / написати мені", choose: "Послуга", general: "Загальне питання",
    placeholder: "Ваше повідомлення: що потрібно, терміни, бюджет…", send: "Надіслати",
    empty_chat: "Напишіть, що вам потрібно, — я відповім тут.", me: "Yevheniia", you: "Ви",
    admin: "Адміністрування", enable: "Кабінет клієнта", on: "Увімкнено — клієнти можуть входити й писати",
    off: "Вимкнено — клієнти бачать «у розробці»",
    prices: "Ціни на послуги", price_ph: "напр. від 80 CHF", save: "Зберегти", saved: "Збережено ✓",
    inbox: "Повідомлення клієнтів", inbox_empty: "Поки що немає повідомлень.", back: "← Назад", reply: "Відповісти…",
    not_configured: "Вхід ще не налаштовано (Firebase).",
    e_cred: "Неправильний e-mail або пароль.", e_used: "Акаунт із цим e-mail уже існує.",
    e_weak: "Пароль має містити щонайменше 6 символів.", e_mail: "Неправильна адреса e-mail.",
    e_generic: "Сталася помилка. Спробуйте ще раз.",
    svc_admin: "Послуги, описи та ціни", svc_name: "Назва", svc_desc: "Опис", svc_price: "Ціна", add_svc: "+ Додати послугу", del_svc: "Видалити"
  },
  ru: {
    title: "Кабинет клиента", services: "Услуги и цены", on_request: "Цена по запросу",
    d_social: "Ведение социальных сетей, контент, стратегии, продвижение.",
    d_graphic: "Постеры, меню, флаеры, прайс-листы, рекламные материалы.",
    d_branding: "Логотипы, фирменный стиль, визуальная идентичность.",
    d_web: "Создание сайтов.",
    d_photo: "Обработка фото, монтаж видео.",
    d_marketing: "Стратегии, исследования, аналитика, организация продаж.",
    dev_title: "Кабинет клиента в разработке",
    dev_text: "Онлайн-запись скоро появится. А пока пишите мне напрямую:",
    login: "Вход", signup: "Регистрация", email: "E-mail", password: "Пароль", name: "Имя и фамилия",
    forgot: "Забыли пароль?", do_login: "Войти", do_signup: "Создать аккаунт",
    admin_login: "Вход", reset_sent: "Письмо для сброса пароля отправлено.",
    verify_title: "Подтвердите e-mail", verify_text: "Мы отправили ссылку для подтверждения на",
    verify_done: "Я подтвердил(а)", resend: "Отправить ещё раз", sent: "Письмо отправлено.",
    logout: "Выйти", hello: "Здравствуйте",
    book_title: "Записаться / написать мне", choose: "Услуга", general: "Общий вопрос",
    placeholder: "Ваше сообщение: что нужно, сроки, бюджет…", send: "Отправить",
    empty_chat: "Напишите, что вам нужно, — я отвечу здесь.", me: "Yevheniia", you: "Вы",
    admin: "Администрирование", enable: "Кабинет клиента", on: "Включён — клиенты могут входить и писать",
    off: "Выключен — клиенты видят «в разработке»",
    prices: "Цены на услуги", price_ph: "напр. от 80 CHF", save: "Сохранить", saved: "Сохранено ✓",
    inbox: "Сообщения клиентов", inbox_empty: "Пока нет сообщений.", back: "← Назад", reply: "Ответить…",
    not_configured: "Вход ещё не настроен (Firebase).",
    e_cred: "Неверный e-mail или пароль.", e_used: "Аккаунт с этим e-mail уже существует.",
    e_weak: "Пароль должен содержать не менее 6 символов.", e_mail: "Неверный адрес e-mail.",
    e_generic: "Произошла ошибка. Попробуйте ещё раз.",
    svc_admin: "Услуги, описания и цены", svc_name: "Название", svc_desc: "Описание", svc_price: "Цена", add_svc: "+ Добавить услугу", del_svc: "Удалить"
  }
};

// ---------- tiny helpers ----------
const lang = () => (S[document.documentElement.lang] ? document.documentElement.lang : "en");
const t = k => S[lang()][k] ?? S.en[k] ?? k;
function h(tag, attrs = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === "class") el.className = v;
    else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? "" : v);
  }
  for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid.nodeType ? kid : String(kid));
  return el;
}
const ADMINS = (window.ADMIN_EMAILS || []).map(e => e.toLowerCase());

// ---------- state ----------
const st = {
  fb: null,            // firebase modules once loaded
  user: null,
  settings: { clientAreaEnabled: false, prices: {} },
  authView: "login",   // login | signup
  showLogin: false,
  msg: "",             // info / error line
  messages: [],        // current chat
  convos: [],          // admin inbox
  openConvo: null,     // admin: uid of opened conversation
  unsub: []
};
const isAdmin = () => !!st.user && st.user.emailVerified && ADMINS.includes((st.user.email || "").toLowerCase());

// ---------- panel open / close ----------
const panel = document.getElementById("clientPanel");
const overlay = document.getElementById("cpOverlay");
const body = document.getElementById("cpBody");
function openPanel() { panel.classList.add("open"); panel.setAttribute("aria-hidden", "false"); overlay.hidden = false; render(); }
function closePanel() { panel.classList.remove("open"); panel.setAttribute("aria-hidden", "true"); overlay.hidden = true; }
document.getElementById("clientBtn").addEventListener("click", openPanel);
document.getElementById("cpClose").addEventListener("click", closePanel);
overlay.addEventListener("click", closePanel);
document.addEventListener("keydown", e => { if (e.key === "Escape") closePanel(); });
document.addEventListener("langchange", () => render());

// ---------- rendering ----------
function render() {
  document.getElementById("cpTitle").textContent = t("title");
  document.getElementById("clientBtn").setAttribute("aria-label", t("title"));
  document.getElementById("clientBtn").title = t("title");

  // Keep what the person is typing when new messages arrive and the panel re-renders
  const kept = {}, focused = document.activeElement && body.contains(document.activeElement) ? document.activeElement.name : null;
  body.querySelectorAll("input[name]:not([type=checkbox]), textarea[name], select[name]").forEach(el => { kept[el.name] = el.value; });
  const scroll = body.scrollTop;

  // Services are shown only when the client area is on (the admin always sees everything)
  const showServices = isAdmin() || (!!window.FIREBASE_CONFIG && !!st.settings.clientAreaEnabled);
  body.replaceChildren(
    ...(isAdmin() ? [adminView()] : []),
    ...(showServices ? [servicesView()] : []),
    accountView()
  );

  body.querySelectorAll("input[name]:not([type=checkbox]), textarea[name], select[name]").forEach(el => {
    if (el.name in kept && el.name !== "password") el.value = kept[el.name];
  });
  if (focused) { const el = body.querySelector(`[name="${focused}"]`); if (el) el.focus(); }
  body.scrollTop = scroll;
  const list = body.querySelector(".chat-list");
  if (list) list.scrollTop = list.scrollHeight;
}

function servicesView() {
  return h("section", { class: "cp-sec" },
    h("h3", { class: "cp-h" }, t("services")),
    h("ul", { class: "svc" }, services().map(s =>
      h("li", {},
        h("div", {}, h("b", {}, s.name), s.desc && h("span", {}, s.desc)),
        h("em", {}, s.price || t("on_request"))
      )))
  );
}

function devNotice() {
  return h("div", { class: "cp-note" }, h("b", {}, t("dev_title")));
}

function accountView() {
  const sec = h("section", { class: "cp-sec" });
  const enabled = !!st.settings.clientAreaEnabled;

  if (!window.FIREBASE_CONFIG) {
    sec.append(devNotice());
    return sec;
  }
  if (!st.fb) { sec.append(h("p", { class: "cp-small" }, "…")); return sec; }

  // Signed in
  if (st.user) {
    const who = h("div", { class: "cp-who" },
      h("span", {}, `${t("hello")}, ${st.user.displayName || st.user.email}`),
      h("button", { class: "cp-link", onclick: () => st.fb.signOut(st.fb.auth) }, t("logout")));
    if (!st.user.emailVerified) {
      sec.append(who, h("div", { class: "cp-note" },
        h("b", {}, t("verify_title")),
        h("p", {}, `${t("verify_text")} ${st.user.email}.`),
        h("div", { class: "cp-row" },
          h("button", { class: "cp-btn", onclick: async () => { await st.user.reload(); st.user = st.fb.auth.currentUser; afterAuth(); } }, t("verify_done")),
          h("button", { class: "cp-btn ghost", onclick: async () => { await st.fb.sendEmailVerification(st.user); st.msg = t("sent"); render(); } }, t("resend"))),
        st.msg && h("p", { class: "cp-msg" }, st.msg)));
      return sec;
    }
    if (isAdmin()) { sec.append(who); return sec; }
    if (!enabled) { sec.append(who, devNotice()); return sec; }
    sec.append(who, chatView());
    return sec;
  }

  // Signed out
  if (!enabled && !st.showLogin) {
    // Admin sign-in stays hidden: open the site with #admin at the end of the address
    sec.append(devNotice());
    return sec;
  }
  if (enabled) sec.append(h("h3", { class: "cp-h" }, t("book_title")));
  sec.append(authForm());
  return sec;
}

function authForm() {
  const signup = st.authView === "signup";
  const form = h("form", { class: "cp-form", onsubmit: onAuthSubmit },
    h("div", { class: "cp-tabs" },
      h("button", { type: "button", class: signup ? "" : "active", onclick: () => { st.authView = "login"; st.msg = ""; render(); } }, t("login")),
      h("button", { type: "button", class: signup ? "active" : "", onclick: () => { st.authView = "signup"; st.msg = ""; render(); } }, t("signup"))),
    signup && h("label", {}, t("name"), h("input", { name: "name", required: true, autocomplete: "name" })),
    h("label", {}, t("email"), h("input", { name: "email", type: "email", required: true, autocomplete: "email" })),
    h("label", {}, t("password"), h("input", { name: "password", type: "password", required: true, minlength: "6", autocomplete: signup ? "new-password" : "current-password" })),
    h("button", { class: "cp-btn", type: "submit" }, signup ? t("do_signup") : t("do_login")),
    !signup && h("button", { type: "button", class: "cp-link", onclick: onForgot }, t("forgot")),
    st.msg && h("p", { class: "cp-msg" }, st.msg));
  return form;
}

function errText(e) {
  const c = (e && e.code) || "";
  if (c.includes("invalid-credential") || c.includes("wrong-password") || c.includes("user-not-found")) return t("e_cred");
  if (c.includes("email-already-in-use")) return t("e_used");
  if (c.includes("weak-password")) return t("e_weak");
  if (c.includes("invalid-email")) return t("e_mail");
  return t("e_generic");
}

async function onAuthSubmit(ev) {
  ev.preventDefault();
  const f = new FormData(ev.target);
  const email = String(f.get("email")).trim(), pass = String(f.get("password"));
  st.msg = "";
  try {
    if (st.authView === "signup") {
      const cred = await st.fb.createUserWithEmailAndPassword(st.fb.auth, email, pass);
      await st.fb.updateProfile(cred.user, { displayName: String(f.get("name")).trim() });
      st.fb.auth.languageCode = lang();
      await st.fb.sendEmailVerification(cred.user);
    } else {
      await st.fb.signInWithEmailAndPassword(st.fb.auth, email, pass);
    }
  } catch (e) { st.msg = errText(e); render(); }
}

async function onForgot() {
  const email = body.querySelector('input[name="email"]').value.trim();
  if (!email) { st.msg = t("e_mail"); render(); return; }
  try { st.fb.auth.languageCode = lang(); await st.fb.sendPasswordResetEmail(st.fb.auth, email); st.msg = t("reset_sent"); }
  catch (e) { st.msg = errText(e); }
  render();
}

// ---------- chat (client side) ----------
function chatView() {
  const wrap = h("div", { class: "chat" },
    h("h3", { class: "cp-h" }, t("book_title")),
    messageList(st.messages, "client"));
  const select = h("select", { name: "service" },
    h("option", { value: "" }, t("general")),
    services().map(s => h("option", { value: s.id }, s.name)));
  wrap.append(h("form", { class: "chat-form", onsubmit: async ev => {
      ev.preventDefault();
      const ta = ev.target.querySelector("textarea"); const text = ta.value.trim();
      if (!text) return;
      ta.value = "";
      await sendMessage(st.user.uid, "client", text, select.value);
    } },
    h("label", { class: "chat-sel" }, t("choose"), select),
    h("textarea", { name: "msg", rows: "3", maxlength: "1500", placeholder: t("placeholder"), required: true }),
    h("button", { class: "cp-btn", type: "submit" }, t("send"))));
  return wrap;
}

function messageList(msgs, viewer) {
  const list = h("div", { class: "chat-list" });
  if (!msgs.length) list.append(h("p", { class: "cp-small" }, t("empty_chat")));
  for (const m of msgs) {
    const mine = m.from === viewer;
    const svc = m.service ? (services().find(s => s.id === m.service) || { name: m.service }).name : "";
    list.append(h("div", { class: "bubble " + (mine ? "mine" : "theirs") },
      svc && h("small", { class: "bubble-tag" }, svc),
      h("p", {}, m.text),
      h("small", {}, (m.from === "admin" ? t("me") : (viewer === "admin" ? "" : t("you"))) +
        (m.createdAt ? " · " + m.createdAt.toDate().toLocaleString(document.documentElement.lang, { dateStyle: "short", timeStyle: "short" }) : ""))));
  }
  return list;
}

async function sendMessage(uid, from, text, service = "") {
  const { db, doc, setDoc, collection, addDoc, serverTimestamp } = st.fb;
  const convo = { updatedAt: serverTimestamp(), lastMessage: text.slice(0, 120) };
  if (from === "client") Object.assign(convo, { email: st.user.email, name: st.user.displayName || "", unreadByAdmin: true });
  else convo.unreadByAdmin = false;
  await setDoc(doc(db, "conversations", uid), convo, { merge: true });
  await addDoc(collection(db, "conversations", uid, "messages"), { from, text, service, createdAt: serverTimestamp() });
}

// ---------- admin ----------
function adminView() {
  const sec = h("section", { class: "cp-sec cp-admin" }, h("h3", { class: "cp-h" }, t("admin")));
  const on = !!st.settings.clientAreaEnabled;
  sec.append(h("label", { class: "switch" },
    h("input", { type: "checkbox", checked: on, onchange: async e => {
      await st.fb.setDoc(st.fb.doc(st.fb.db, "settings", "site"), { clientAreaEnabled: e.target.checked }, { merge: true });
    } }),
    h("span", { class: "switch-ui" }),
    h("span", {}, h("b", {}, t("enable")), h("small", {}, on ? t("on") : t("off")))));

  // services editor: add / edit / remove, then save once
  if (!st.draft) st.draft = services().map(s => ({ ...s }));
  const pf = h("form", { class: "price-form", onsubmit: async ev => {
    ev.preventDefault();
    const list = st.draft
      .map(s => ({ id: s.id, name: s.name.trim(), desc: s.desc.trim(), price: s.price.trim() }))
      .filter(s => s.name);
    await st.fb.setDoc(st.fb.doc(st.fb.db, "settings", "site"), { services: list }, { merge: true });
    st.draft = null; st.savedMsg = true; render();
  } }, h("b", {}, t("svc_admin")));
  st.draft.forEach((s, i) => {
    const bind = key => ev => { st.draft[i][key] = ev.target.value; st.savedMsg = false; };
    pf.append(h("fieldset", { class: "svc-edit" },
      h("label", {}, t("svc_name"), h("input", { name: "sn_" + s.id, value: s.name, oninput: bind("name") })),
      h("label", {}, t("svc_desc"), h("textarea", { name: "sd_" + s.id, rows: "2", oninput: bind("desc") }, s.desc)),
      h("div", { class: "svc-edit-row" },
        h("label", {}, t("svc_price"), h("input", { name: "sp_" + s.id, value: s.price, placeholder: t("price_ph"), oninput: bind("price") })),
        h("button", { type: "button", class: "cp-link danger", onclick: () => { st.draft.splice(i, 1); render(); } }, t("del_svc")))));
  });
  pf.append(
    h("button", { type: "button", class: "cp-btn ghost", onclick: () => {
      st.draft.push({ id: "s" + Date.now().toString(36), name: "", desc: "", price: "" }); render();
    } }, t("add_svc")),
    h("div", { class: "cp-row" }, h("button", { class: "cp-btn", type: "submit" }, t("save")),
      h("span", { class: "saved" }, st.savedMsg ? t("saved") : "")));
  sec.append(pf);

  // inbox
  sec.append(h("b", { class: "inbox-h" }, t("inbox")));
  if (st.openConvo) {
    const c = st.convos.find(x => x.id === st.openConvo) || {};
    sec.append(h("div", { class: "chat" },
      h("button", { class: "cp-link", onclick: () => { closeThread(); render(); } }, t("back")),
      h("p", { class: "cp-small" }, `${c.name || ""} <${c.email || ""}>`),
      messageList(st.messages, "admin"),
      h("form", { class: "chat-form", onsubmit: async ev => {
          ev.preventDefault();
          const ta = ev.target.querySelector("textarea"); const text = ta.value.trim();
          if (!text) return; ta.value = "";
          await sendMessage(st.openConvo, "admin", text);
        } },
        h("textarea", { name: "reply", rows: "2", maxlength: "1500", placeholder: t("reply"), required: true }),
        h("button", { class: "cp-btn", type: "submit" }, t("send")))));
  } else if (!st.convos.length) {
    sec.append(h("p", { class: "cp-small" }, t("inbox_empty")));
  } else {
    sec.append(h("ul", { class: "inbox" }, st.convos.map(c =>
      h("li", { class: c.unreadByAdmin ? "unread" : "", onclick: () => openThread(c.id) },
        h("b", {}, c.name || c.email), h("small", {}, c.email), h("span", {}, c.lastMessage || "")))));
  }
  return sec;
}

function openThread(uid) {
  closeThread();
  st.openConvo = uid;
  listenMessages(uid);
  st.fb.setDoc(st.fb.doc(st.fb.db, "conversations", uid), { unreadByAdmin: false }, { merge: true });
  render();
}
function closeThread() {
  st.openConvo = null; st.messages = [];
  if (st.msgUnsub) { st.msgUnsub(); st.msgUnsub = null; }
}
function listenMessages(uid) {
  const { db, collection, query, orderBy, onSnapshot } = st.fb;
  if (st.msgUnsub) st.msgUnsub();
  st.msgUnsub = onSnapshot(query(collection(db, "conversations", uid, "messages"), orderBy("createdAt")),
    snap => { st.messages = snap.docs.map(d => d.data()); render(); }, () => {});
}

// ---------- auth state → subscriptions ----------
function clearSubs() { st.unsub.forEach(u => u()); st.unsub = []; closeThread(); st.convos = []; }

function afterAuth() {
  clearSubs();
  const u = st.user;
  if (u && u.emailVerified) {
    if (isAdmin()) {
      const { db, collection, query, orderBy, onSnapshot } = st.fb;
      st.unsub.push(onSnapshot(query(collection(db, "conversations"), orderBy("updatedAt", "desc")),
        snap => { st.convos = snap.docs.map(d => ({ id: d.id, ...d.data() })); render(); }, () => {}));
    } else {
      listenMessages(u.uid);
    }
  }
  st.msg = ""; st.showLogin = location.hash === "#admin";
  render();
}

// ---------- boot ----------
async function boot() {
  render();
  if (!window.FIREBASE_CONFIG) return;
  const [app, auth, fs] = await Promise.all([
    import(FB + "firebase-app.js"), import(FB + "firebase-auth.js"), import(FB + "firebase-firestore.js")]);
  const fbApp = app.initializeApp(window.FIREBASE_CONFIG);
  st.fb = { ...auth, ...fs, auth: auth.getAuth(fbApp), db: fs.getFirestore(fbApp) };
  fs.onSnapshot(fs.doc(st.fb.db, "settings", "site"),
    snap => { st.settings = Object.assign({ clientAreaEnabled: false, prices: {} }, snap.data() || {}); render(); },
    () => {});
  auth.onAuthStateChanged(st.fb.auth, user => { st.user = user; afterAuth(); });
}
// Hidden admin sign-in: add #admin to the site address (e.g. …github.io/#admin)
function checkAdminHash() {
  if (location.hash === "#admin") { st.showLogin = true; openPanel(); }
}
window.addEventListener("hashchange", checkAdminHash);
boot().then(checkAdminHash);
})();
