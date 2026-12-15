"use client";

import { FormEvent, useMemo, useState } from "react";

type Lang = "en" | "ar";
type Tour = { id: string; category: string; name: string; price: number; arCategory: string; arName: string; note: string; arNote: string };
const tours: Tour[] = [
  { id:"evening", category:"Desert Safari", name:"Evening Desert Safari", price:99, arCategory:"رحلات السفاري الصحراوية", arName:"رحلة سفاري مسائية في الصحراء", note:"Lahbab red dunes, dune bashing, camel ride, BBQ dinner and live entertainment.", arNote:"كثبان لهباب الحمراء، قيادة على الكثبان، ركوب الجمال، عشاء شواء وعروض ترفيهية." },
  { id:"morning", category:"Desert Safari", name:"Morning Desert Safari", price:139, arCategory:"رحلات السفاري الصحراوية", arName:"رحلة سفاري صباحية", note:"A refreshing morning desert experience with 4x4 pickup.", arNote:"تجربة صباحية مميزة في الصحراء مع خدمة النقل بسيارة دفع رباعي." },
  { id:"overnight", category:"Desert Safari", name:"Overnight Desert Safari", price:299, arCategory:"رحلات السفاري الصحراوية", arName:"سفاري صحراوي مع مبيت", note:"Enjoy the desert after sunset and spend the night under the stars.", arNote:"استمتع بالصحراء بعد الغروب واقضِ ليلة تحت النجوم." },
  { id:"hummer", category:"Desert Safari", name:"Hummer H2 Desert Safari", price:250, arCategory:"رحلات السفاري الصحراوية", arName:"سفاري صحراوي بسيارة هامر H2", note:"Explore the desert in a powerful Hummer H2.", arNote:"استكشف الصحراء بسيارة هامر H2 القوية." },
  { id:"quad", category:"Adventure Rides", name:"Quad Bike & Raptor 700CC", price:140, arCategory:"أنشطة المغامرات", arName:"دراجات رباعية ورابتور 700 سي سي", note:"Ride across open desert terrain with safety gear and a guide.", arNote:"انطلق في الصحراء مع معدات السلامة ومرافقة مرشد." },
  { id:"buggy", category:"Adventure Rides", name:"Can-Am Maverick X3 Dune Buggy", price:750, arCategory:"أنشطة المغامرات", arName:"عربة كان-آم مافريك X3 الصحراوية", note:"Drive a powerful Can-Am buggy over the dunes.", arNote:"قد عربة كان-آم القوية فوق الكثبان الرملية." },
  { id:"dubai", category:"City Tours", name:"Dubai City Tour", price:119, arCategory:"الجولات السياحية", arName:"جولة سياحية في دبي", note:"Discover Dubai landmarks and popular city highlights.", arNote:"اكتشف معالم دبي وأشهر الوجهات السياحية في المدينة." },
  { id:"abudhabi", category:"City Tours", name:"Abu Dhabi City Tour", price:119, arCategory:"الجولات السياحية", arName:"جولة سياحية في أبوظبي", note:"Explore Abu Dhabi highlights and cultural attractions.", arNote:"استكشف أبرز معالم أبوظبي ووجهاتها الثقافية." },
  { id:"hatta", category:"City Tours", name:"Hatta Mountain & Dam Tour", price:180, arCategory:"الجولات السياحية", arName:"جولة جبال وسد حتا", note:"Enjoy mountain scenery and the Hatta Dam area.", arNote:"استمتع بالمناظر الجبلية ومنطقة سد حتا." },
  { id:"fujairah", category:"City Tours", name:"Fujairah East Coast Tour", price:180, arCategory:"الجولات السياحية", arName:"جولة الساحل الشرقي والفجيرة", note:"Visit the UAE's scenic east coast.", arNote:"زر الساحل الشرقي الجميل في دولة الإمارات." },
  { id:"marina", category:"Cruise & Tickets", name:"Dubai Marina Dhow Cruise", price:119, arCategory:"الرحلات البحرية والتذاكر", arName:"رحلة عشاء بحرية في مرسى دبي", note:"Enjoy a dhow cruise dinner along Dubai Marina.", arNote:"استمتع برحلة عشاء على متن الداو في مرسى دبي." },
  { id:"deira", category:"Cruise & Tickets", name:"Deira Creek Dhow Cruise", price:69, arCategory:"الرحلات البحرية والتذاكر", arName:"رحلة بحرية في خور ديرة", note:"A traditional dhow cruise experience at Deira Creek.", arNote:"تجربة رحلة بحرية تقليدية في خور ديرة." },
  { id:"tickets", category:"Cruise & Tickets", name:"Theme Park & Attraction Tickets", price:65, arCategory:"الرحلات البحرية والتذاكر", arName:"تذاكر المدن الترفيهية والمعالم", note:"Ask us about Ferrari World, Yas Waterworld and other UAE attractions.", arNote:"اسألنا عن عالم فيراري وياس ووتر وورلد وغيرها من الوجهات في الإمارات." }
];

