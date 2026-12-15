"use client";

import { FormEvent, useMemo, useState } from "react";

type Lang = "en" | "ar";
type Stage = "intro" | "lead" | "category" | "tour" | "interest" | "booking";
type Tour = { id: string; category: string; name: string; price: number; arCategory: string; arName: string; note: string; arNote: string };
const tours: Tour[] = [
  { id:"evening", category:"Desert Safari", name:"Evening Desert Safari", price:99, arCategory:"رحلات السفاري الصحراوية", arName:"رحلة سفاري مسائية في الصحراء", note:"Lahbab red dunes, dune bashing, camel ride, BBQ dinner and live entertainment.", arNote:"كثبان لهباب الحمراء، قيادة على الكثبان، ركوب الجمال، عشاء شواء وعروض ترفيهية." },
  { id:"morning", category:"Desert Safari", name:"Morning Desert Safari", price:139, arCategory:"رحلات السفاري الصحراوية", arName:"رحلة سفاري صباحية", note:"A refreshing morning desert experience with 4x4 pickup.", arNote:"تجربة صباحية مميزة في الصحراء مع خدمة النقل بسيارة دفع رباعي." },
  { id:"overnight", category:"Desert Safari", name:"Overnight Desert Safari", price:299, arCategory:"Desert Safari", arName:"سفاري صحراوي مع مبيت", note:"Enjoy the desert after sunset and spend the night under the stars.", arNote:"استمتع بالصحراء بعد الغروب واقضِ ليلة تحت النجوم." },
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
    title:"Smart Point Assistant", status:"Tour planning • Online", welcome:"Welcome to Smart Point Tourism", hello:"I can help you find the right UAE experience. Before we begin, please share your contact details and preferred language.",
    name:"Full name", phone:"WhatsApp / phone number", language:"Chat language", english:"English", arabic:"العربية", start:"Start conversation",
    choose:"What kind of experience would you like to explore?", categories:["Desert Safari","Adventure Rides","City Tours","Cruise & Tickets"], categoryHints:["Discover the desert","Thrilling outdoor rides","Explore the UAE","Cruises & attractions"], all:"View all experiences",
    select:"Choose a package to see its details.", interested:"Would you like to proceed with this experience?", yes:"Yes, I'm interested", no:"Explore other packages",
    booking:"Your selected experience", price:"From", book:"Continue on WhatsApp", change:"Choose another package",
    disclaimer:"Prices are starting rates in AED per person or activity, where applicable. Final price and availability are confirmed by our team.",
    close:"Close assistant", launcher:"Open Smart Point tour assistant", phoneError:"Please enter a valid phone number.", back:"Back to categories", secure:"Your details are used only to assist with your enquiry.",
    next:"Continue", selected:"Selected package", greeting:"Hello"
  },
  ar: {
    title:"مساعد سمارت بوينت", status:"تخطيط الرحلات • متصل", welcome:"مرحباً بك في سمارت بوينت للسياحة", hello:"يسعدني مساعدتك في اختيار تجربة مميزة في الإمارات. قبل أن نبدأ، يرجى إدخال بيانات التواصل واختيار اللغة.",
    name:"الاسم الكامل", phone:"رقم الهاتف أو واتساب", language:"لغة المحادثة", english:"English", arabic:"العربية", start:"ابدأ المحادثة",
    choose:"ما نوع التجربة التي ترغب في استكشافها؟", categories:["رحلات السفاري الصحراوية","أنشطة المغامرات","الجولات السياحية","الرحلات البحرية والتذاكر"], categoryHints:["اكتشف سحر الصحراء","مغامرات وأنشطة مشوقة","استكشف الإمارات","رحلات بحرية ووجهات ترفيهية"], all:"عرض جميع التجارب",
    select:"اختر باقة لعرض التفاصيل.", interested:"هل ترغب في متابعة حجز هذه التجربة؟", yes:"نعم، أنا مهتم", no:"استكشف باقات أخرى",
    booking:"التجربة المختارة", price:"يبدأ من", book:"المتابعة عبر واتساب", change:"اختر باقة أخرى",
    disclaimer:"الأسعار المذكورة أسعار تبدأ من المبلغ الموضح بالدرهم، وقد تختلف حسب النشاط والتاريخ. سيؤكد فريقنا السعر النهائي والتوفر.",
    close:"إغلاق المساعد", launcher:"افتح مساعد سمارت بوينت", phoneError:"يرجى إدخال رقم هاتف صحيح.", back:"العودة إلى التصنيفات", secure:"تُستخدم بياناتك فقط للمساعدة في طلبك.",
    next:"متابعة", selected:"الباقة المختارة", greeting:"مرحباً"
  }
};

const categories = ["Desert Safari", "Adventure Rides", "City Tours", "Cruise & Tickets"];

