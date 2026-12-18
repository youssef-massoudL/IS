(function () {
  "use strict";

  const SETTINGS_KEY = "hub:azkarSettings";
  const PROGRESS_KEY = "hub:azkarProgress";
  const LAST_POPUP_KEY = "hub:azkarLastPopupAt";

  const REMINDER_INTERVAL_MS = 15 * 60 * 1000;
  const SUPPRESSED_RETRY_MS = 2 * 60 * 1000;
  const MIN_INITIAL_DELAY_MS = 60 * 1000;
  const VISIBLE_GRACE_MS = 30 * 1000;
  const TOAST_AUTO_HIDE_MS = 14 * 1000;
  const TOAST_HOVER_GRACE_MS = 4 * 1000;

  const ICON = {
    crescent:
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10Z" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"/><path d="M16.5 4.5l.6 1.7 1.7.6-1.7.6-.6 1.7-.6-1.7-1.7-.6 1.7-.6z" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"/></svg>',
    close:
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    copy:
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M5 15H4a1.5 1.5 0 0 1-1.5-1.5V4.5A1.5 1.5 0 0 1 4 3h9A1.5 1.5 0 0 1 14.5 4.5V5.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    reset:
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4 9.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="M4 5v4.5h4.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    check:
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 12.5 4.4 4.4L19 7.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    bell:
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M18 9a6 6 0 1 0-12 0c0 5-2 6-2 6h16s-2-1-2-6Z" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"/><path d="M10 19a2.2 2.2 0 0 0 4 0" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"/></svg>',
  };

  const MORNING_AZKAR = [
    {
      id: "ayat-kursi",
      title: "آية الكرسي",
      text: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ: ﴿اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ﴾.",
      count: 1,
      note: "من قالها حين يصبح أُجير من الجن حتى يمسي.",
    },
    {
      id: "ikhlas",
      title: "سورة الإخلاص",
      text: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ: ﴿قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ﴾.",
      count: 3,
      note: "تكفيك من كل شيء (مع الفلق والناس).",
    },
    {
      id: "falaq",
      title: "سورة الفلق",
      text: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ: ﴿قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ﴾.",
      count: 3,
      note: "ثلاث مرات صباحًا.",
    },
    {
      id: "nas",
      title: "سورة الناس",
      text: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ: ﴿قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ﴾.",
      count: 3,
      note: "ثلاث مرات صباحًا.",
    },
    {
      id: "asbahna-mulk",
      title: "أصبحنا وأصبح الملك لله",
      text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ.",
      count: 1,
      note: "رواه مسلم.",
    },
    {
      id: "bika-asbahna",
      title: "اللهم بك أصبحنا",
      text: "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ.",
      count: 1,
      note: "رواه الترمذي.",
    },
    {
      id: "sayyid-istighfar",
      title: "سيد الاستغفار",
      text: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.",
      count: 1,
      note: "رواه البخاري.",
    },
    {
      id: "ma-asbaha",
      title: "شكر النعمة",
      text: "اللَّهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ، فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ.",
      count: 1,
      note: "من قالها حين يصبح فقد أدى شكر يومه — رواه أبو داود.",
    },
    {
      id: "fitrat-islam",
      title: "فطرة الإسلام",
      text: "أَصْبَحْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ.",
      count: 1,
      note: "رواه أحمد.",
    },
    {
      id: "afini",
      title: "دعاء العافية",
      text: "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ. اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ، وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَهَ إِلَّا أَنْتَ.",
      count: 3,
      note: "رواه أبو داود.",
    },
    {
      id: "alim-ghayb",
      title: "الاستعاذة من شر النفس والشيطان",
      text: "اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءًا أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ.",
      count: 1,
      note: "رواه الترمذي وأبو داود.",
    },
    {
      id: "bismillah-la-yadur",
      title: "بسم الله الذي لا يضر مع اسمه شيء",
      text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.",
      count: 3,
      note: "لم يضره شيء بإذن الله — رواه أبو داود والترمذي.",
    },
    {
      id: "radeetu",
      title: "رضيت بالله ربًا",
      text: "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا.",
      count: 3,
      note: "كان حقًا على الله أن يرضيه يوم القيامة — رواه أحمد وأبو داود.",
    },
    {
      id: "ya-hayyu",
      title: "يا حي يا قيوم",
      text: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.",
      count: 1,
      note: "رواه النسائي والحاكم.",
    },
    {
      id: "ilman-nafia",
      title: "سؤال العلم النافع",
      text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا.",
      count: 1,
      note: "رواه ابن ماجه — بعد الفجر والصباح.",
    },
    {
      id: "hasbi-allah",
      title: "حسبي الله",
      text: "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ.",
      count: 7,
      note: "كفاه الله ما أهمه — رواه أبو داود.",
    },
    {
      id: "salawat",
      title: "الصلاة على النبي ﷺ",
      text: "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ.",
      count: 10,
      note: "أدركته شفاعتي يوم القيامة.",
    },
    {
      id: "subhanallah-adad",
      title: "سبحان الله وبحمده عدد خلقه",
      text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ.",
      count: 3,
      note: "رواه مسلم.",
    },
    {
      id: "subhanallah-100",
      title: "التسبيح",
      text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.",
      count: 100,
      note: "حُطَّت خطاياه وإن كانت مثل زبد البحر — متفق عليه.",
    },
  ];

  const EVENING_AZKAR = [
    {
      id: "ayat-kursi",
      title: "آية الكرسي",
      text: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ: ﴿اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ﴾.",
      count: 1,
      note: "من قالها حين يمسي أُجير من الجن حتى يصبح.",
    },
    {
      id: "ikhlas",
      title: "سورة الإخلاص",
      text: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ: ﴿قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ﴾.",
      count: 3,
      note: "تكفيك من كل شيء (مع الفلق والناس).",
    },
    {
      id: "falaq",
      title: "سورة الفلق",
      text: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ: ﴿قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ﴾.",
      count: 3,
      note: "ثلاث مرات مساءً.",
    },
    {
      id: "nas",
      title: "سورة الناس",
      text: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ: ﴿قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ﴾.",
      count: 3,
      note: "ثلاث مرات مساءً.",
    },
    {
      id: "amsayna-mulk",
      title: "أمسينا وأمسى الملك لله",
      text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ.",
      count: 1,
      note: "رواه مسلم.",
    },
    {
      id: "bika-amsayna",
      title: "اللهم بك أمسينا",
      text: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ.",
      count: 1,
      note: "رواه الترمذي.",
    },
    {
      id: "sayyid-istighfar",
      title: "سيد الاستغفار",
      text: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.",
      count: 1,
      note: "رواه البخاري.",
    },
    {
      id: "ma-amsa",
      title: "شكر النعمة",
      text: "اللَّهُمَّ مَا أَمْسَى بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ، فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ.",
      count: 1,
      note: "من قالها حين يمسي فقد أدى شكر ليلته — رواه أبو داود.",
    },
    {
      id: "fitrat-islam",
      title: "فطرة الإسلام",
      text: "أَمْسَيْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ.",
      count: 1,
      note: "رواه أحمد.",
    },
    {
      id: "afini",
      title: "دعاء العافية",
      text: "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ. اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ، وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَهَ إِلَّا أَنْتَ.",
      count: 3,
      note: "رواه أبو داود.",
    },
    {
      id: "alim-ghayb",
      title: "الاستعاذة من شر النفس والشيطان",
      text: "اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءًا أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ.",
      count: 1,
      note: "رواه الترمذي وأبو داود.",
    },
    {
      id: "bismillah-la-yadur",
      title: "بسم الله الذي لا يضر مع اسمه شيء",
      text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.",
      count: 3,
      note: "لم يضره شيء بإذن الله — رواه أبو داود والترمذي.",
    },
    {
      id: "kalimat-tammaat",
      title: "التحصين المسائي",
      text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.",
      count: 3,
      note: "رواه مسلم — ثلاث مرات مساءً.",
    },
    {
      id: "radeetu",
      title: "رضيت بالله ربًا",
      text: "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا.",
      count: 3,
      note: "كان حقًا على الله أن يرضيه يوم القيامة — رواه أحمد وأبو داود.",
    },
    {
      id: "ya-hayyu",
      title: "يا حي يا قيوم",
      text: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.",
      count: 1,
      note: "رواه النسائي والحاكم.",
    },
    {
      id: "hasbi-allah",
      title: "حسبي الله",
      text: "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ.",
      count: 7,
      note: "كفاه الله ما أهمه — رواه أبو داود.",
    },
    {
      id: "salawat",
      title: "الصلاة على النبي ﷺ",
      text: "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ.",
      count: 10,
      note: "أدركته شفاعتي يوم القيامة.",
    },
    {
      id: "subhanallah-100",
      title: "التسبيح",
      text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.",
      count: 100,
      note: "حُطَّت خطاياه وإن كانت مثل زبد البحر — متفق عليه.",
    },
  ];

  const DUAS = [
    {
      id: "dua-user-muallim",
      text: "اللَّهُمَّ يَا مُعَلِّمَ آدَمَ وَإِبْرَاهِيمَ عَلِّمْنِي، وَيَا مُفَهِّمَ سُلَيْمَانَ فَهِّمْنِي، وَيَا مُؤْتِيَ لُقْمَانَ الْحِكْمَةَ آتِنِي الْحِكْمَةَ وَفَصْلَ الْخِطَابِ، اللَّهُمَّ عَلِّمْنَا مَا جَهِلْنَا، وَفَهِّمْنَا مَا أَشْكَلَ عَلَيْنَا، وَاجْعَلْ أَلْسِنَتَنَا عَامِرَةً بِذِكْرِكَ، وَقُلُوبَنَا بِخَشْيَتِكَ، وَأَسْرَارَنَا بِطَاعَتِكَ، إِنَّكَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.",
    },
    {
      id: "dua-ishrah-sadri",
      text: "رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي يَفْقَهُوا قَوْلِي.",
    },
    {
      id: "dua-la-sahl",
      text: "اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا.",
    },
    {
      id: "dua-zidni-ilma",
      text: "رَبِّ زِدْنِي عِلْمًا.",
    },
    {
      id: "dua-anfaani",
      text: "اللَّهُمَّ انْفَعْنِي بِمَا عَلَّمْتَنِي، وَعَلِّمْنِي مَا يَنْفَعُنِي، وَزِدْنِي عِلْمًا.",
    },
    {
      id: "dua-ilman-nafia",
      text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا.",
    },
    {
      id: "dua-study-tawfiq",
      text: "اللَّهُمَّ وَفِّقْنِي فِي دِرَاسَتِي وَامْتِحَانَاتِي، وَبَارِكْ لِي فِي وَقْتِي وَفَهْمِي وَجُهْدِي.",
    },
    {
      id: "dua-user-ilm",
      text: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عِلْمٍ لَا يَنْفَعُ، وَمِنْ قَلْبٍ لَا يَخْشَعُ، وَمِنْ نَفْسٍ لَا تَشْبَعُ، رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ.",
    },
    {
      id: "dua-user-istighfar",
      text: "اللَّهُمَّ إِنِّي أَسْتَغْفِرُكَ مِنْ كُلِّ ذَنْبٍ يَعْقُبُ الْحَسْرَةَ، وَيُورِثُ النَّدَامَةَ، وَيَرُدُّ الدُّعَاءَ، وَيَحْبِسُ الرِّزْقَ، رَبِّ إِنْ كَانَ هُنَاكَ ذَنْبٌ يَحُولُ بَيْنِي وَبَيْنَ تَيْسِيرِ أُمُورِي اغْفِرْهُ لِي.",
    },
    {
      id: "dua-user-afuw",
      text: "اللَّهُمَّ إِنَّكَ عَفُوٌّ، تُحِبُّ الْعَفْوَ، فَاعْفُ عَنِّي.",
    },
    {
      id: "dua-rahmataka-arju",
      text: "اللَّهُمَّ رَحْمَتَكَ أَرْجُو فَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ، وَأَصْلِحْ لِي شَأْنِي كُلَّهُ، لَا إِلَهَ إِلَّا أَنْتَ.",
    },
    {
      id: "dua-hamm-hazan",
      text: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ.",
    },
    {
      id: "dua-yunus",
      text: "لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ.",
    },
    {
      id: "dua-hasbuna",
      text: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ.",
    },
    {
      id: "dua-user-thabat",
      text: "سُبْحَانَ اللَّهِ، اللَّهُمَّ أَسْأَلُكَ الثَّبَاتَ عَلَى الْحَقِّ وَأَنْتَ الْحَقُّ وَالْجَنَّةُ حَقٌّ وَالنَّارُ حَقٌّ وَالْآخِرَةُ حَقٌّ، اللَّهُمَّ آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ.",
    },
    {
      id: "dua-hasana",
      text: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ.",
    },
    {
      id: "dua-muqallib",
      text: "يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ.",
    },
    {
      id: "dua-la-tuzigh",
      text: "رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَدُنْكَ رَحْمَةً إِنَّكَ أَنْتَ الْوَهَّابُ.",
    },
    {
      id: "dua-huda-tuqa",
      text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى.",
    },
    {
      id: "dua-parents",
      text: "رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا.",
    },
    {
      id: "dua-maghfira",
      text: "اللَّهُمَّ اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ.",
    },
  ];

  const REMINDER_MESSAGES = [
    { text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ.", period: "any" },
    { text: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ.", period: "any" },
    { text: "أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ وَأَتُوبُ إِلَيْهِ.", period: "any" },
    { text: "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ.", period: "any" },
    { text: "اللَّهُمَّ إِنَّكَ عَفُوٌّ، تُحِبُّ الْعَفْوَ، فَاعْفُ عَنِّي.", period: "any" },
    { text: "سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ.", period: "any" },
    { text: "لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ.", period: "any" },
    { text: "اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا.", period: "any" },
    { text: "رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي.", period: "any" },
    { text: "رَبِّ زِدْنِي عِلْمًا.", period: "any" },
    { text: "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ.", period: "any" },
    { text: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ أَصْلِحْ لِي شَأْنِي كُلَّهُ.", period: "any" },
    { text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.", period: "any" },
    { text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا.", period: "any" },
    { text: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ.", period: "any" },
    { text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ.", period: "morning" },
    { text: "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ.", period: "morning" },
    { text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ.", period: "evening" },
    { text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.", period: "evening" },
  ];

  let config = {
    isSuppressed: () => false,
    onOpenTab: () => {},
  };

  let initialized = false;
  let activeTab = null;
  let mountedContainer = null;
  let toastEl = null;
  let reminderTimer = null;
  let autoHideTimer = null;
  let dueWhenVisible = false;
  let reminderPool = [];
  let reminderPoolPeriod = null;

  function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    })[char]);
  }

  function todayKey(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function currentPeriod(date = new Date()) {
    const hour = date.getHours();
    return hour >= 4 && hour < 16 ? "morning" : "evening";
  }

  function readJson(key, fallback) {
    if (window.HubStorage) return window.HubStorage.getJson(key, fallback);
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJson(key, value) {
    if (window.HubStorage) {
      window.HubStorage.setJson(key, value);
      return;
    }
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      return;
    }
  }

  function readText(key, fallback = null) {
    if (window.HubStorage) return window.HubStorage.get(key, fallback);
    try {
      return localStorage.getItem(key) ?? fallback;
    } catch {
      return fallback;
    }
  }

  function writeText(key, value) {
    if (window.HubStorage) {
      window.HubStorage.set(key, value);
      return;
    }
    try {
      localStorage.setItem(key, value);
    } catch {
      return;
    }
  }

  function getSettings() {
    const raw = readJson(SETTINGS_KEY, null);
    const enabled = raw && typeof raw.enabled === "boolean" ? raw.enabled : true;
    return { enabled };
  }

  function saveSettings(next) {
    const current = getSettings();
    const merged = {
      enabled: typeof next.enabled === "boolean" ? next.enabled : current.enabled,
    };
    writeJson(SETTINGS_KEY, merged);
    return merged;
  }

  function getProgress() {
    const today = todayKey();
    const raw = readJson(PROGRESS_KEY, null);
    if (!raw || raw.date !== today || typeof raw !== "object") {
      const fresh = { date: today, morning: {}, evening: {} };
      writeJson(PROGRESS_KEY, fresh);
      return fresh;
    }
    return {
      date: today,
      morning: raw.morning && typeof raw.morning === "object" ? { ...raw.morning } : {},
      evening: raw.evening && typeof raw.evening === "object" ? { ...raw.evening } : {},
    };
  }

  function saveProgress(progress) {
    writeJson(PROGRESS_KEY, progress);
  }

  function clearReminderTimer() {
    if (reminderTimer) {
      window.clearTimeout(reminderTimer);
      reminderTimer = null;
    }
  }

  function clearAutoHideTimer() {
    if (autoHideTimer) {
      window.clearTimeout(autoHideTimer);
      autoHideTimer = null;
    }
  }

  function scheduleNextReminder(customDelayMs) {
    clearReminderTimer();
    const settings = getSettings();
    if (!settings.enabled) return;

    let delay = typeof customDelayMs === "number" ? customDelayMs : REMINDER_INTERVAL_MS;
    if (typeof customDelayMs !== "number") {
      const lastAt = Number(readText(LAST_POPUP_KEY, "0"));
      if (Number.isFinite(lastAt) && lastAt > 0) {
        const elapsed = Date.now() - lastAt;
        if (elapsed >= 0 && elapsed < delay) {
          delay = Math.max(MIN_INITIAL_DELAY_MS, delay - elapsed);
        }
      }
    }

    reminderTimer = window.setTimeout(() => {
      reminderTimer = null;
      handleReminderTrigger();
    }, delay);
  }

  function handleReminderTrigger() {
    const settings = getSettings();
    if (!settings.enabled) return;

    if (document.hidden) {
      dueWhenVisible = true;
      return;
    }

    if (typeof config.isSuppressed === "function" && config.isSuppressed()) {
      scheduleNextReminder(SUPPRESSED_RETRY_MS);
      return;
    }

    showReminderToast();
    scheduleNextReminder(REMINDER_INTERVAL_MS);
  }

  function pickNextReminderText() {
    const period = currentPeriod();
    if (!reminderPool.length || reminderPoolPeriod !== period) {
      const candidates = REMINDER_MESSAGES.filter(
        (item) => item.period === "any" || item.period === period,
      );
      reminderPool = candidates.slice();
      for (let i = reminderPool.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = reminderPool[i];
        reminderPool[i] = reminderPool[j];
        reminderPool[j] = tmp;
      }
      reminderPoolPeriod = period;
    }
    const picked = reminderPool.pop();
    return picked ? picked.text : REMINDER_MESSAGES[0].text;
  }

  function ensureToastElement() {
    if (toastEl && document.body.contains(toastEl)) return toastEl;
    toastEl = document.createElement("aside");
    toastEl.className = "azkar-toast";
    toastEl.setAttribute("role", "status");
    toastEl.setAttribute("aria-live", "polite");
    toastEl.setAttribute("aria-label", "تذكير بالذكر");
    toastEl.hidden = true;

    toastEl.addEventListener("mouseenter", () => {
      clearAutoHideTimer();
    });
    toastEl.addEventListener("mouseleave", () => {
      if (!toastEl.hidden) startAutoHide(TOAST_HOVER_GRACE_MS);
    });
    toastEl.addEventListener("focusin", () => {
      clearAutoHideTimer();
    });
    toastEl.addEventListener("focusout", (event) => {
      if (!toastEl.hidden && !toastEl.contains(event.relatedTarget)) {
        startAutoHide(TOAST_HOVER_GRACE_MS);
      }
    });

    toastEl.addEventListener("click", (event) => {
      const closeBtn = event.target.closest("[data-azkar-toast-close]");
      if (closeBtn) {
        hideReminderToast();
        return;
      }
      const openBtn = event.target.closest("[data-azkar-toast-open]");
      if (openBtn) {
        const period = currentPeriod();
        hideReminderToast();
        if (typeof config.onOpenTab === "function") config.onOpenTab(period);
        return;
      }
      const muteBtn = event.target.closest("[data-azkar-toast-disable]");
      if (muteBtn) {
        saveSettings({ enabled: false });
        dueWhenVisible = false;
        clearReminderTimer();
        hideReminderToast();
        if (mountedContainer && document.body.contains(mountedContainer)) {
          renderInto(mountedContainer, activeTab);
        }
      }
    });

    document.body.appendChild(toastEl);
    return toastEl;
  }

  function startAutoHide(durationMs = TOAST_AUTO_HIDE_MS) {
    clearAutoHideTimer();
    autoHideTimer = window.setTimeout(() => {
      hideReminderToast();
    }, durationMs);
  }

  function hideReminderToast() {
    clearAutoHideTimer();
    if (!toastEl) return;
    toastEl.classList.remove("is-visible");
    toastEl.hidden = true;
  }

  function showReminderToast({ force = false } = {}) {
    if (!force && typeof config.isSuppressed === "function" && config.isSuppressed()) {
      return false;
    }
    const el = ensureToastElement();
    const period = currentPeriod();
    const periodLabel = period === "morning" ? "أذكار الصباح" : "أذكار المساء";
    const text = pickNextReminderText();

    el.innerHTML = `<div class="azkar-toast-head">
        <span class="azkar-toast-title">
          ${ICON.crescent}
          <span>تذكير بالذكر · ${esc(periodLabel)}</span>
        </span>
        <button class="azkar-toast-close" type="button" data-azkar-toast-close aria-label="إغلاق التذكير">
          ${ICON.close}
        </button>
      </div>
      <p class="azkar-toast-text">${esc(text)}</p>
      <div class="azkar-toast-actions">
        <button class="btn btn-sm azkar-toast-done" type="button" data-azkar-toast-close>تم</button>
        <button class="btn btn-sm btn-ghost" type="button" data-azkar-toast-open>الأذكار</button>
        <button class="azkar-toast-disable" type="button" data-azkar-toast-disable>إيقاف التذكير</button>
      </div>`;

    el.hidden = false;
    window.requestAnimationFrame(() => {
      el.classList.add("is-visible");
    });

    writeText(LAST_POPUP_KEY, String(Date.now()));
    startAutoHide(TOAST_AUTO_HIDE_MS);
    return true;
  }

  function itemsForPeriod(period) {
    return period === "evening" ? EVENING_AZKAR : MORNING_AZKAR;
  }

  function countDoneForPeriod(period, progress = getProgress()) {
    const items = itemsForPeriod(period);
    const map = progress[period] || {};
    let done = 0;
    for (const item of items) {
      if (Number(map[item.id] || 0) >= item.count) done += 1;
    }
    return done;
  }

  function formatBadge(done, total) {
    if (done >= total && total > 0) return "✓";
    return `${done}/${total}`;
  }

  function copyText(text, btn) {
    const showCopied = () => {
      if (!btn) return;
      const original = btn.dataset.originalLabel || btn.textContent.trim();
      btn.dataset.originalLabel = original;
      btn.classList.add("is-copied");
      const labelSpan = btn.querySelector("span");
      if (labelSpan) labelSpan.textContent = "تم النسخ";
      window.setTimeout(() => {
        btn.classList.remove("is-copied");
        if (labelSpan && document.body.contains(btn)) labelSpan.textContent = original;
      }, 1500);
    };

    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(showCopied).catch(() => {});
      return;
    }
    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      showCopied();
    } catch {
      return;
    }
  }

  function renderZikrList(period, progress) {
    const items = itemsForPeriod(period);
    const map = progress[period] || {};
    const doneItems = countDoneForPeriod(period, progress);
    const totalItems = items.length;
    const pct = totalItems ? Math.round((doneItems / totalItems) * 100) : 0;
    const hasAnyProgress = Object.values(map).some((val) => Number(val) > 0);

    const cardsHtml = items
      .map((item) => {
        const current = Math.min(item.count, Math.max(0, Number(map[item.id] || 0)));
        const isDone = current >= item.count;
        const canStepTen = item.count >= 20 && !isDone;
        return `<article class="azkar-card${isDone ? " is-done" : ""}" data-zikr-id="${esc(item.id)}">
          <div class="azkar-card-inner">
            <div class="azkar-card-top">
              <span class="azkar-card-title">${esc(item.title)}</span>
              <button class="azkar-copy-btn" type="button" data-azkar-copy="${esc(item.text)}" aria-label="نسخ الذكر">
                ${ICON.copy}
                <span>نسخ</span>
              </button>
            </div>
            <p class="azkar-text">${esc(item.text)}</p>
            <div class="azkar-card-foot">
              <span class="azkar-note">${esc(item.note || "")}</span>
              <div class="azkar-counter-group">
                ${
                  current > 0
                    ? `<button class="azkar-reset-item" type="button" data-azkar-reset-item="${esc(item.id)}" title="إعادة ضبط هذا الذكر" aria-label="إعادة ضبط هذا الذكر">${ICON.reset}</button>`
                    : ""
                }
                ${
                  canStepTen
                    ? `<button class="azkar-step10-btn" type="button" data-azkar-step10="${esc(item.id)}" title="زيادة 10">+10</button>`
                    : ""
                }
                <button class="azkar-counter-btn${isDone ? " is-done" : ""}" type="button" data-azkar-inc="${esc(item.id)}" aria-label="${isDone ? "مكتمل" : "تسجيل مرة"}">
                  ${isDone ? `${ICON.check}<span>تم (${item.count})</span>` : `<span dir="ltr">${current} / ${item.count}</span>`}
                </button>
              </div>
            </div>
          </div>
        </article>`;
      })
      .join("");

    return `<div class="azkar-progress-strip">
        <div class="azkar-progress-meta">
          <strong>أتممت ${doneItems} من ${totalItems} ذكرًا اليوم</strong>
          ${
            hasAnyProgress
              ? `<button class="btn btn-sm btn-ghost" type="button" data-azkar-reset-all>إعادة ضبط اليوم</button>`
              : ""
          }
        </div>
        <div class="azkar-progress-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
          <div class="azkar-progress-fill" style="width:${pct}%"></div>
        </div>
      </div>
      <div class="azkar-list">${cardsHtml}</div>`;
  }

  function renderDuasList() {
    const cardsHtml = DUAS.map(
      (dua) => `<article class="azkar-dua-card">
        <div class="azkar-dua-inner">
          <p class="azkar-dua-text">${esc(dua.text)}</p>
          <div class="azkar-dua-actions">
            <button class="azkar-dua-copy" type="button" data-azkar-copy="${esc(dua.text)}" aria-label="نسخ الدعاء">
              ${ICON.copy}
              <span>نسخ</span>
            </button>
          </div>
        </div>
      </article>`,
    ).join("");

    return `<div class="azkar-dua-grid">${cardsHtml}</div>`;
  }

  function renderInto(containerEl, requestedTab) {
    if (!containerEl) return;
    mountedContainer = containerEl;

    const nowPeriod = currentPeriod();
    if (requestedTab && ["morning", "evening", "duas"].includes(requestedTab)) {
      activeTab = requestedTab;
    } else if (!activeTab || !["morning", "evening", "duas"].includes(activeTab)) {
      activeTab = nowPeriod;
    }

    const settings = getSettings();
    const progress = getProgress();
    const morningDone = countDoneForPeriod("morning", progress);
    const eveningDone = countDoneForPeriod("evening", progress);
    const periodHint = nowPeriod === "morning" ? "أذكار الصباح" : "أذكار المساء";

    const bodyHtml =
      activeTab === "duas" ? renderDuasList() : renderZikrList(activeTab, progress);

    containerEl.innerHTML = `<div class="feature-page azkar-page">
      <section class="azkar-head">
        <div class="azkar-head-main">
          <div class="azkar-title-row">
            <span class="azkar-title-icon">${ICON.crescent}</span>
            <div>
              <h2>أذكار الصباح والمساء والأدعية</h2>
              <p class="azkar-subtitle">الوقت المناسب الآن: <strong>${esc(periodHint)}</strong></p>
            </div>
          </div>
          <div class="azkar-reminder-bar" aria-label="إعدادات تذكير الأذكار">
            <button class="btn btn-sm azkar-toggle-btn${settings.enabled ? " is-active" : ""}" type="button" data-azkar-toggle aria-pressed="${settings.enabled}">
              ${ICON.bell}
              <span>تذكير كل 15 دقيقة: ${settings.enabled ? "مفعّل" : "متوقف"}</span>
            </button>
            <button class="btn btn-sm btn-ghost" type="button" data-azkar-preview>معاينة</button>
          </div>
        </div>
      </section>

      <nav class="exam-subtabs" role="tablist" aria-label="أقسام الأذكار والأدعية">
        <a class="exam-subtab${activeTab === "morning" ? " is-active" : ""}" href="#azkar/morning" role="tab" aria-selected="${activeTab === "morning"}">
          <span>أذكار الصباح</span>
          <span class="exam-subtab-badge" dir="ltr">${formatBadge(morningDone, MORNING_AZKAR.length)}</span>
        </a>
        <a class="exam-subtab${activeTab === "evening" ? " is-active" : ""}" href="#azkar/evening" role="tab" aria-selected="${activeTab === "evening"}">
          <span>أذكار المساء</span>
          <span class="exam-subtab-badge" dir="ltr">${formatBadge(eveningDone, EVENING_AZKAR.length)}</span>
        </a>
        <a class="exam-subtab${activeTab === "duas" ? " is-active" : ""}" href="#azkar/duas" role="tab" aria-selected="${activeTab === "duas"}">
          <span>أدعية</span>
          <span class="exam-subtab-badge" dir="ltr">${DUAS.length}</span>
        </a>
      </nav>

      ${bodyHtml}
    </div>`;

    bindContainerEvents(containerEl);
  }

  function bindContainerEvents(containerEl) {
    if (containerEl.dataset.azkarBound === "1") return;
    containerEl.dataset.azkarBound = "1";

    containerEl.addEventListener("click", (event) => {
      if (!containerEl.querySelector(".azkar-page")) return;

      const toggleBtn = event.target.closest("[data-azkar-toggle]");
      if (toggleBtn) {
        const current = getSettings();
        const updated = saveSettings({ enabled: !current.enabled });
        dueWhenVisible = false;
        if (updated.enabled) scheduleNextReminder();
        else clearReminderTimer();
        renderInto(containerEl, activeTab);
        return;
      }

      const previewBtn = event.target.closest("[data-azkar-preview]");
      if (previewBtn) {
        showReminderToast({ force: true });
        return;
      }

      const copyBtn = event.target.closest("[data-azkar-copy]");
      if (copyBtn) {
        copyText(copyBtn.dataset.azkarCopy || "", copyBtn);
        return;
      }

      const incBtn = event.target.closest("[data-azkar-inc]");
      if (incBtn && (activeTab === "morning" || activeTab === "evening")) {
        const id = incBtn.dataset.azkarInc;
        const item = itemsForPeriod(activeTab).find((entry) => entry.id === id);
        if (!item) return;
        const progress = getProgress();
        const current = Number(progress[activeTab][id] || 0);
        if (current < item.count) {
          progress[activeTab][id] = current + 1;
          saveProgress(progress);
          renderInto(containerEl, activeTab);
        }
        return;
      }

      const step10Btn = event.target.closest("[data-azkar-step10]");
      if (step10Btn && (activeTab === "morning" || activeTab === "evening")) {
        const id = step10Btn.dataset.azkarStep10;
        const item = itemsForPeriod(activeTab).find((entry) => entry.id === id);
        if (!item) return;
        const progress = getProgress();
        const current = Number(progress[activeTab][id] || 0);
        if (current < item.count) {
          progress[activeTab][id] = Math.min(item.count, current + 10);
          saveProgress(progress);
          renderInto(containerEl, activeTab);
        }
        return;
      }

      const resetItemBtn = event.target.closest("[data-azkar-reset-item]");
      if (resetItemBtn && (activeTab === "morning" || activeTab === "evening")) {
        const id = resetItemBtn.dataset.azkarResetItem;
        const progress = getProgress();
        delete progress[activeTab][id];
        saveProgress(progress);
        renderInto(containerEl, activeTab);
        return;
      }

      const resetAllBtn = event.target.closest("[data-azkar-reset-all]");
      if (resetAllBtn && (activeTab === "morning" || activeTab === "evening")) {
        const progress = getProgress();
        progress[activeTab] = {};
        saveProgress(progress);
        renderInto(containerEl, activeTab);
      }
    });
  }

  function init(options = {}) {
    config = {
      isSuppressed:
        typeof options.isSuppressed === "function" ? options.isSuppressed : () => false,
      onOpenTab: typeof options.onOpenTab === "function" ? options.onOpenTab : () => {},
    };

    if (!initialized) {
      initialized = true;
      document.addEventListener("visibilitychange", () => {
        if (!document.hidden && dueWhenVisible) {
          dueWhenVisible = false;
          const settings = getSettings();
          if (settings.enabled) {
            scheduleNextReminder(VISIBLE_GRACE_MS);
          }
        }
      });
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && toastEl && !toastEl.hidden) {
          hideReminderToast();
        }
      });
    }

    const settings = getSettings();
    if (settings.enabled) scheduleNextReminder();
    else clearReminderTimer();
  }

  window.HubAzkar = {
    init,
    render: renderInto,
    showReminderNow: () => showReminderToast({ force: true }),
    hideReminder: hideReminderToast,
  };
})();