const words = {
  en: {
    title:"Smart Point Assistant", status:"Dubai tours • Online now", hello:"Welcome to Smart Point Tourism! Let's plan your Dubai experience. First, tell us a little about yourself.",
    name:"Your name", phone:"Your phone number", language:"Choose your language", english:"English", arabic:"العربية", start:"Start chatting",
    choose:"Thanks! What kind of experience are you looking for?", categories:["Desert Safari","Adventure Rides","City Tours","Cruise & Tickets"], all:"All packages",
    interested:"Great choice! Would you like to book this tour?", yes:"Yes, I'm interested", no:"Choose another tour",
    booking:"Your selected tour", price:"Starting from", book:"Book on WhatsApp", change:"Select another package",
    disclaimer:"Prices are starting rates in AED and may vary by date, availability and selected options.",
    close:"Close chat", launcher:"Open tour assistant", phoneError:"Please enter a valid phone number."
  },
  ar: {
    title:"مساعد سمارت بوينت", status:"جولات دبي • متصل الآن", hello:"مرحباً بك في سمارت بوينت للسياحة! دعنا نخطط لرحلتك في دبي. أخبرنا أولاً ببعض المعلومات عنك.",
    name:"اسمك", phone:"رقم هاتفك", language:"اختر لغتك", english:"English", arabic:"العربية", start:"ابدأ المحادثة",
    choose:"شكراً لك! ما نوع التجربة التي تبحث عنها؟", categories:["رحلات السفاري الصحراوية","أنشطة المغامرات","الجولات السياحية","الرحلات البحرية والتذاكر"], all:"كل الباقات",
    interested:"اختيار رائع! هل ترغب في حجز هذه الجولة؟", yes:"نعم، أنا مهتم", no:"اختر جولة أخرى",
    booking:"الجولة المختارة", price:"يبدأ السعر من", book:"احجز عبر واتساب", change:"اختر باقة أخرى",
    disclaimer:"الأسعار المبدئية بالدرهم الإماراتي وقد تختلف حسب التاريخ والتوفر والخيارات المحددة.",
    close:"إغلاق المحادثة", launcher:"افتح مساعد الجولات", phoneError:"يرجى إدخال رقم هاتف صحيح."
  }
};

