"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

type Lang = "en" | "ar";
type Message = { role: "agent" | "user"; text: string };
type BookingStep = "offer" | "date" | "guests" | "pickup" | "name" | "phone" | "confirm";
type Booking = {
  tourIndex: number;
  step: BookingStep;
  date: string;
  guests: string;
  pickup: string;
  name: string;
  phone: string;
};

const tours = [
  ["Evening Desert Safari",99,"Lahbab red dunes, 4x4 dune bashing, camel ride, BBQ dinner and live entertainment.","evening-desert-safari.html",["evening safari","desert safari","red dunes","lahbab"]],
  ["Morning Desert Safari",139,"Morning desert experience with 4x4 pickup.","morning-desert-safari.html",["morning safari","sunrise"]],
  ["Overnight Desert Safari",299,"Overnight desert experience beneath the stars.","overnight-desert-safari.html",["overnight safari","camping"]],
  ["Hummer H2 Desert Safari",250,"Explore the desert in a Hummer H2.","hummer-desert-safari.html",["hummer","h2"]],
  ["Quad Bike & Raptor 700CC",140,"Quad bike adventure across desert terrain.","quad-bike-ride.html",["quad","raptor","atv"]],
  ["Can-Am Maverick X3 Dune Buggy",750,"Drive a Can-Am Maverick X3 over the dunes. Ask about 2- and 4-seater options.","buggy-ride.html",["buggy","can-am","maverick"]],
  ["Dubai City Tour",119,"Discover Dubai landmarks and city highlights.","dubai-city-tour.html",["dubai city tour"]],
  ["Abu Dhabi City Tour",119,"Explore Abu Dhabi highlights and cultural attractions.","abu-dhabi-city-tour.html",["abu dhabi","abudhabi"]],
  ["Hatta Mountain & Dam Tour",180,"Enjoy mountain scenery and Hatta Dam.","hatta-dam-tour.html",["hatta","dam tour"]],
  ["Oman Musandam Tour",180,"Ask our team about itinerary, transport and availability.","oman-musandam-tour.html",["musandam","oman"]],
  ["Dubai Marina Dhow Cruise Dinner",119,"Dhow cruise dinner along Dubai Marina with buffet and entertainment.","marina-cruise-dinner.html",["marina cruise","marina dhow"]],
  ["Deira Creek Dhow Cruise Dinner",69,"Traditional dhow cruise at Deira Creek with buffet dining.","deira-cruise-dinner.html",["deira cruise","creek cruise"]],
  ["Theme Park & Attraction Tickets",65,"Ask about Ferrari World, Yas Waterworld and other UAE attractions.","tickets.html",["tickets","theme park","ferrari","yas waterworld","warner bros"]]
] as const;

