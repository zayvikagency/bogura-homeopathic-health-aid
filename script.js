(function () {
  "use strict";

  var WA_SERIAL = '8801317805919';
  var STORAGE_KEY = 'bhha_serial_records_v1';
  var currentLang = localStorage.getItem('bhha_lang') === 'en' ? 'en' : 'bn';

  var DAY_KEYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var WEEK_ROWS = [
    { key: 'Sat', bn: 'শনিবার', en: 'Saturday', bnTime: 'বিকাল ৪:০০ – রাত ১০:০০', enTime: '4:00 PM – 10:00 PM', open: true },
    { key: 'Sun', bn: 'রবিবার', en: 'Sunday', bnTime: 'বিকাল ৪:০০ – রাত ১০:০০', enTime: '4:00 PM – 10:00 PM', open: true },
    { key: 'Mon', bn: 'সোমবার', en: 'Monday', bnTime: 'বিকাল ৪:০০ – রাত ১০:০০', enTime: '4:00 PM – 10:00 PM', open: true },
    { key: 'Tue', bn: 'মঙ্গলবার', en: 'Tuesday', bnTime: 'বিকাল ৪:০০ – রাত ১০:০০', enTime: '4:00 PM – 10:00 PM', open: true },
    { key: 'Wed', bn: 'বুধবার', en: 'Wednesday', bnTime: 'বিকাল ৪:০০ – রাত ১০:০০', enTime: '4:00 PM – 10:00 PM', open: true },
    { key: 'Thu', bn: 'বৃহস্পতিবার', en: 'Thursday', bnTime: 'বিকাল ৪:০০ – রাত ১০:০০', enTime: '4:00 PM – 10:00 PM', open: true },
    { key: 'Fri', bn: 'শুক্রবার', en: 'Friday', bnTime: 'বন্ধ', enTime: 'Closed', open: false }
  ];

  var TEXT = {
    bn: {
      demoBar: 'ডেমো ওয়েবসাইট — ক্লায়েন্ট প্রিভিউ',
      demoContact: 'তথ্য আপডেট করতে যোগাযোগ: ০১৬৩১-২৯৩৫০৫',
      langBtn: 'English',
      brandName: 'বগুড়া হোমিওপ্যাথিক হেলথ এইড',
      brandSub: 'ডাঃ মোঃ মাহমুদুর রহমান রবিন • বগুড়া',
      navSchedule: 'সময়সূচি',
      navServices: 'চিকিৎসা',
      navAbout: 'পরিচিতি',
      navSerial: 'সিরিয়াল',
      navChamber: 'চেম্বার',
      headerCta: 'সিরিয়াল নিন',
      clinicTag: 'বগুড়া হোমিওপ্যাথিক হেলথ এইড (একটি ক্লাসিক্যাল হোমিওপ্যাথিক চিকিৎসা কেন্দ্র)',
      docName: 'ডাঃ মোঃ মাহমুদুর রহমান রবিন',
      docSpecialty: 'ক্লাসিক্যাল হোমিওপ্যাথিক চিকিৎসা • হোমিওপ্যাথিক মেডিসিন বিশেষজ্ঞ',
      docDegrees: 'বিএইচএমএস (ঢাকা বিশ্ববিদ্যালয়) — ব্যাচেলর অব হোমিওপ্যাথিক মেডিসিন এন্ড সার্জারী',
      docPosition: 'সরকারী হোমিওপ্যাথিক মেডিকেল কলেজ হাসপাতাল, মিরপুর ১৪, ঢাকা ১২০৬',
      docReg: 'গভ: রেজিঃ ১৬৭৯',
      heroBookBtn: 'অনলাইনে সিরিয়াল নিন',
      heroCallBtn: 'কল করুন (০১৩১৭-৮০৫৯১৯)',
      heroNote: 'বগুড়া শাখা চলমান: ডিসি বাংলো রোড, বকশি বাজার মোড় (সমাজসেবা অফিসের নিচে), মালতীনগর, বগুড়া।',
      schKicker: 'সময়সূচি ও শাখা',
      schTitle: 'বগুড়া শাখার সাপ্তাহিক রোগী দেখার সময়',
      schSub: 'শনিবার থেকে বৃহস্পতিবার নিয়মিত বিকাল ৪:০০টা থেকে রাত ১০:০০টা পর্যন্ত রোগী দেখা হয়।',
      thDay: 'বার',
      thTime: 'সময়',
      thStatus: 'অবস্থা',
      branchOpenTitle: 'বগুড়া শাখা — চলমান',
      branchOpenAddr: 'ডিসি বাংলো রোড, বকশি বাজার মোড় (সমাজসেবা অফিসের নিচে), মালতীনগর, বগুড়া-৫৮০০।',
      branchClosedNote: 'বিঃদ্রঃ গাবতলী শাখা বর্তমানে বন্ধ রয়েছে। শুধুমাত্র বগুড়া সদর (মালতীনগর) শাখায় রোগী দেখা হচ্ছে।',
      condKicker: 'হোমিওপ্যাথিক পরামর্শ',
      condTitle: 'যেসব সমস্যায় পরামর্শ নিতে পারেন',
      condSub: 'রোগীর সম্পূর্ণ শারীরিক ও মানসিক লক্ষণ বিবেচনা করে ক্লাসিক্যাল হোমিওপ্যাথিক মূল্যায়ন ও পরামর্শ প্রদান করা হয়।',
      c1t: 'ক্রনিক ও চর্মরোগ',
      c1d: 'একজিমা, এলার্জি, দাউদ, ব্রণ ও দীর্ঘদিনের ত্বকের সমস্যার ইতিহাস পর্যালোচনা করে হোমিওপ্যাথিক পরামর্শ।',
      c2t: 'শ্বাসকষ্ট, সর্দি ও টনসিল',
      c2d: 'হাঁপানি, অ্যালার্জিক রাইনাইটিস, নাকের পলিপ, টনসিল ও বারবার ঠান্ডা-কাশির প্রবণতায় পর্যবেক্ষণ ও ব্যবস্থাপত্র।',
      c3t: 'গ্যাস্ট্রিক ও পরিপাক সমস্যা',
      c3d: 'অ্যাসিডিটি, আইবিএস, কোষ্ঠকাঠিন্য, অরুচি ও পেটের দীর্ঘস্থায়ী অস্বস্তি বিষয়ে খাদ্যাভ্যাস ও চিকিৎসা পরামর্শ।',
      c4t: 'মাথা ব্যথা, বাত ও অনিদ্রা',
      c4d: 'মাইগ্রেন, গিঁটে ব্যথা, দুর্বলতা ও ঘুমের সমস্যার ক্ষেত্রে ধাপে ধাপে মূল্যায়ন ও ফলোআপ।',
      c5t: 'নারী ও শিশু স্বাস্থ্য',
      c5d: 'শিশুদের বারবার অসুস্থতা ও রোগ প্রতিরোধ সহায়তা এবং নারীদের মাসিক সংক্রান্ত সমস্যায় যত্নশীল পরামর্শ।',
      c6t: 'কনস্টিটিউশনাল চিকিৎসা',
      c6d: 'শুধু উপসর্গ নয়, রোগীর সামগ্রিক ধাতগত বৈশিষ্ট্য ও পুরোনো ইতিহাস বুঝে ক্লাসিক্যাল হোমিওপ্যাথিক পরামর্শ।',
      abtKicker: 'ডাক্তার পরিচিতি',
      abtTitle: 'সংক্ষিপ্ত পরিচিতি ও যোগ্যতা',
      abtP1: 'ডাঃ মোঃ মাহমুদুর রহমান রবিন ঢাকা বিশ্ববিদ্যালয় থেকে বিএইচএমএস (ব্যাচেলর অব হোমিওপ্যাথিক মেডিসিন এন্ড সার্জারী) ডিগ্রি অর্জন করেছেন এবং সরকারী হোমিওপ্যাথিক মেডিকেল কলেজ হাসপাতাল, মিরপুর ১৪, ঢাকায় পড়াশোনা ও প্রশিক্ষণ সম্পন্ন করেছেন (গভ: রেজিঃ ১৬৭৯)।',
      abtP2: 'তিনি বগুড়ার মালতীনগরে অবস্থিত বগুড়া হোমিওপ্যাথিক হেলথ এইড-এ ক্লাসিক্যাল হোমিওপ্যাথিক পদ্ধতিতে দীর্ঘস্থায়ী ও সাধারণ নানা স্বাস্থ্য সমস্যায় নিয়মিত রোগী দেখেন এবং ব্যক্তিগত কেস-টেকিংয়ের মাধ্যমে পরামর্শ দেন।',
      bvKicker: 'রোগীদের প্রস্তুতি',
      bvTitle: 'চেম্বারে আসার আগে',
      bvSub: 'ক্লাসিক্যাল হোমিওপ্যাথিক কেস-টেকিং সহজ ও নির্ভুল করতে নিচের বিষয়গুলো সাথে রাখুন:',
      bv1: 'আগের প্রেসক্রিপশন ও রিপোর্ট থাকলে আনুন',
      bv2: 'বর্তমানে কোনো ওষুধ খেলে তার নাম লিখে আনুন',
      bv3: 'সমস্যার শুরু, সময় ও কোন পরিস্থিতিতে বাড়ে-কমে তা গুছিয়ে বলুন',
      bv4: 'বিকাল ৪:০০ থেকে রাত ১০:০০টার মধ্যে নির্ধারিত সিরিয়াল অনুযায়ী আসুন',
      serKicker: 'অনলাইন সিরিয়াল',
      serTitle: 'বগুড়া শাখায় সিরিয়াল নিন ও যাচাই করুন',
      serSub: 'ফরমটি পূরণ করলে ডেমো টোকেন নম্বর তৈরি হবে এবং WhatsApp-এ (01317-805919) সব তথ্য পাঠাতে পারবেন।',
      lblDate: 'তারিখ নির্বাচন করুন (শনি–বৃহঃ, শুক্রবার বন্ধ) *',
      lblPatient: 'রোগীর নাম *',
      lblAge: 'বয়স *',
      unitMonth: 'মাস',
      unitYear: 'বছর',
      lblPhone: 'মোবাইল নম্বর *',
      lblVisit: 'রোগীর ধরন *',
      visitNew: 'নতুন রোগী',
      visitOld: 'পুরাতন রোগী',
      lblProblem: 'সমস্যার সংক্ষেপ (ঐচ্ছিক)',
      btnSerialSubmit: 'টোকেন নিন ও WhatsApp-এ পাঠান',
      lkpTitle: 'সিরিয়াল যাচাই করুন',
      lkpDesc: 'সিরিয়াল নেওয়ার সময় ব্যবহৃত মোবাইল নম্বর দিয়ে এই ব্রাউজারে সংরক্ষিত টোকেন দেখুন।',
      btnLookup: 'খুঁজুন',
      tipKicker: 'দৈনন্দিন যত্ন',
      tipTitle: 'সুস্থ থাকতে কিছু সাধারণ পরামর্শ',
      tip1t: 'পর্যাপ্ত বিশুদ্ধ পানি পান',
      tip1d: 'প্রতিদিন বয়স ও আবহাওয়া অনুযায়ী পর্যাপ্ত পরিষ্কার পানি পান করলে শরীরের স্বাভাবিক প্রক্রিয়া ও হজম ভালো থাকে।',
      tip2t: 'সুষম খাবার ও ফলমূল',
      tip2d: 'অতিরিক্ত তৈলাক্ত ও ভাজাপোড়া খাবার এড়িয়ে নিয়মিত টাটকা শাকসবজি ও মৌসুমি ফল খাওয়ার অভ্যাস গড়ুন।',
      tip3t: 'পরিচ্ছন্নতা ও হাত ধোয়া',
      tip3d: 'খাওয়ার আগে ও বাইরে থেকে ফিরে সাবান দিয়ে হাত ধুলে অনেক সংক্রামক অসুস্থতা থেকে সুরক্ষা পাওয়া যায়।',
      tipCaution: 'যেকোনো সমস্যায় নিজে ওষুধ না খেয়ে চিকিৎসকের পরামর্শ নিন।',
      faqKicker: 'সাধারণ জিজ্ঞাসা',
      faqTitle: 'সাধারণ প্রশ্ন ও উত্তর',
      q1: 'কীভাবে সিরিয়াল নেব?',
      a1: 'উপরের অনলাইন ফরমে শনিবার থেকে বৃহস্পতিবারের মধ্যে যেকোনো তারিখ বেছে তথ্য পূরণ করে WhatsApp-এ পাঠান। সরাসরি ফোনে সিরিয়াল নিতে 01317-805919 নম্বরে কল করুন।',
      q2: 'গাবতলী শাখা কি এখন খোলা আছে?',
      a2: 'না, বর্তমানে গাবতলী শাখা বন্ধ রয়েছে। শুধুমাত্র বগুড়া সদর শাখা (ডিসি বাংলো রোড, বকশি বাজার মোড়, সমাজসেবা অফিসের নিচে, মালতীনগর) নিয়মিত চালু আছে।',
      q3: 'চেম্বারে আসার সময় কী সাথে আনব?',
      a3: 'আগের কোনো ডাক্তারি প্রেসক্রিপশন, পরীক্ষা-নিরীক্ষার রিপোর্ট এবং চলমান কোনো ওষুধ থাকলে তার নাম সাথে আনবেন।',
      q4: 'জরুরি অবস্থায় কী করব?',
      a4: 'হঠাৎ তীব্র শ্বাসকষ্ট, অজ্ঞান হওয়া বা যেকোনো গুরুতর জরুরি অবস্থায় অনলাইন সিরিয়ালের জন্য অপেক্ষা না করে দ্রুত নিকটস্থ হাসপাতালের জরুরি বিভাগে যান।',
      chmKicker: 'চেম্বার ও যোগাযোগ',
      chmTitle: 'বগুড়া শাখার ঠিকানা ও যোগাযোগ',
      chamberPlaceholder: 'চেম্বারের ছবি এখানে বসবে',
      mapBtn: 'Google Maps-এ দেখুন',
      photoCredit: 'ছবি: Pexels / Unsplash',
      ftrCredit: 'ডিজাইন ও ডেভলপড বাই',
      stickyCall: 'কল',
      stickyWa: 'WhatsApp',
      stickySer: 'সিরিয়াল'
    },
    en: {
      demoBar: 'Demo Website — Client Preview',
      demoContact: 'To update details: 01631-293505',
      langBtn: 'বাংলা',
      brandName: 'Bogura Homeopathic Health Aid',
      brandSub: 'Dr. Md. Mahmudur Rahman Robin • Bogura',
      navSchedule: 'Schedule',
      navServices: 'Care Areas',
      navAbout: 'About',
      navSerial: 'Serial',
      navChamber: 'Chamber',
      headerCta: 'Book Serial',
      clinicTag: 'Bogura Homeopathic Health Aid (A Classical Homeopathic Treatment Center)',
      docName: 'Dr. Md. Mahmudur Rahman Robin',
      docSpecialty: 'Classical Homeopathic Care • Homeopathic Medicine Specialist',
      docDegrees: 'BHMS (University of Dhaka) — Bachelor of Homeopathic Medicine & Surgery',
      docPosition: 'Govt. Homeopathic Medical College & Hospital, Mirpur-14, Dhaka-1206',
      docReg: 'Govt. Reg No: 1679',
      heroBookBtn: 'Book Online Serial',
      heroCallBtn: 'Call Now (01317-805919)',
      heroNote: 'Active Bogura Branch: DC Bungalow Road, Bokshi Bazar More (Below Social Welfare Office), Malotinagar, Bogura.',
      schKicker: 'Schedule & Branch',
      schTitle: 'Weekly Consultation Hours (Bogura Branch)',
      schSub: 'Open Saturday to Thursday from 4:00 PM to 10:00 PM. Closed on Friday.',
      thDay: 'Day',
      thTime: 'Time',
      thStatus: 'Status',
      branchOpenTitle: 'Bogura Branch — Active',
      branchOpenAddr: 'DC Bungalow Road, Bokshi Bazar More (Below Social Welfare Office), Malotinagar, Bogura-5800.',
      branchClosedNote: 'Note: Gabtoli branch is currently closed. Consultations are held only at the Bogura (Malotinagar) branch.',
      condKicker: 'Homeopathic Consultation',
      condTitle: 'Health Areas Assessed',
      condSub: 'Classical homeopathic case evaluation considering physical and general health history.',
      c1t: 'Chronic & Skin Conditions',
      c1d: 'Individualized evaluation for eczema, skin allergies, acne, and long-standing dermatological concerns.',
      c2t: 'Respiratory, Cold & Tonsils',
      c2d: 'Assessment for allergic rhinitis, asthma triggers, nasal polyps, tonsillitis, and recurrent colds.',
      c3t: 'Digestive & Gastric Concerns',
      c3d: 'Guidance and homeopathic assessment for acidity, IBS, constipation, and chronic digestive discomfort.',
      c4t: 'Headaches, Joint Pain & Sleep',
      c4d: 'Structured case review and follow-up for migraines, joint aches, general weakness, and disturbed sleep.',
      c5t: 'Women & Child Health',
      c5d: 'Gentle consultations for recurrent childhood infections, immunity support, and women’s menstrual concerns.',
      c6t: 'Constitutional Evaluation',
      c6d: 'Holistic classical case-taking addressing overall constitutional health rather than isolated symptoms.',
      abtKicker: 'Doctor Profile',
      abtTitle: 'About Dr. Md. Mahmudur Rahman Robin',
      abtP1: 'Dr. Md. Mahmudur Rahman Robin holds a BHMS degree from the University of Dhaka after completing studies and clinical training at Government Homeopathic Medical College & Hospital, Mirpur-14, Dhaka (Govt. Reg: 1679).',
      abtP2: 'At Bogura Homeopathic Health Aid in Malotinagar, Bogura, he conducts classical homeopathic consultations with dedicated individual case-taking and follow-up.',
      bvKicker: 'Preparation',
      bvTitle: 'Before Visiting the Chamber',
      bvSub: 'Keep these details ready for a smoother, more thorough classical case-taking session:',
      bv1: 'Bring previous prescriptions and investigation reports',
      bv2: 'Write down the names of any current medications',
      bv3: 'Note when symptoms started and what eases or triggers them',
      bv4: 'Visit during 4:00 PM – 10:00 PM according to your confirmed serial',
      serKicker: 'Online Serial',
      serTitle: 'Book & Verify Serial (Bogura Branch)',
      serSub: 'Submitting generates a demo token and prepares your prefilled WhatsApp message to 01317-805919.',
      lblDate: 'Select Date (Sat–Thu, Friday Closed) *',
      lblPatient: 'Patient Name *',
      lblAge: 'Age *',
      unitMonth: 'Months',
      unitYear: 'Years',
      lblPhone: 'Mobile Number *',
      lblVisit: 'Visit Type *',
      visitNew: 'New Patient',
      visitOld: 'Follow-up Patient',
      lblProblem: 'Brief Note / Symptoms (Optional)',
      btnSerialSubmit: 'Get Token & Send to WhatsApp',
      lkpTitle: 'Verify Serial Token',
      lkpDesc: 'Enter the mobile number used during booking to view saved demo tokens in this browser.',
      btnLookup: 'Check',
      tipKicker: 'Daily Care',
      tipTitle: 'Simple Daily Health Tips',
      tip1t: 'Adequate Clean Water',
      tip1d: 'Drinking sufficient clean water daily supports healthy digestion and steady body hydration.',
      tip2t: 'Balanced Diet & Fruits',
      tip2d: 'Limit overly oily or fried foods and include fresh seasonal fruits and vegetables.',
      tip3t: 'Cleanliness & Handwashing',
      tip3d: 'Washing hands with soap before meals and after returning home helps prevent common infections.',
      tipCaution: 'Always consult a qualified physician instead of self-medicating for any concern.',
      faqKicker: 'FAQ',
      faqTitle: 'Frequently Asked Questions',
      q1: 'How do I book a serial?',
      a1: 'Pick any open date (Saturday–Thursday) above, enter patient details, and send via WhatsApp. Or call 01317-805919 directly.',
      q2: 'Is the Gabtoli branch currently open?',
      a2: 'No, the Gabtoli branch is currently closed. Consultations run only at the Bogura (Malotinagar, DC Bungalow Road) branch.',
      q3: 'What should I bring with me?',
      a3: 'Please bring previous prescriptions, lab reports, and a list of any medicines currently being taken.',
      q4: 'What should I do in a medical emergency?',
      a4: 'Do not wait for an online serial during severe breathing difficulty or any acute emergency — visit the nearest hospital emergency unit immediately.',
      chmKicker: 'Chamber & Contacts',
      chmTitle: 'Bogura Branch Address & Contacts',
      chamberPlaceholder: 'Chamber photo will be placed here',
      mapBtn: 'Open in Google Maps',
      photoCredit: 'Photos: Pexels / Unsplash',
      ftrCredit: 'Design & Developed by',
      stickyCall: 'Call',
      stickyWa: 'WhatsApp',
      stickySer: 'Serial'
    }
  };

  function getDhakaParts(dateObj) {
    var d = dateObj || new Date();
    try {
      var fmt = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Dhaka',
        weekday: 'short',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        hour12: false
      });
      var parts = fmt.formatToParts(d);
      var out = {};
      parts.forEach(function (p) { out[p.type] = p.value; });
      return {
        weekday: out.weekday,
        ymd: out.year + '-' + out.month + '-' + out.day,
        hour: parseInt(out.hour, 10)
      };
    } catch (e) {
      var b = new Date(d.getTime() + 6 * 3600 * 1000);
      return {
        weekday: DAY_KEYS[b.getUTCDay()],
        ymd: b.toISOString().slice(0, 10),
        hour: b.getUTCHours()
      };
    }
  }

  function getSlotForDateStr(dateStr) {
    if (!dateStr) return null;
    var parts = dateStr.split('-');
    if (parts.length !== 3) return null;
    var dt = new Date(Date.UTC(+parts[0], +parts[1] - 1, +parts[2]));
    var dow = dt.getUTCDay(); // 5 = Friday (closed)
    var bnDays = ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার'];
    if (dow === 5) {
      return { open: false, bnDay: 'শুক্রবার', enDay: 'Friday', bnSlot: 'বন্ধ', enSlot: 'Closed' };
    }
    return {
      open: true,
      bnDay: bnDays[dow],
      enDay: DAY_KEYS[dow],
      bnSlot: 'বিকাল ৪:০০ – রাত ১০:০০ (বগুড়া শাখা)',
      enSlot: '4:00 PM – 10:00 PM (Bogura Branch)'
    };
  }

  function findNextOpenDate(startYmd) {
    var parts = startYmd.split('-');
    var cursor = new Date(Date.UTC(+parts[0], +parts[1] - 1, +parts[2]));
    for (var i = 0; i < 8; i++) {
      var candidate = cursor.toISOString().slice(0, 10);
      var info = getSlotForDateStr(candidate);
      if (info && info.open) return candidate;
      cursor.setUTCDate(cursor.getUTCDate() + 1);
    }
    return startYmd;
  }

  function normalizePhone(raw) {
    var map = { '০': '0', '১': '1', '২': '2', '৩': '3', '৪': '4', '৫': '5', '৬': '6', '৭': '7', '৮': '8', '৯': '9' };
    var normalized = String(raw || '').replace(/[০-৯]/g, function (c) { return map[c]; }).replace(/\D+/g, '');
    if (normalized.length === 13 && normalized.indexOf('880') === 0) {
      normalized = '0' + normalized.slice(3);
    }
    return normalized;
  }

  function toBanglaDigits(str) {
    var b = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    return String(str).replace(/\d/g, function (d) { return b[+d]; });
  }

  function loadRecords() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveRecords(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (e) {}
  }

  function renderSchedule(dhaka) {
    var tbody = document.getElementById('schedule-tbody');
    if (!tbody) return;
    tbody.textContent = '';
    var isEn = currentLang === 'en';
    WEEK_ROWS.forEach(function (row) {
      var tr = document.createElement('tr');
      if (row.key === dhaka.weekday) tr.className = 'is-today';

      var tdDay = document.createElement('td');
      tdDay.textContent = isEn ? row.en : row.bn;
      if (row.key === dhaka.weekday) {
        var tag = document.createElement('span');
        tag.className = 'today-tag';
        tag.textContent = isEn ? 'Today' : 'আজ';
        tdDay.appendChild(tag);
      }

      var tdTime = document.createElement('td');
      tdTime.className = 'num';
      tdTime.textContent = isEn ? row.enTime : row.bnTime;

      var tdStat = document.createElement('td');
      tdStat.className = row.open ? 'badge-open' : 'badge-closed';
      tdStat.textContent = row.open ? (isEn ? 'Open' : 'খোলা') : (isEn ? 'Closed' : 'বন্ধ');

      tr.appendChild(tdDay);
      tr.appendChild(tdTime);
      tr.appendChild(tdStat);
      tbody.appendChild(tr);
    });
  }

  function renderHeroStatus(dhaka) {
    var pill = document.getElementById('hero-status-pill');
    var txt = document.getElementById('hero-status-text');
    if (!pill || !txt) return;

    var day = dhaka.weekday;
    var isEn = currentLang === 'en';
    pill.classList.remove('is-open', 'is-closed');

    if (day === 'Fri') {
      pill.classList.add('is-closed');
      txt.textContent = isEn ? 'Chamber Closed Today (Opens Sat 4:00 PM)' : 'আজ চেম্বার বন্ধ (আগামীকাল শনিবার বিকাল ৪:০০)';
    } else {
      pill.classList.add('is-open');
      txt.textContent = isEn ? 'Bogura Branch Open Today • 4:00 PM – 10:00 PM' : 'আজ বগুড়া শাখা খোলা • বিকাল ৪:০০ – রাত ১০:০০';
    }
  }

  function updateSlotPreview() {
    var dateInp = document.getElementById('f-date');
    var preview = document.getElementById('slot-preview');
    if (!dateInp || !preview) return;
    var info = getSlotForDateStr(dateInp.value);
    var isEn = currentLang === 'en';
    preview.classList.remove('is-warn');

    if (!info) {
      preview.textContent = isEn ? 'Select a date to see chamber time slot.' : 'তারিখ নির্বাচন করলে রোগী দেখার সময় দেখাবে।';
      return;
    }
    if (!info.open) {
      preview.classList.add('is-warn');
      preview.textContent = isEn
        ? 'Friday: Chamber Closed. Please select Saturday–Thursday.'
        : 'শুক্রবার: চেম্বার বন্ধ থাকে। দয়া করে শনিবার থেকে বৃহস্পতিবারের তারিখ বাছাই করুন।';
      return;
    }
    preview.textContent = isEn
      ? 'Time Slot (' + info.enDay + '): ' + info.enSlot
      : 'নির্ধারিত সময় (' + info.bnDay + '): ' + info.bnSlot;
  }

  function applyLanguage() {
    document.documentElement.lang = currentLang;
    var t = TEXT[currentLang];
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (t[k] !== undefined) el.textContent = t[k];
    });
    var dhaka = getDhakaParts();
    renderHeroStatus(dhaka);
    renderSchedule(dhaka);
    updateSlotPreview();
  }

  function init() {
    var dhaka = getDhakaParts();
    var dateInp = document.getElementById('f-date');
    if (dateInp) {
      dateInp.min = dhaka.ymd;
      dateInp.value = findNextOpenDate(dhaka.ymd);
      dateInp.addEventListener('change', updateSlotPreview);
    }

    var menuBtn = document.getElementById('menu-toggle');
    var mobNav = document.getElementById('mobile-nav');
    if (menuBtn && mobNav) {
      menuBtn.addEventListener('click', function () {
        var open = mobNav.hidden;
        mobNav.hidden = !open;
        menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      mobNav.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          mobNav.hidden = true;
          menuBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }

    document.getElementById('lang-toggle')?.addEventListener('click', function () {
      currentLang = currentLang === 'bn' ? 'en' : 'bn';
      localStorage.setItem('bhha_lang', currentLang);
      applyLanguage();
    });

    var form = document.getElementById('serial-form');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var err = document.getElementById('form-error');
        var tokenCard = document.getElementById('token-card');
        err.hidden = true;
        tokenCard.hidden = true;

        var isEn = currentLang === 'en';
        var dateVal = dateInp.value;
        var slotInfo = getSlotForDateStr(dateVal);
        var patientName = (document.getElementById('f-patient').value || '').trim();
        var ageVal = (document.getElementById('f-age').value || '').trim();
        var ageUnit = document.getElementById('f-age-unit').value;
        var phoneRaw = (document.getElementById('f-phone').value || '').trim();
        var phoneNorm = normalizePhone(phoneRaw);
        var problem = (document.getElementById('f-problem').value || '').trim();
        var visitEl = form.querySelector('input[name="visitType"]:checked');
        var visitType = visitEl ? visitEl.value : 'new';

        if (!dateVal || dateVal < dhaka.ymd || !slotInfo || !slotInfo.open) {
          err.textContent = isEn
            ? 'Please choose a valid upcoming date between Saturday and Thursday.'
            : 'দয়া করে শনিবার থেকে বৃহস্পতিবারের মধ্যে আজ বা পরবর্তী বৈধ তারিখ নির্বাচন করুন।';
          err.hidden = false;
          return;
        }
        if (patientName.length < 2 || !ageVal || phoneNorm.length < 10) {
          err.textContent = isEn
            ? 'Please enter patient name, age, and a valid mobile number.'
            : 'অনুগ্রহ করে রোগীর নাম, বয়স এবং সঠিক মোবাইল নম্বর পূরণ করুন।';
          err.hidden = false;
          return;
        }

        var records = loadRecords();
        var dateCount = records.filter(function (r) { return r.date === dateVal; }).length + 1;
        var seqStr = (dateCount < 10 ? '0' : '') + String(dateCount);
        var tokenCode = 'BHHA-' + dateVal.replace(/-/g, '').slice(4) + '-' + seqStr;
        var visitLabel = visitType === 'old' ? 'পুরাতন রোগী' : 'নতুন রোগী';
        var unitLabel = ageUnit === 'month' ? (isEn ? 'Months' : 'মাস') : (isEn ? 'Years' : 'বছর');
        var ageFull = ageVal + ' ' + unitLabel;

        records.push({
          token: tokenCode,
          date: dateVal,
          dayBn: slotInfo.bnDay,
          slotBn: slotInfo.bnSlot,
          patient: patientName,
          age: ageFull,
          phone: phoneNorm,
          visit: visitLabel,
          problem: problem
        });
        saveRecords(records);

        tokenCard.textContent = '';
        var h = document.createElement('strong');
        h.textContent = isEn ? 'Demo Serial Token Issued' : 'সিরিয়াল টোকেন নিশ্চিত হয়েছে (ডেমো)';
        var tk = document.createElement('div');
        tk.className = 'token-number num';
        tk.textContent = (isEn ? 'Token: ' : 'টোকেন নং: ') + tokenCode;
        var det = document.createElement('div');
        det.textContent = (isEn
          ? 'Patient: ' + patientName + ' • Date: ' + dateVal + ' (' + slotInfo.enSlot + ')'
          : 'রোগী: ' + patientName + ' • তারিখ: ' + toBanglaDigits(dateVal) + ' (' + slotInfo.bnSlot + ')');
        var note = document.createElement('small');
        note.style.display = 'block';
        note.style.marginTop = '6px';
        note.textContent = isEn
          ? 'WhatsApp (01317-805919) is opening with your prefilled serial details.'
          : 'বিস্তারিত তথ্যসহ WhatsApp (01317-805919) খোলা হচ্ছে...';

        tokenCard.appendChild(h);
        tokenCard.appendChild(tk);
        tokenCard.appendChild(det);
        tokenCard.appendChild(note);
        tokenCard.hidden = false;

        var waLines = [
          'আসসালামু আলাইকুম, বগুড়া হোমিওপ্যাথিক হেলথ এইড (বগুড়া শাখা)-এ ডাঃ মোঃ মাহমুদুর রহমান রবিন স্যারের সিরিয়াল নিতে চাই।',
          'টোকেন নং: ' + tokenCode,
          'তারিখ: ' + dateVal + ' (' + slotInfo.bnDay + ')',
          'সময়: ' + slotInfo.bnSlot,
          'রোগীর নাম: ' + patientName,
          'বয়স: ' + ageFull,
          'মোবাইল: ' + phoneNorm,
          'রোগীর ধরন: ' + visitLabel
        ];
        if (problem) waLines.push('সমস্যা: ' + problem);

        var waUrl = 'https://wa.me/' + WA_SERIAL + '?text=' + encodeURIComponent(waLines.join('\n'));
        window.open(waUrl, '_blank', 'noopener,noreferrer');
      });
    }

    var lookupForm = document.getElementById('lookup-form');
    if (lookupForm) {
      lookupForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var q = normalizePhone(document.getElementById('lkp-phone').value);
        var box = document.getElementById('lookup-result');
        var isEn = currentLang === 'en';
        box.textContent = '';

        if (q.length < 10) {
          box.textContent = isEn ? 'Please enter the full 11-digit mobile number.' : 'অনুগ্রহ করে সম্পূর্ণ মোবাইল নম্বর দিন।';
          box.hidden = false;
          return;
        }
        var matches = loadRecords().filter(function (r) { return r.phone === q; });
        if (!matches.length) {
          box.textContent = isEn ? 'No saved serial found for this mobile number in this browser.' : 'এই ব্রাউজারে উক্ত মোবাইল নম্বরে কোনো সিরিয়াল পাওয়া যায়নি।';
          box.hidden = false;
          return;
        }
        matches.slice().reverse().forEach(function (m) {
          var item = document.createElement('div');
          item.className = 'lookup-entry';
          var title = document.createElement('strong');
          title.textContent = m.token + ' — ' + m.patient + ' (' + m.age + ')';
          var sub = document.createElement('div');
          sub.textContent = m.date + ' (' + m.dayBn + ', ' + m.slotBn + ') • ' + m.visit;
          item.appendChild(title);
          item.appendChild(sub);
          box.appendChild(item);
        });
        box.hidden = false;
      });
    }

    applyLanguage();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