export default function TourChatbot() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<Lang>("en");
  const [stage, setStage] = useState<"lead"|"category"|"tour"|"interest">("lead");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string|null>(null);
  const [selected, setSelected] = useState<Tour|null>(null);
  const [phoneError, setPhoneError] = useState(false);
  const t = words[lang];
  const filtered = useMemo(() => selectedCategory ? tours.filter(x => x.category === selectedCategory) : tours, [selectedCategory]);
  const rtl = lang === "ar";

  function start(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (phone.replace(/[^0-9]/g, "").length < 7) { setPhoneError(true); return; }
    setPhoneError(false);
    setStage("category");
  }
  function chooseTour(tour: Tour) { setSelected(tour); setStage("interest"); }
  function whatsapp() {
    if (!selected) return;
    const tourName = rtl ? selected.arName : selected.name;
    const message = [
      rtl ? "مرحباً، أود حجز الجولة التالية:" : "Hello, I would like to book this tour:",
      (rtl ? "الاسم: " : "Name: ") + name,
      (rtl ? "رقم الهاتف: " : "Phone: ") + phone,
      (rtl ? "الجولة: " : "Tour: ") + tourName,
      (rtl ? "السعر المبدئي: " : "Starting price: ") + "AED " + selected.price,
      rtl ? "يرجى تأكيد التوفر والتفاصيل." : "Please confirm availability and details."
    ].join("\n");
    window.open("https://wa.me/971504647655?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
  }
  return <>
    <button className="sp-chat-launcher" type="button" aria-label={t.launcher} onClick={() => setOpen(v => !v)}>{open ? "×" : "☏"}</button>
    {open && <section className="sp-chat-window" dir={rtl ? "rtl" : "ltr"} aria-label={t.title}>
      <header className="sp-chat-head">
        <div><strong>{t.title}</strong><small>{t.status}</small></div>
        <button className="sp-chat-close" type="button" aria-label={t.close} onClick={() => setOpen(false)}>×</button>
      </header>
      <div className="sp-chat-body">
        {stage === "lead" && <>
          <p className="sp-chat-intro">{t.hello}</p>
          <form onSubmit={start}>
            <div className="sp-chat-field"><label className="sp-chat-label" htmlFor="sp-name">{t.name}</label><input className="sp-chat-input" id="sp-name" value={name} onChange={e=>setName(e.target.value)} autoComplete="name" required /></div>
            <div className="sp-chat-field"><label className="sp-chat-label" htmlFor="sp-phone">{t.phone}</label><input className="sp-chat-input" id="sp-phone" type="tel" value={phone} onChange={e=>setPhone(e.target.value)} autoComplete="tel" required /></div>
            <div className="sp-chat-field"><span className="sp-chat-label">{t.language}</span><div className="sp-chat-langs">
              <button type="button" className="sp-chat-option" onClick={()=>setLang("en")}>English</button>
              <button type="button" className="sp-chat-option" onClick={()=>setLang("ar")}>العربية</button>
            </div></div>
            {phoneError && <p className="sp-chat-muted">{t.phoneError}</p>}
            <button className="sp-chat-primary" type="submit">{t.start}</button>
          </form>
        </>}
        {stage === "category" && <>
          <div className="sp-chat-bubble">{t.choose}</div>
          <div className="sp-chat-options">
            {tours.filter((x,i,a)=>a.findIndex(y=>y.category===x.category)===i).map((tour,index)=><button key={tour.category} type="button" className="sp-chat-option" onClick={()=>{setSelectedCategory(tour.category);setStage("tour");}}>{rtl ? t.categories[index] : tour.category}</button>)}
            <button type="button" className="sp-chat-option" onClick={()=>{setSelectedCategory(null);setStage("tour");}}>{t.all}</button>
          </div>
        </>}
        {stage === "tour" && <>
          <div className="sp-chat-bubble">{t.choose}</div>
          <div className="sp-chat-options">
            {filtered.map(tour=><button key={tour.id} type="button" className="sp-chat-option" onClick={()=>chooseTour(tour)}>
              {rtl ? tour.arName : tour.name}<small>{t.price} AED {tour.price}</small>
            </button>)}
          </div>
          <button type="button" className="sp-chat-muted" onClick={()=>setStage("category")}>{t.change}</button>
        </>}
        {stage === "interest" && selected && <>
          <div className="sp-chat-bubble">{rtl ? selected.arName : selected.name}</div>
          <div className="sp-chat-summary">
            <strong>{t.booking}: </strong>{rtl ? selected.arName : selected.name}<br />
            <strong>{t.price}: </strong>AED {selected.price}<br />
            {rtl ? selected.arNote : selected.note}
          </div>
          <div className="sp-chat-bubble">{t.interested}</div>
          <button className="sp-chat-primary" type="button" onClick={whatsapp}>{t.yes}</button>
          <button className="sp-chat-option" type="button" onClick={()=>{setSelected(null);setStage("category");}}>{t.no}</button>
          <p className="sp-chat-muted">{t.disclaimer}</p>
        </>}
      </div>
    </section>}
  </>;
}