export default function TourChatbot() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<Lang>("en");
  const [stage, setStage] = useState<Stage>("intro");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string|null>(null);
  const [selected, setSelected] = useState<Tour|null>(null);
  const [phoneError, setPhoneError] = useState(false);
  const t = words[lang];
  const rtl = lang === "ar";
  const filtered = useMemo(() => selectedCategory ? tours.filter(x => x.category === selectedCategory) : tours, [selectedCategory]);
  const progress = stage === "intro" ? 0 : stage === "lead" ? 1 : stage === "category" ? 2 : stage === "tour" ? 3 : 4;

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
      rtl ? "مرحباً، أود الاستفسار وحجز الجولة التالية:" : "Hello, I would like to enquire about booking this experience:",
      (rtl ? "الاسم: " : "Name: ") + name,
      (rtl ? "رقم الهاتف: " : "Phone: ") + phone,
      (rtl ? "الجولة: " : "Experience: ") + tourName,
      (rtl ? "السعر المبدئي: " : "Starting price: ") + "AED " + selected.price,
      rtl ? "يرجى تأكيد التوفر والسعر النهائي والتفاصيل." : "Please confirm availability, final pricing and details."
    ].join("\n");
    window.open("https://wa.me/971504647655?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
  }

  return <>
    <button className="sp-chat-launcher" type="button" aria-label={t.launcher} aria-expanded={open} onClick={() => setOpen(v => !v)}>
      {open ? <span aria-hidden="true">×</span> : <><span className="sp-launcher-icon" aria-hidden="true">✦</span><span className="sp-launcher-dot" /></>}
    </button>
    {open && <section className="sp-chat-window" dir={rtl ? "rtl" : "ltr"} aria-label={t.title}>
      <header className="sp-chat-head">
        <div className="sp-chat-brandmark" aria-hidden="true">SP</div>
        <div className="sp-chat-head-copy"><strong>{t.title}</strong><small><i />{t.status}</small></div>
        <button className="sp-chat-close" type="button" aria-label={t.close} onClick={() => setOpen(false)}>×</button>
      </header>
      <div className="sp-chat-progress" aria-label={`Step ${progress} of 4`}>
        {[1,2,3,4].map(n=><span key={n} className={n <= progress ? "is-active" : ""} />)}
      </div>
      <div className="sp-chat-body">
        {stage === "intro" && <>
          <div className="sp-chat-welcome sp-chat-intro">
            <span className="sp-chat-eyebrow">SMART POINT TOURISM</span>
            <h3>{t.welcome}</h3>
            <p>{rtl ? "اكتشف أفضل التجارب والجولات في الإمارات. اختر لغتك وسنساعدك في العثور على الرحلة المناسبة." : "Discover memorable UAE experiences. Choose your language and let us help you find the right tour."}</p>
          </div>
          <div className="sp-chat-langs sp-chat-intro-langs">
            <button type="button" className={`sp-chat-lang ${lang==="en"?"is-selected":""}`} aria-pressed={lang==="en"} onClick={()=>setLang("en")}>English</button>
            <button type="button" className={`sp-chat-lang ${lang==="ar"?"is-selected":""}`} aria-pressed={lang==="ar"} onClick={()=>setLang("ar")}>العربية</button>
          </div>
          <button className="sp-chat-primary" type="button" onClick={()=>setStage("lead")}>{rtl ? "ابدأ التخطيط" : "Start planning"}<span aria-hidden="true">→</span></button>
          <p className="sp-chat-privacy">✦ {rtl ? "مساعدك السياحي في دبي والإمارات" : "Your friendly UAE tour planning assistant"}</p>
        </>}
        {stage === "lead" && <>
          <div className="sp-chat-welcome"><span className="sp-chat-eyebrow">SMART POINT TOURISM</span><h3>{t.welcome}</h3><p>{t.hello}</p></div>
          <form onSubmit={start} className="sp-chat-form">
            <div className="sp-chat-field"><label className="sp-chat-label" htmlFor="sp-name">{t.name}</label><input className="sp-chat-input" id="sp-name" value={name} onChange={e=>setName(e.target.value)} autoComplete="name" placeholder={rtl ? "أدخل اسمك" : "Enter your name"} required /></div>
            <div className="sp-chat-field"><label className="sp-chat-label" htmlFor="sp-phone">{t.phone}</label><input className="sp-chat-input" id="sp-phone" type="tel" inputMode="tel" value={phone} onChange={e=>setPhone(e.target.value)} autoComplete="tel" placeholder="+971 5X XXX XXXX" required /></div>
            <div className="sp-chat-field"><span className="sp-chat-label">{t.language}</span><div className="sp-chat-langs">
              <button type="button" className={`sp-chat-lang ${lang==="en"?"is-selected":""}`} aria-pressed={lang==="en"} onClick={()=>setLang("en")}>English</button>
              <button type="button" className={`sp-chat-lang ${lang==="ar"?"is-selected":""}`} aria-pressed={lang==="ar"} onClick={()=>setLang("ar")}>العربية</button>
            </div></div>
            {phoneError && <p className="sp-chat-error" role="alert">{t.phoneError}</p>}
            <button className="sp-chat-primary" type="submit">{t.start}<span aria-hidden="true">→</span></button>
            <p className="sp-chat-privacy">▣ {t.secure}</p>
          </form>
        </>}
        {stage === "category" && <>
          <div className="sp-chat-message"><span className="sp-chat-avatar">SP</span><div className="sp-chat-bubble">{t.greeting} {name.split(" ")[0]}! {t.choose}</div></div>
          <div className="sp-chat-section-label">{rtl ? "استكشف حسب النوع" : "EXPLORE BY CATEGORY"}</div>
          <div className="sp-chat-category-list">
            {categories.map((cat,index)=><button key={cat} type="button" className="sp-chat-category" onClick={()=>{setSelectedCategory(cat);setStage("tour");}}>
              <span className="sp-category-icon" aria-hidden="true">{["⌁","✧","⌖","◉"][index]}</span><span className="sp-category-copy"><strong>{rtl ? t.categories[index] : cat}</strong><small>{t.categoryHints[index]}</small></span><span className="sp-category-arrow" aria-hidden="true">›</span>
            </button>)}
          </div>
          <button type="button" className="sp-chat-text-button" onClick={()=>{setSelectedCategory(null);setStage("tour");}}>{t.all} <span aria-hidden="true">→</span></button>
        </>}
        {stage === "tour" && <>
          <div className="sp-chat-message"><span className="sp-chat-avatar">SP</span><div className="sp-chat-bubble">{t.select}</div></div>
          <div className="sp-chat-section-label">{rtl ? "الباقات المتاحة" : "AVAILABLE EXPERIENCES"}</div>
          <div className="sp-chat-tour-list">
            {filtered.map(tour=><button key={tour.id} type="button" className="sp-chat-tour" onClick={()=>chooseTour(tour)}>
              <span className="sp-tour-copy"><strong>{rtl ? tour.arName : tour.name}</strong><small>{t.price} <b>AED {tour.price}</b></small></span><span className="sp-tour-arrow" aria-hidden="true">›</span>
            </button>)}
          </div>
          <button type="button" className="sp-chat-text-button" onClick={()=>setStage("category")}>{t.back}</button>
        </>}
        {stage === "interest" && selected && <>
          <div className="sp-chat-message"><span className="sp-chat-avatar">SP</span><div className="sp-chat-bubble">{rtl ? selected.arName : selected.name}</div></div>
          <div className="sp-chat-detail-card">
            <span className="sp-chat-detail-kicker">{t.selected}</span>
            <h3>{rtl ? selected.arName : selected.name}</h3>
            <p>{rtl ? selected.arNote : selected.note}</p>
            <div className="sp-chat-price-row"><span>{t.price}</span><strong>AED {selected.price}<small> / {rtl ? "ابتداءً من" : "starting rate"}</small></strong></div>
          </div>
          <div className="sp-chat-message"><span className="sp-chat-avatar">SP</span><div className="sp-chat-bubble">{t.interested}</div></div>
          <button className="sp-chat-primary" type="button" onClick={()=>setStage("booking")}>{t.yes}<span aria-hidden="true">→</span></button>
          <button className="sp-chat-secondary" type="button" onClick={()=>{setSelected(null);setStage("category");}}>{t.no}</button>
          <p className="sp-chat-disclaimer">{t.disclaimer}</p>
        </>}
        {stage === "booking" && selected && <>
          <div className="sp-chat-message"><span className="sp-chat-avatar">SP</span><div className="sp-chat-bubble">{rtl ? "رائع! سنساعدك في إكمال طلبك." : "Excellent! Let's take the next step with our booking team."}</div></div>
          <div className="sp-chat-detail-card sp-chat-booking-card">
            <span className="sp-chat-detail-kicker">{t.booking}</span>
            <h3>{rtl ? selected.arName : selected.name}</h3>
            <div className="sp-chat-price-row"><span>{t.price}</span><strong>AED {selected.price}</strong></div>
            <div className="sp-chat-customer"><span>{rtl ? "الاسم" : "Name"}</span><strong>{name}</strong><span>{rtl ? "رقم التواصل" : "Contact"}</span><strong>{phone}</strong></div>
          </div>
          <button className="sp-chat-whatsapp" type="button" onClick={whatsapp}><span aria-hidden="true">◉</span>{t.book}<span aria-hidden="true">↗</span></button>
          <button type="button" className="sp-chat-text-button" onClick={()=>setStage("tour")}>{t.change}</button>
          <p className="sp-chat-disclaimer">{t.disclaimer}</p>
        </>}
      </div>
      <footer className="sp-chat-footer"><span>SMART POINT TOURISM</span><span>Dubai · UAE</span></footer>
    </section>}
  </>;
}