const clean = (value: string) => value.toLowerCase().replace(/[^a-z0-9\u0600-\u06ff\s-]/g, " ").replace(/\s+/g, " ").trim();
const isYes = (q: string) => /\b(yes|yeah|yep|sure|ok|okay|please|book it|let'?s do it|haan|han|jee|bilkul)\b|نعم|أجل|موافق/.test(q);
const isNo = (q: string) => /\b(no|not now|later|no thanks|cancel)\b|لا|ليس الآن/.test(q);
const findTour = (q: string) => tours.findIndex(t => t[4].some(k => clean(q).includes(clean(k))) || clean(q).includes(clean(t[0])));

function getReply(q0: string, lang: Lang) {
  const q = clean(q0);
  const ar = lang === "ar";

  if (/\b(hello|hi|hey|salam|aoa)\b|مرحبا|السلام/.test(q)) return ar
    ? "أهلاً بك! أنا مساعد سمارت بوينت للسياحة. أخبرني ما نوع الرحلة التي تبحث عنها، وسأساعدك خطوة بخطوة."
    : "Hi! Welcome to Private Desert Safari. Tell me what kind of experience you're looking for, and I'll help you plan it.";
  if (/\b(thank|thanks|shukriya|jazak)\b|شكرا/.test(q)) return ar ? "على الرحب والسعة! هل تريد الاستفسار عن رحلة أخرى؟" : "You're welcome! Would you like help with anything else?";
  if (/\b(contact|phone|number|call|whatsapp|email)\b|رقم|تواصل|واتساب/.test(q)) return ar
    ? "يمكنك التواصل مع فريقنا عبر واتساب أو الاتصال على +971 55 659 5007."
    : "You can reach our team on WhatsApp or call +971 55 659 5007. I can also help you prepare a booking enquiry here.";
  if (/\b(address|location|office)\b|عنوان|موقع/.test(q)) return ar
    ? "مكتبنا في هور العنز، دبي. يُفضّل التواصل معنا لتأكيد الموقع قبل الزيارة."
    : "Our office is in Hor Al Anz, Dubai. Please contact the team to confirm the exact location before visiting.";
  if (/\b(pickup|pick up|transfer|transport|hotel|4x4)\b|نقل|توصيل/.test(q)) return ar
    ? "تتوفر خدمة استقبال 4x4 لبعض رحلات السفاري من فنادق دبي. أخبرني باسم الفندق والرحلة لأضيفهما إلى طلبك، وسيؤكد الفريق التغطية."
    : "Free 4x4 hotel pickup is advertised for selected Dubai safari offers. Tell me your hotel and preferred tour, and I'll include it in your enquiry so the team can confirm coverage.";
  if (/\b(payment|pay|cash|card|cancel|refund|policy)\b|إلغاء|استرداد|دفع/.test(q)) return ar
    ? "تختلف شروط الدفع والإلغاء حسب الرحلة. سأطلب من الفريق تأكيد الشروط قبل إتمام الحجز."
    : "Payment, cancellation and refund terms can vary by experience. I'll ask the team to confirm the exact terms before you book.";
  if (/\b(christmas|discount|offer|deal)\b|خصم|عرض/.test(q)) return ar
    ? "يمكنك الاطلاع على عروضنا الموسمية من صفحة عروض الكريسماس."
    : "You can explore our seasonal deals on the Christmas Offers page: /christmas-offers/. Tell me which experience interests you and I'll help with the enquiry.";
  if (/\b(weather|temperature|rain)\b|طقس/.test(q)) return ar ? "لا أملك تحديثات الطقس المباشرة، لكن يمكنني مساعدتك في اختيار الجولة." : "I don't have live weather updates, but I can still help you choose and enquire about an experience.";
  if (/\b(joke|funny|haha)\b|😂/.test(q)) return ar ? "يسعدني أن أضيف بعض المرح! 😄 هل نخطط لمغامرة في دبي؟" : "Why did the camel love the desert? It felt right at home! 😄 Now, what kind of Dubai adventure sounds good?";
  return ar
    ? "فهمت عليك. أستطيع مساعدتك في الجولات والأسعار والاستقبال والحجوزات في الإمارات. أخبرني بتفصيل أكثر، أو اذكر اسم المكان أو النشاط الذي تفكر فيه."
    : "Got it. I can help with UAE experiences, starting prices, hotel pickup, tickets and booking enquiries. Tell me a little more about what you have in mind, or mention a place or activity you're interested in.";
}

export default function TourChatbot() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<Lang>("en");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([{ role: "agent", text: "Hi! I'm the Private Desert Safari assistant. What are you in the mood for — a desert adventure, city sightseeing, a cruise, or something else?" }]);
  const [booking, setBooking] = useState<Booking | null>(null);
  const [whatsAppReady, setWhatsAppReady] = useState(false);
  const ar = lang === "ar";

  useEffect(() => {
    if (!open) return;

    const body = document.body;
    const html = document.documentElement;
    const scrollY = window.scrollY;
    const previous = {
      bodyPosition: body.style.position,
      bodyTop: body.style.top,
      bodyLeft: body.style.left,
      bodyRight: body.style.right,
      bodyWidth: body.style.width,
      bodyOverflow: body.style.overflow,
      htmlOverflow: html.style.overflow,
      htmlOverscroll: html.style.overscrollBehavior,
    };

    // Lock the document in place; overflow:hidden alone is unreliable on iOS Safari.
    html.style.overflow = "hidden";
    html.style.overscrollBehavior = "none";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    body.style.overflow = "hidden";

    const stopBackgroundTouch = (event: TouchEvent) => {
      const target = event.target;
      if (!(target instanceof Element) || !target.closest(".sp-chat-window")) event.preventDefault();
    };
    const stopBackgroundWheel = (event: WheelEvent) => {
      const target = event.target;
      if (!(target instanceof Element) || !target.closest(".sp-chat-window")) event.preventDefault();
    };
    document.addEventListener("touchmove", stopBackgroundTouch, { passive: false, capture: true });
    document.addEventListener("wheel", stopBackgroundWheel, { passive: false, capture: true });

    return () => {
      document.removeEventListener("touchmove", stopBackgroundTouch, true);
      document.removeEventListener("wheel", stopBackgroundWheel, true);
      body.style.position = previous.bodyPosition;
      body.style.top = previous.bodyTop;
      body.style.left = previous.bodyLeft;
      body.style.right = previous.bodyRight;
      body.style.width = previous.bodyWidth;
      body.style.overflow = previous.bodyOverflow;
      html.style.overflow = previous.htmlOverflow;
      html.style.overscrollBehavior = previous.htmlOverscroll;
      window.scrollTo(0, scrollY);
    };
  }, [open]);

  const bookingSummary = useMemo(() => {
    if (!booking) return "";
    const t = tours[booking.tourIndex];
    return [
      "Hello Private Desert Safari, I'd like to enquire about " + t[0] + ".",
      "Preferred date: " + booking.date,
      "Guests: " + booking.guests,
      "Pickup location: " + booking.pickup,
      "Name: " + booking.name,
      "Contact number: " + booking.phone,
      "Please confirm availability, pickup coverage and final price."
    ].join("\n");
  }, [booking]);

  function agent(text: string) { setMessages(m => [...m, { role: "agent", text }]); }

  function handleSend(value = input) {
    const raw = value.trim();
    if (!raw) return;
    const q = clean(raw);
    setMessages(m => [...m, { role: "user", text: raw }]);
    setInput("");
    setWhatsAppReady(false);

    if (booking && booking.step !== "offer" && booking.step !== "confirm") {
      const next = { ...booking };
      if (booking.step === "date") { next.date = raw; next.step = "guests"; agent(ar ? "كم عدد الأشخاص؟" : "Lovely. How many guests will be joining?"); }
      else if (booking.step === "guests") { next.guests = raw; next.step = "pickup"; agent(ar ? "من أي فندق أو منطقة تحتاج الاستقبال؟ وإذا لا تحتاج استقبال، اكتب لا." : "Which hotel or area should we pick you up from? If you don't need pickup, just say 'No pickup'."); }
      else if (booking.step === "pickup") { next.pickup = raw; next.step = "name"; agent(ar ? "ما الاسم الذي أضيفه إلى طلبك؟" : "Thanks. What name should I put on the enquiry?"); }
      else if (booking.step === "name") { next.name = raw; next.step = "phone"; agent(ar ? "ما رقم واتساب للتواصل؟" : "And what's the best WhatsApp number to reach you on?"); }
      else if (booking.step === "phone") { next.phone = raw; next.step = "confirm"; setWhatsAppReady(true); agent(ar ? "تم تجهيز طلبك. راجع التفاصيل أدناه، ثم اضغط إرسال عبر واتساب ليتحقق الفريق من التوفر والسعر النهائي." : "Perfect — I've put your enquiry together. Please review the details below, then tap the WhatsApp button to send it to our team. They'll confirm availability and the final price."); }
      setBooking(next);
      return;
    }

    const tourIndex = findTour(raw);
    const bookingIntent = /\b(book|booking|reserve|reservation|want to go|i want|let'?s book)\b|حجز|احجز/.test(q);
    if (booking && booking.step === "offer") {
      if (isYes(q)) {
        setBooking({ ...booking, step: "date" });
        agent(ar ? "ممتاز! ما التاريخ المفضل للرحلة؟" : "Great! What date would you like to go? (For example: 24 December)"); return;
      }
      if (isNo(q)) { setBooking(null); agent(ar ? "لا مشكلة. هل تريد معرفة شيء آخر عن الرحلات؟" : "No problem at all. Is there anything else you'd like to know about our experiences?"); return; }
    }
    if (tourIndex >= 0) {
      const t = tours[tourIndex];
      if (bookingIntent) {
        setBooking({ tourIndex, step: "date", date: "", guests: "", pickup: "", name: "", phone: "" });
        agent((ar ? "اختيار رائع! " : "Great choice! ") + t[0] + " — " + t[2] + (ar ? " السعر المبدئي AED " : " The listed starting rate is AED ") + t[1] + (ar ? ". ما التاريخ المفضل؟" : ". What date would you prefer?"));
      } else {
        setBooking({ tourIndex, step: "offer", date: "", guests: "", pickup: "", name: "", phone: "" });
        agent((ar ? "بالطبع! " : "Absolutely. ") + t[0] + " — " + t[2] + (ar ? " السعر المبدئي AED " : " The listed starting rate is AED ") + t[1] + (ar ? ". هل ترغب أن أساعدك في طلب الحجز؟" : ". Would you like me to help you make an enquiry?"));
      }
      return;
    }
    if (bookingIntent) {
      agent(ar ? "بكل سرور. ما الجولة أو النشاط الذي تريد حجزه؟ يمكنك وصفه بطريقتك." : "Of course. Which tour or experience would you like to book? You can describe it in your own words.");
      return;
    }
    if (/\b(price|cost|how much|rate|aed|cheap)\b|سعر|كم/.test(q)) {
      agent(ar ? "تبدأ الأسعار المنشورة من AED 69 لرحلة ديرة البحرية وAED 99 لسفاري المساء. ما نوع التجربة التي تبحث عنها؟" : "Our listed starting prices begin at AED 69 for the Deira Creek Cruise and AED 99 for Evening Desert Safari. Which kind of experience are you interested in?");
      return;
    }
    agent(getReply(raw, lang));
  }

  function startWhatsApp() {
    if (!booking || !whatsAppReady) return;
    window.open("https://wa.me/971556595007?text=" + encodeURIComponent(bookingSummary), "_blank", "noopener,noreferrer");
  }

  return <>
    <button className="sp-chat-launcher" type="button" aria-label="Open Private Desert Safari assistant" onClick={() => setOpen(v => !v)}>{open ? "×" : "✦"}</button>
    {open && <section className="sp-chat-window" dir={ar ? "rtl" : "ltr"}>
      <header className="sp-chat-head">
        <div className="sp-chat-brandmark">SP</div>
        <div className="sp-chat-head-copy"><strong>{ar ? "مساعد سمارت بوينت" : "Private Desert Safari Assistant"}</strong><small><i />{ar ? "يسعدني مساعدتك" : "Here to plan your experience"}</small></div>
        <select className="sp-chat-language-select" aria-label="Language" value={lang} onChange={e => setLang(e.target.value as Lang)}><option value="en">EN</option><option value="ar">عربي</option></select>
        <button className="sp-chat-close" type="button" onClick={() => setOpen(false)}>×</button>
      </header>
      <div className="sp-chat-body sp-chat-conversation">
        <div className="sp-chat-welcome"><span className="sp-chat-eyebrow">PRIVATE DESERT SAFARI · UAE</span><h3>{ar ? "دعنا نخطط لرحلتك" : "Let's plan your experience"}</h3><p>{ar ? "تحدث معي بشكل طبيعي، وسأرشدك خطوة بخطوة." : "Just chat naturally. I'll ask a few details and prepare your WhatsApp enquiry."}</p></div>
        {messages.map((m, i) => <div key={i} className={m.role === "user" ? "sp-chat-user-row" : "sp-chat-message"}>{m.role === "agent" && <span className="sp-chat-avatar">SP</span>}<div className={m.role === "user" ? "sp-chat-user-bubble" : "sp-chat-bubble"}>{m.text.split("\n").map((line, j) => <span key={j}>{line}{j < m.text.split("\n").length - 1 ? <br /> : null}</span>)}</div></div>)}
        {messages.length === 1 && <div className="sp-chat-suggestions">{(ar ? ["أريد رحلة سفاري في الصحراء","ما أفضل جولة للعائلة؟","أحتاج استقبال من الفندق"] : ["I'd like a desert safari","What's good for a family?","I need hotel pickup"]).map(s => <button key={s} type="button" onClick={() => handleSend(s)}>{s}</button>)}</div>}
        {booking && <div className="sp-chat-booking-form">
          <strong>{ar ? "طلب الحجز" : "Your enquiry"} · {tours[booking.tourIndex][0]}</strong>
          {booking.step === "offer" && <span className="sp-chat-booking-hint">{ar ? "يمكنني جمع التفاصيل وإرسالها لفريقنا عبر واتساب." : "I can collect a few details and send them to our team on WhatsApp."}</span>}
          {booking.step !== "offer" && <div className="sp-chat-booking-progress">{(["date","guests","pickup","name","phone"] as BookingStep[]).map((step, i) => <span key={step} className={(["date","guests","pickup","name","phone"].indexOf(booking.step) >= i || booking.step === "confirm" ? "is-done" : "")} />)}</div>}
          {whatsAppReady && <div className="sp-chat-booking-summary"><span><b>Tour</b>{tours[booking.tourIndex][0]}</span><span><b>Date</b>{booking.date}</span><span><b>Guests</b>{booking.guests}</span><span><b>Pickup</b>{booking.pickup}</span><span><b>Name</b>{booking.name}</span><span><b>WhatsApp</b>{booking.phone}</span></div>}
          {whatsAppReady && <button className="sp-chat-whatsapp" type="button" onClick={startWhatsApp}>Send enquiry on WhatsApp ↗</button>}
          {booking.step === "offer" && <button className="sp-chat-primary" type="button" onClick={() => { setBooking({ ...booking, step: "date" }); agent(ar ? "ما التاريخ المفضل للرحلة؟" : "What date would you prefer?"); }}>{ar ? "نعم، ابدأ الحجز" : "Yes, let's book"}</button>}
          <button className="sp-chat-text-button" type="button" onClick={() => { setBooking(null); setWhatsAppReady(false); agent(ar ? "تم إلغاء طلب الحجز. كيف يمكنني مساعدتك؟" : "No problem — I've closed that enquiry. What else can I help with?"); }}>{ar ? "إلغاء" : "Cancel enquiry"}</button>
        </div>}
      </div>
      <form className="sp-chat-composer" onSubmit={(e: FormEvent) => { e.preventDefault(); handleSend(); }}>
        <input aria-label="Ask a question" value={input} onChange={e => setInput(e.target.value)} placeholder={ar ? "اكتب رسالتك هنا..." : "Type your message..."} />
        <button type="submit" disabled={!input.trim()} aria-label="Send">➤</button>
      </form>
      <footer className="sp-chat-footer"><span>PRIVATE DESERT SAFARI</span><span>Dubai · UAE</span></footer>
    </section>}
  </>;
}
