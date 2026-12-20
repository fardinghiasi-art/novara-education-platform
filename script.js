(() => {
  "use strict";
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const picker = document.getElementById("language");
  if (!picker) return;

  const translations = {
    en: {
      nav: ["About", "Learning Hub", "Global Learning", "Publications", "Founder", "VISANO", "Contact"],
      topline: ["EDUCATION WITHOUT BOUNDARIES", "LEARN BEYOND LIMITS"],
      heroEyebrow: "01 — LEARNING WITHOUT BOUNDARIES",
      heroTitle: "Your next chapter<br><em>starts here.</em>",
      heroText: "Begin with Foundation English Module 01: ten guided learning units with vocabulary, model language, practice and independent tasks. Explore a growing educational platform built for accessible learning — wherever you are.",
      heroButton: "Enter the Learning Hub ",
      heroNote: "KNOWLEDGE · POSSIBILITY · FUTURE",
      heroFoot: "EDUCATION WITHOUT BOUNDARIES. OPPORTUNITY WITHOUT LIMITS.",
      aboutEyebrow: "02 — THE NOVARA APPROACH",
      aboutTitle: "Learning should open doors — <em>not create walls.</em>",
      aboutP1: "NOVARA is an independent educational initiative founded by Fardin Ghiasi. It is being developed as a home for accessible learning programs, original publications and practical educational projects.",
      aboutP2: "With an Afghanistan-aware perspective and an international outlook, NOVARA aims to connect clear learning pathways with the confidence and skills people use in everyday life.",
      programsEyebrow: "03 — LEARNING PROGRAMS",
      programsTitle: "A place to begin.<br><em>A path to become.</em>",
      programsIntro: "Start with the Foundation English pilot, currently available as ten guided units. Other learning pathways are clearly marked as in development or planned and will open when ready.",
      cards: [
        ["01 / AVAILABLE COURSE","Foundation English — Module 01","A ten-unit beginner pilot with vocabulary, model language, guided practice and independent tasks.","OPEN THE PILOT"],
        ["02 / LEARNING","Foundational Education","Learning resources designed to support essential knowledge, confidence and progression from the first steps onward.","CONTENT IN DEVELOPMENT"],
        ["03 / PROFESSIONAL","Skills & Growth","Future learning experiences focused on communication, personal development and practical skills.","PLANNED"],
        ["04 / COMMUNITY","Educational Projects","Collaborative activities and initiatives that encourage participation, ideas and learning beyond the classroom.","PLANNED"]
      ],
      libraryEyebrow: "04 — NOVARA PUBLICATIONS",
      libraryTitle: "Ideas worth learning.<br><em>Knowledge worth sharing.</em>",
      libraryText: "NOVARA is developing original student books, workbooks and practical learning materials. Publication information and sample resources will be added here as editions are finalized.",
      publicationNote: "FEATURED PROJECT · ENGLISH LEARNING",
      bookSub: "THE ART OF SPEAKING, THINKING & COMMUNICATING",
      bookStatus: "STUDENT BOOK PROJECT",
      founderEyebrow: "05 — LEADERSHIP",
      founderTitle: "Built with purpose.<br><em>Led by a love of learning.</em>",
      founderRole: "Educator · Educational Development Advocate · Founder of NOVARA",
      founderParagraphs: ["Fardin Ghiasi is an Afghan English-language educator and educational content developer whose work centres on language learning, communication and practical educational resources. His professional experience has included classroom teaching, learning-material development and supporting students in building confidence through communication and participation.", "He founded NOVARA as an independent, emerging educational initiative with an international outlook and a commitment to accessible learning. The project is being developed in stages, beginning with practical English learning and multilingual access in English, Dari and Pashto."],
      founderPrinciple: "“My ambition is to continue learning, contribute to my country, and help create educational opportunities for those who have been left behind.”",
      contactEyebrow: "06 — START A CONVERSATION",
      contactTitle: "Let's make room for <em>what's next.</em>",
      contactText: "Interested in learning with NOVARA, exploring a collaboration or sharing an educational idea? We welcome thoughtful enquiries and future partnerships.",
      contactNote: "Official contact channels will be published here once they are verified.",
      footerRights: "NOVARA. All rights reserved.",
      backTop: "Back to top ↑"
    },
    fa: {
      nav: ["درباره ما","مرکز آموزش","یادگیری جهانی","انتشارات","بنیان‌گذار","ویزانو","تماس"],
      topline: ["آموزش بدون مرز","فراتر از محدودیت‌ها بیاموزید"],
      heroEyebrow: "۰۱ — یادگیری بدون مرز",
      heroTitle: "فصل تازه زندگی آموزشی شما<br><em>از اینجا آغاز می‌شود.</em>",
      heroText: "یادگیری را با ماژول اول انگلیسی بنیادی آغاز کنید؛ ده واحد آموزشی همراه با واژگان، نمونه زبان، تمرین و تکالیف مستقل. نووارا برای دسترسی آسان به آموزش در حال توسعه است.",
      heroButton: "ورود به مرکز آموزش ",
      heroNote: "دانش · فرصت · آینده",
      heroFoot: "آموزش بدون مرز؛ فرصت بدون محدودیت.",
      aboutEyebrow: "۰۲ — رویکرد نووارا",
      aboutTitle: "یادگیری باید درها را بگشاید، <em>نه دیوارها را.</em>",
      aboutP1: "نووارا یک ابتکار آموزشی مستقل است که توسط فردین غیاثی بنیان‌گذاری شده است. این مجموعه با هدف فراهم‌سازی برنامه‌های آموزشی دسترس‌پذیر، انتشارات اصیل و پروژه‌های کاربردی آموزشی در حال توسعه است.",
      aboutP2: "نووارا با درنظرداشت واقعیت‌های افغانستان و نگاهی جهانی، می‌کوشد مسیرهای روشن یادگیری را با اعتمادبه‌نفس و مهارت‌های مورد نیاز زندگی روزمره پیوند دهد.",
      programsEyebrow: "۰۳ — برنامه‌های آموزشی",
      programsTitle: "نقطه‌ای برای آغاز؛<br><em>مسیرى برای رشد.</em>",
      programsIntro: "یادگیری را با دورهٔ آزمایشی انگلیسی بنیادی آغاز کنید که اکنون در قالب ده واحد آموزشی در دسترس است. مسیرهای دیگر تا زمان آماده‌شدن، به‌روشنی در حال توسعه یا برنامه‌ریزی‌شده معرفی می‌شوند.",
      cards: [
        ["۰۱ / دوره موجود","انگلیسی بنیادی — ماژول اول","یک دوره آزمایشی ده‌واحدی برای مبتدیان، همراه با واژگان، نمونه زبان، تمرین هدایت‌شده و تکالیف مستقل.","مشاهده دوره"],
        ["۰۲ / یادگیری","آموزش‌های بنیادی","منابع آموزشی برای تقویت دانش اساسی، اعتمادبه‌نفس و پیشرفت از نخستین گام‌ها.","محتوا در حال آماده‌سازی"],
        ["۰۳ / حرفه‌ای","مهارت‌ها و رشد","تجربه‌های آموزشی آینده با تمرکز بر ارتباطات، رشد فردی و مهارت‌های کاربردی.","در برنامه آینده"],
        ["۰۴ / جامعه","پروژه‌های آموزشی","فعالیت‌ها و ابتکارهای مشترک برای تشویق مشارکت، خلاقیت و یادگیری فراتر از صنف.","در برنامه آینده"]
      ],
      libraryEyebrow: "۰۴ — انتشارات نووارا",
      libraryTitle: "اندیشه‌هایی برای آموختن؛<br><em>دانشی برای شریک‌ساختن.</em>",
      libraryText: "نووارا در حال توسعه کتاب‌های درسی، کتاب‌های تمرین و منابع کاربردی آموزشی است. اطلاعات نشر و نمونه منابع پس از نهایی‌شدن نسخه‌ها در این بخش افزوده خواهد شد.",
      publicationNote: "پروژه ویژه · آموزش زبان انگلیسی",
      bookSub: "هنر صحبت‌کردن، اندیشیدن و ارتباط برقرارکردن",
      bookStatus: "پروژه کتاب درسی",
      founderEyebrow: "۰۵ — رهبری",
      founderTitle: "با هدفی روشن ساخته شده؛<br><em>با عشق به یادگیری رهبری می‌شود.</em>",
      founderRole: "آموزگار · مدافع توسعه آموزش · بنیان‌گذار نووارا",
      founderParagraphs: ["فردین غیاثی آموزگار زبان انگلیسی و توسعه‌دهنده محتوای آموزشی از افغانستان است. محور کار او آموزش زبان، ارتباطات و تهیه منابع آموزشی کاربردی است. تجربه حرفه‌ای او شامل تدریس در صنف، تهیه مواد آموزشی و حمایت از شاگردان برای تقویت اعتمادبه‌نفس از راه ارتباط و مشارکت بوده است.", "او نووارا را به‌عنوان یک ابتکار آموزشی مستقل و نوظهور با دیدگاه بین‌المللی و تعهد به آموزش دسترس‌پذیر بنیان‌گذاری کرد. این پروژه به‌گونه مرحله‌ای توسعه می‌یابد و با آموزش عملی انگلیسی و دسترسی چندزبانه به انگلیسی، دری و پشتو آغاز شده است."],
      founderPrinciple: "«هدف من ادامه یادگیری، خدمت به کشورم و کمک به ایجاد فرصت‌های آموزشی برای کسانی است که از آن محروم مانده‌اند.»",
      contactEyebrow: "۰۶ — آغاز گفتگو",
      contactTitle: "برای آنچه در پیش است، <em>جایی باز کنیم.</em>",
      contactText: "می‌خواهید با نووارا یاد بگیرید، درباره همکاری گفتگو کنید یا ایده‌ای آموزشی شریک سازید؟ از پیام‌ها و پیشنهادهای سازنده شما استقبال می‌کنیم.",
      contactNote: "راه‌های رسمی تماس پس از تأیید، در همین بخش نشر خواهد شد.",
      footerRights: "نووارا. تمامی حقوق محفوظ است.",
      backTop: "بازگشت به بالا ↑"
    },
    ps: {
      nav: ["زموږ په اړه","د زده‌کړې مرکز","نړیواله زده‌کړه","خپرونې","بنسټګر","ویسانو","اړیکه"],
      topline: ["له پولو پرته زده کړه","له محدودیتونو هاخوا زده کړه"],
      heroEyebrow: "۰۱ — له پولو پرته زده کړه",
      heroTitle: "ستاسو نوی پړاو<br><em>له همدې ځایه پیلېږي.</em>",
      heroText: "د بنسټیزې انګلیسي له لومړي ماډیول څخه پیل وکړئ؛ لس زده‌کړیز واحدونه له لغتونو، بېلګو، تمرینونو او خپلواکو دندو سره. نووارا د اسانه زده‌کړې لپاره په پراختیا کې ده.",
      heroButton: "د زده‌کړې مرکز ته ننوځئ ",
      heroNote: "پوهه · فرصت · راتلونکی",
      heroFoot: "له پولو پرته زده کړه؛ له محدودیتونو پرته فرصتونه.",
      aboutEyebrow: "۰۲ — د نووارا تګلاره",
      aboutTitle: "زده کړه باید دروازې پرانیزي، <em>نه دېوالونه جوړ کړي.</em>",
      aboutP1: "نووارا یو خپلواک ښوونیز نوښت دی چې فردین غیاثي بنسټ ایښی دی. دا نوښت د لاسرسي وړ زده‌کړیزو پروګرامونو، اصلي خپرونو او عملي ښوونیزو پروژو د کور په توګه د پراختیا په حال کې دی.",
      aboutP2: "نووارا د افغانستان شرایط په پام کې نیسي او نړیوال لیدلوری لري؛ موخه یې د زده کړې روښانه لارې له هغو مهارتونو او باور سره نښلول دي چې خلک یې په ورځني ژوند کې کاروي.",
      programsEyebrow: "۰۳ — ښوونیز پروګرامونه",
      programsTitle: "د پیل لپاره یو ځای؛<br><em>د ودې لپاره یوه لار.</em>",
      programsIntro: "د بنسټیزې انګلیسي له ازمایښتي کورس څخه پیل وکړئ چې اوس په لسو لارښوول شویو برخو کې شته. نورې زده‌کړیزې لارې به تر چمتو کېدو پورې د پراختیا یا پلان په حالت کې په روښانه ډول نښه وي.",
      cards: [
        ["۰۱ / شته کورس","بنسټیزه انګلیسي — لومړی ماډیول","د نويو زده‌کوونکو لپاره لس‌برخیزه ازمایښتي دوره، له لغتونو، بېلګو، لارښوول شویو تمرینونو او خپلواکو دندو سره.","کورس پرانیزئ"],
        ["۰۲ / زده کړه","بنسټیزه زده کړه","ښوونیزې سرچینې چې د بنسټیزې پوهې، باور او له لومړنیو ګامونو څخه د پرمختګ ملاتړ کوي.","منځپانګه چمتو کېږي"],
        ["۰۳ / مسلکي","مهارتونه او وده","راتلونکي زده‌کړیز فرصتونه چې پر اړیکو، شخصي پرمختګ او عملي مهارتونو تمرکز لري.","په پلان کې"],
        ["۰۴ / ټولنه","ښوونیزې پروژې","ګډ فعالیتونه او نوښتونه چې ګډون، نظریې او له ټولګي بهر زده کړه هڅوي.","په پلان کې"]
      ],
      libraryEyebrow: "۰۴ — د نووارا خپرونې",
      libraryTitle: "د زده کړې وړ نظریې؛<br><em>د شریکولو وړ پوهه.</em>",
      libraryText: "نووارا د زده‌کوونکو کتابونه، تمریني کتابونه او عملي ښوونیزې سرچینې چمتو کوي. د خپرونو معلومات او بېلګې به د نسخو له وروستي کېدو وروسته دلته خپرې شي.",
      publicationNote: "ځانګړې پروژه · د انګلیسي زده کړه",
      bookSub: "د خبرو، فکر او اړیکو هنر",
      bookStatus: "د زده‌کوونکي کتاب پروژه",
      founderEyebrow: "۰۵ — مشري",
      founderTitle: "د روښانه موخې لپاره جوړ شوی؛<br><em>د زده کړې مینه یې لارښود ده.</em>",
      founderRole: "ښوونکی · د ښوونې او روزنې د پراختیا ملاتړی · د نووارا بنسټګر",
      founderParagraphs: ["فردین غیاثي د افغانستان د انګلیسي ژبې ښوونکی او د ښوونیزو مطالبو جوړوونکی دی. د هغه کار د ژبې زده‌کړې، اړیکو او عملي ښوونیزو سرچینو پر جوړولو متمرکز دی. د هغه مسلکي تجربه په ټولګي کې تدریس، د زده‌کړیزو موادو چمتو کول او د اړیکو او ګډون له لارې د زده‌کوونکو د باور پیاوړتیا رانغاړي.", "هغه نووارا د یوه خپلواک او نوښتګر ښوونیز نوښت په توګه، د نړیوال لید او د لاسرسي وړ زده‌کړې د ژمنې پر بنسټ رامنځته کړ. پروژه په پړاوونو کې پراختیا مومي او د انګلیسي عملي زده‌کړې او په انګلیسي، دري او پښتو ژبو د لاسرسي څخه پیلېږي."],
      founderPrinciple: "«زما موخه دا ده چې زده‌کړې ته دوام ورکړم، خپل هېواد ته ونډه ورکړم او هغو کسانو ته د زده‌کړې فرصتونه رامنځته کولو کې مرسته وکړم چې له دې فرصتونو بې‌برخې پاتې شوي دي.»",
      contactEyebrow: "۰۶ — خبرې پیل کړئ",
      contactTitle: "د راتلونکي لپاره <em>ځای جوړ کړو.</em>",
      contactText: "غواړئ له نووارا سره زده کړه وکړئ، د همکارۍ په اړه خبرې وکړئ یا ښوونیزه نظریه شریکه کړئ؟ ستاسو له رغنده پیغامونو او راتلونکو همکاریو هرکلی کوو.",
      contactNote: "د اړیکو رسمي لارې به تر تایید وروسته دلته خپرې شي.",
      footerRights: "نووارا. ټول حقوق خوندي دي.",
      backTop: "بېرته سر ته ↑"
    }
  };

  function put(selector, value, html = false) {
    const el = document.querySelector(selector);
    if (!el) return;
    if (html) el.innerHTML = value;
    else el.textContent = value;
  }

  function applyLanguage(lang) {
    const t = translations[lang] || translations.en;
    document.documentElement.lang = lang === "fa" ? "fa-AF" : lang === "ps" ? "ps-AF" : "en";
    document.documentElement.dir = lang === "en" ? "ltr" : "rtl";
    const mainNavigation = document.querySelector("header nav");
    if (mainNavigation) mainNavigation.setAttribute("aria-label", lang === "en" ? "Main navigation" : lang === "fa" ? "پیمایش اصلی" : "اصلي غورنۍ");
    picker.setAttribute("aria-label", lang === "en" ? "Choose language" : lang === "fa" ? "زبان را انتخاب کنید" : "ژبه وټاکئ");
    document.body.classList.toggle("rtl", lang !== "en");
    document.querySelectorAll("[data-en][data-fa][data-ps]").forEach((el) => { el.textContent = el.dataset[lang] || el.dataset.en; });
    const navTargets = ["a[href='#about']", "a[href='learning-hub.html']", "a[href='global-learning.html']", "a[href='#library']", "a[href='fardin-ghiasi.html']", "a[href='visano.html']", "a[href='#contact']"];
    navTargets.forEach((selector, i) => { const link = document.querySelector(selector); if (link && t.nav[i]) link.textContent = t.nav[i]; });
    document.querySelectorAll(".topline span").forEach((el, i) => { if (t.topline[i]) el.textContent = t.topline[i]; });
    put(".hero-copy>small",t.heroEyebrow); put(".hero h1",t.heroTitle,true);
    put(".hero-copy>p",t.heroText);
    const btn=document.querySelector(".hero .btn");
    if(btn){btn.firstChild.nodeValue=t.heroButton; const arrow=btn.querySelector("span"); if(arrow) arrow.textContent="↗";}
    put(".art-note",t.heroNote); put(".hero-foot",t.heroFoot);
    put("#about>small",t.aboutEyebrow); put("#about h2",t.aboutTitle,true);
    const aboutPs=document.querySelectorAll("#about .split>div p");
    if(aboutPs[0])aboutPs[0].textContent=t.aboutP1;if(aboutPs[1])aboutPs[1].textContent=t.aboutP2;
    put("#programs>small",t.programsEyebrow); put("#programs>h2",t.programsTitle,true); put(".section-intro",t.programsIntro);
    document.querySelectorAll(".grid article").forEach((card,i)=>{const d=t.cards[i];if(!d)return;const label=card.querySelector("label"),h=card.querySelector("h3"),p=card.querySelector("p"),s=card.querySelector(".status");if(label)label.textContent=d[0];if(h)h.textContent=d[1];if(p)p.textContent=d[2];if(s)s.textContent=d[3];});
    put("#library>div>small",t.libraryEyebrow);put("#library h2",t.libraryTitle,true);put("#library p",t.libraryText);put(".publication-note",t.publicationNote);put(".bookcover small",t.bookSub);put(".bookcover i",t.bookStatus);
    put("#founder>small",t.founderEyebrow);put("#founder h2",t.founderTitle,true);put(".founder .role",t.founderRole);
    const founderParagraphs=document.querySelectorAll(".founder .founder-copy p:not(.role):not(.founder-principle)");
    (t.founderParagraphs||[]).forEach((value,i)=>{if(founderParagraphs[i])founderParagraphs[i].textContent=value;});
    put(".founder .founder-principle",t.founderPrinciple);
    put("#contact>small",t.contactEyebrow);put("#contact h2",t.contactTitle,true);put("#contact .split>div p:first-child",t.contactText);put("#contact .contact-note",t.contactNote);
    const footerSpan=document.querySelector("footer>span");if(footerSpan){footerSpan.textContent="© "+new Date().getFullYear()+" "+t.footerRights;}
    const back=document.querySelector("footer>a:last-child");if(back)back.textContent=t.backTop;
    picker.value=lang;
  }

  function readSavedLanguage() {
    try {
      const language = localStorage.getItem("novara-language");
      return translations[language] ? language : "en";
    } catch (error) {
      return "en";
    }
  }
  function saveLanguagePreference(language) {
    try {
      localStorage.setItem("novara-language", language);
    } catch (error) {
      // The page remains usable; the language choice simply will not persist.
    }
  }
  const savedLanguage = readSavedLanguage();
  if (translations[savedLanguage]) picker.value = savedLanguage;
  picker.addEventListener("change", () => { saveLanguagePreference(picker.value); applyLanguage(picker.value); });
  applyLanguage(picker.value || "en");
})();