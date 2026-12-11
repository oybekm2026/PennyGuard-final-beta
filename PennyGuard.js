const translations = {
  uz: {
    languageLabel: "Til", dashboardHeading: "Moliyaviy holatingiz", tagline: "Kundalik xarajatlaringizni tushunarli boshqaring.",
    darkMode: "Tungi rejim", lightMode: "Yorug‘ rejim",
    switchToDark: "Tungi rejimga o‘tish", switchToLight: "Yorug‘ rejimga o‘tish",
    mainNavLabel: "Asosiy menyu", menuOpenLabel: "Menyuni ochish", menuCloseLabel: "Menyuni yopish", navDashboard: "Bosh sahifa", navExpenses: "Xarajatlar", navTrash: "O‘chirilganlar", navNotes: "Rejalar va qaydlar", navDebts: "Qarzlar",
    navBudget: "Byudjet", navReports: "Hisobotlar", navCurrencies: "Valyuta kurslari", navAbout: "Biz haqimizda", navProfile: "Profil va sozlamalar",
    currencyEyebrow: "KUNLIK MA’LUMOT", currencyPageTitle: "Valyuta kurslari",
    currencyPageDescription: "Markaziy bankning rasmiy kurslarini ko‘ring.", currencyStripLabel: "Valyuta kurslari",
    officialRatesLabel: "Rasmiy kurslar", viewAllRates: "Barchasini ko‘rish", refreshRates: "Yangilash",
    rateLoading: "Kurslar yuklanmoqda…", rateUpdated: "Kurs sanasi: {date}", ratePerUnit: "1 birlikning so‘mdagi rasmiy qiymati",
    rateUpdatedAt: "Yangilangan vaqt: {time}", rateUnavailable: "Kurslarni olib bo‘lmadi.",
    rateUsingSaved: "Internetdan yangilab bo‘lmadi. Saqlangan kurs ko‘rsatilmoqda.",
    rateAutoRefresh: "Kurslar sahifa ochiq turganda har 24 soatda avtomatik tekshiriladi.",
    rateEmpty: "Hozircha kurs ma’lumoti yo‘q.", currencySourceNote: "Manba: O‘zbekiston Respublikasi Markaziy banki. Rasmiy kurs bankning sotib olish yoki sotish narxi bilan farq qilishi mumkin.",
    dashboardSectionEyebrow: "BUGUNGI HOLAT", dashboardSectionDescription: "Xarajatlaringiz va rejalaringizni bir joyda kuzating.",
    weeklySummaryTitle: "Oxirgi 7 kun", weeklySummaryDescription: "Haftalik sarfingizni bir qarashda ko‘ring.", weeklyTotalLabel: "7 kunlik jami", weeklyAverageLabel: "Kunlik o‘rtacha", weeklyTopCategoryLabel: "Ko‘p sarflangan kategoriya", weeklyNoCategory: "Hozircha xarajat yo‘q",
    quickAddExpense: "+ Xarajat kiritish", reportsEyebrow: "TAHLIL VA NATIJALAR",
    reportsPageTitle: "Hisobotlar", reportsPageDescription: "Xarajatlaringizni davr va kategoriya bo‘yicha tahlil qiling.",
    expensesEyebrow: "KUNDALIK NAZORAT", expensesPageTitle: "Xarajatlar",
    expensesPageDescription: "Yangi xarajat kiriting va oldingilarini boshqaring.",
    trashEyebrow: "XAVFSIZ QAYTARISH", trashPageTitle: "O‘chirilganlar savati",
    trashPageDescription: "O‘chirilgan xarajatlarni 14 kun ichida qaytarishingiz mumkin.",
    trashPanelTitle: "Yaqinda o‘chirilgan xarajatlar", trashRetentionNote: "14 kundan keyin savatdagi xarajatlar avtomatik o‘chiriladi.",
    trashCountLabel: "Savatdagi xarajatlar soni: {count}", trashDaysLeft: "Yana {days} kun saqlanadi",
    trashEmptyMessage: "Savat hozircha bo‘sh.", trashRestore: "Qaytarish", trashDeleteForever: "Butunlay o‘chirish",
    trashDeleteConfirm: "Bu xarajat butunlay o‘chirilsinmi? Uni qaytarib bo‘lmaydi.",
    notesEyebrow: "REJALAR VA G‘OYALAR", notesPageTitle: "Rejalar va qaydlar",
    notesPageDescription: "Reja va eslatmalaringiz shu qurilmadagi brauzerda, xarajatlardan alohida saqlanadi.",
    noteFormTitle: "Yangi qayd", noteTitleLabel: "Sarlavha", noteTitlePlaceholder: "Masalan: Yozgi ta’til rejasi",
    noteBodyLabel: "Batafsil qayd", noteBodyPlaceholder: "Rejangiz yoki eslatmangizni yozing…",
    noteSave: "Qaydni saqlash", noteUpdate: "O‘zgarishni saqlash", noteEditingTitle: "Qaydni tahrirlash", noteCancelEdit: "Bekor qilish",
    notesListTitle: "Saqlangan qaydlar", notesEmpty: "Hozircha qayd yo‘q. Birinchi rejangizni yozib qo‘ying.",
    noteEdit: "Tahrirlash", noteDelete: "O‘chirish", noteDeleteConfirm: "Bu qaydni o‘chirmoqchimisiz?",
    notesCountLabel: "Saqlangan qaydlar soni: {count}", noteCreatedLabel: "Yaratilgan: {date}",
    debtsEyebrow: "QARZLARNI NAZORAT QILISH", debtsPageTitle: "Qarzlar",
    debtsPageDescription: "Berilgan va olingan qarzlarni xarajatlardan alohida kuzating.",
    debtFormTitle: "Qarz qo‘shish", debtDirectionLabel: "Qarz turi", debtLent: "Qarz berdim", debtBorrowed: "Qarz oldim",
    debtPersonLabel: "Kim bilan?", debtPersonPlaceholder: "Ism yoki izoh", debtAmountLabel: "Summa",
    debtAmountPlaceholder: "Masalan: 100 000", debtCurrencyLabel: "Valyuta", debtSave: "Qarzni saqlash",
    debtPersonError: "Qarz kim bilan bo‘lganini yozing.", debtAmountError: "Musbat summa kiriting. UZSda butun, boshqa valyutalarda 2 tagacha kasr raqami mumkin.",
    debtUpdate: "O‘zgarishni saqlash", debtEditingTitle: "Qarzni tahrirlash", debtCancelEdit: "Bekor qilish",
    debtsListTitle: "Qarzlar ro‘yxati", debtsSeparateNote: "Bu yozuvlar xarajat va byudjet hisobiga kiritilmaydi.",
    debtsEmpty: "Hozircha qarz qayd etilmagan.", debtStatusPending: "Kutilmoqda",
    debtStatusLentSettled: "Qaytarildi", debtStatusBorrowedSettled: "Qaytarib berdim",
    debtSettleLent: "Qaytdi deb belgilash", debtSettleBorrowed: "Qaytardim deb belgilash",
    debtReopen: "Ochiq deb belgilash", debtEdit: "Tahrirlash", debtDelete: "O‘chirish",
    debtDeleteConfirm: "Bu qarz yozuvini o‘chirmoqchimisiz?", debtsCountLabel: "Qarzlar soni: {count}",
    budgetEyebrow: "REJALASHTIRISH", budgetPageTitle: "Byudjet",
    budgetPageDescription: "Oylik pulingizni belgilang va kategoriyalar bo‘yicha taqsimlang.",
    budgetSetupTitle: "Oylik reja", budgetSetupDescription: "Limit va kategoriya rejalari shu qurilmada saqlanadi.",
    budgetMonthLabel: "Oy", availableMoneyLabel: "Shu oy uchun ajratilgan pul",
    saveBudget: "Byudjetni saqlash", budgetPlannedLabel: "Umumiy oylik limit",
    budgetSpentLabel: "Shu oy sarflandi", budgetRemainingLabel: "Qolgan pul",
    budgetUnassignedLabel: "Taqsimlanmagan pul", budgetProgressLabel: "Oylik byudjet sarfi",
    budgetEnterAmount: "Oylik pul miqdorini kiriting, PennyGuard sarf va qoldiqni hisoblaydi.",
    budgetUsedMessage: "Umumiy limitning {percent}% sarflandi.",
    budgetNearMessage: "Diqqat: umumiy limitning {percent}% sarflandi. Qolgan pul: {amount}.",
    budgetReachedMessage: "Oylik limit to‘liq ishlatildi. Bu oy uchun ajratilgan pul tugadi.",
    budgetExceededMessage: "Oylik limitdan {amount} ko‘p sarflandi.",
    categoryNearMessage: "Limitga yaqin", categoryReachedMessage: "Limit to‘liq ishlatildi", categoryExceededMessage: "Limitdan oshdi",
    expenseCurrencyLabel: "Xarajat valyutasi", primaryCurrencyLabel: "Asosiy valyuta",
    currencyRateRequired: "Bu valyutada hisoblash uchun kurs yuklanishini kuting yoki UZS tanlang.",
    categorySpentOfLimit: "Sarflandi: {spent} · Limit: {limit}",
    categoryRemainingAmount: "Qoldi: {amount}",
    unallocatedMessage: "Kategoriyalarga ajratilmagan pul: {amount}.",
    allocationExceededMessage: "Kategoriya limitlari umumiy byudjetdan {amount} ga oshdi.",
    categoryBudgetTitle: "Kategoriya limitlari",
    categoryBudgetDescription: "Har bir kategoriyaga qancha sarflashni rejalayotganingizni belgilang.",
    categoryLimitLabel: "Kategoriya limiti", saveCategoryLimit: "Limitni saqlash",
    chooseBudgetCategory: "Kategoriyani tanlang", budgetAmountError: "Musbat summa kiriting. UZSda butun, boshqa valyutalarda 2 tagacha kasr raqami mumkin.",
    budgetAmountPlaceholder: "Masalan: 3 000 000", categoryLimitPlaceholder: "Masalan: 500 000",
    categoryLimitError: "Kategoriya va musbat limitni tanlang.", noCategoryBudgets: "Hali kategoriya limitlari kiritilmagan.",
    customCategoryLabel: "Yangi kategoriya", customCategoryPlaceholder: "Masalan: Kiyim-kechak",
    addCustomCategory: "Kategoriya qo‘shish", customCategoryError: "Kategoriya nomini kiriting.",
    duplicateCategoryError: "Bu kategoriya allaqachon mavjud.",
    manageCategoriesTitle: "O‘z kategoriyalarim", noCustomCategories: "Hali shaxsiy kategoriya qo‘shilmagan.",
    editCategory: "Nomini o‘zgartirish", deleteCategory: "O‘chirish", saveCategory: "Saqlash", cancelEdit: "Bekor qilish",
    categoryNamePrompt: "Yangi kategoriya nomi", categoryDeleteConfirm: "Kategoriyani o‘chirasizmi? Eski xarajatlar ‘Boshqa’ga o‘tkaziladi, shu kategoriya limitlari olib tashlanadi.",
    profileEyebrow: "SHAXSIY SOZLAMALAR", profilePageTitle: "Profil va sozlamalar",
    profilePageDescription: "PennyGuard ko‘rinishini va profilingizni o‘zingizga moslang.",
    profileDetailsTitle: "Profil ma’lumotlari", profileNameLabel: "Ismingiz",
    profileNamePlaceholder: "Masalan: Ali", saveProfile: "Profilni saqlash",
    nicknameLabel: "Taxallus", nicknamePlaceholder: "Masalan: Oybek", saveNickname: "Taxallusni saqlash",
    welcomeEyebrow: "BUGUNGI QADAM", welcomeTitle: "Xush kelibsiz, {name}!", welcomeGeneric: "Xush kelibsiz!",
    welcomeMessages: ["Bugungi kichik qadam ertangi rejangizni osonlashtiradi.", "Har bir qayd pulingiz haqida aniqroq tasavvur beradi.", "Rejangizni o‘zingizga moslang — PennyGuard hisob-kitobni bajaradi.", "Bugun sarflaringizni ko‘rib chiqishga yaxshi fursat."],
    welcomeSettingLabel: "Taxallus bilan kutib olish", welcomeSettingHint: "Bosh sahifada har kuni qisqa, iliq xabar ko‘rsatiladi.", welcomeEnabledLabel: "Yoqilgan",
    introReplayLabel: "Sayt tanishtiruvi", introReplayHint: "Asosiy imkoniyatlar bo‘yicha qisqa yo‘riqnoma.", introReplayButton: "Tanishtiruvni ko‘rish",
    dataToolsTitle: "Ma’lumotlar fayli", dataToolsDescription: "JSON fayl barcha PennyGuard ma’lumotlaringizning zaxira nusxasini oladi. CSV xarajatlarni jadvalda ochish yoki boshqa nusxaga kiritish uchun qulay.",
    exportJsonButton: "JSON zaxira nusxasini yuklab olish", exportCsvButton: "Xarajatlarni CSV qilib yuklab olish", importJsonButton: "JSON zaxirasini yuklash", importCsvButton: "Xarajatlarni CSV faylidan kiritish",
    dataToolsWarning: "JSON importi mavjud ma’lumotlarni almashtiradi. CSV importi xarajatlarni ro‘yxatga qo‘shadi; bir CSV faylni qayta import qilsangiz, xarajatlar takror qo‘shiladi. Zaxira faylini xavfsiz joyda saqlang.",
    exportDone: "Fayl yuklab olindi.", importInvalid: "Bu zaxira faylini o‘qib bo‘lmadi. PennyGuard’dan olingan JSON faylni tanlang.",
    importConfirm: "Zaxira faylidagi ma’lumotlar shu brauzerdagi PennyGuard ma’lumotlarini almashtiradi. Davom etasizmi?",
    importDone: "Ma’lumotlar tiklandi. Sahifa yangilanadi.", importFailed: "Ma’lumotlarni tiklab bo‘lmadi. Hozirgi ma’lumotlar saqlab qolindi.",
    csvExpenseName: "Xarajat", csvCategory: "Kategoriya", csvDate: "Sana", csvEnteredAmount: "Kiritilgan summa", csvCurrency: "Valyuta", csvUzsAmount: "So‘mdagi qiymati", csvRate: "Ishlatilgan kurs", csvId: "Yozuv raqami", csvCategoryId: "Kategoriya raqami",
    csvImportConfirm: "CSV faylidagi xarajatlar mavjud xarajatlar ro‘yxatiga qo‘shiladi. Ular almashtirilmaydi. Davom etasizmi?",
    csvImportDone: "CSV faylidan {count} ta xarajat kiritildi.", csvImportInvalid: "CSV faylini o‘qib bo‘lmadi. PennyGuard’dan yuklab olingan xarajatlar CSV faylini tanlang.",
    expensesStorageCorrupt: "Oldin saqlangan xarajatlar o‘qilmadi. Sayt davom etadi; buzilgan nusxa saqlandi. Yangi o‘zgarish kiritishdan oldin JSON zaxira nusxasini yuklab oling.",
    introEyebrow: "BOSHLASH UCHUN QISQA YO‘RIQNOMA", introTitle: "PennyGuard bilan tanishing",
    introDescription: "Xarajatlarni qayd eting, oylik reja tuzing va pulingiz qayerga sarflanayotganini ko‘ring.",
    introStepOneTitle: "Xarajatni yozing", introStepOneText: "Summa, kategoriya va sanani kiriting.",
    introStepTwoTitle: "Byudjet belgilang", introStepTwoText: "Oylik pulni rejalashtirib, sarfni kuzating.",
    introStepThreeTitle: "Ma’lumotni o‘zingiz boshqaring", introStepThreeText: "Ma’lumotlar brauzeringizda saqlanadi. JSON faylga zaxiralashingiz mumkin.",
    introSkip: "Hozircha o‘tkazib yuborish", introStart: "Boshlash", introDisclaimer: "Sinov nusxasi: haqiqiy moliyaviy ma’lumot kiritmang.",
    profilePhotoTitle: "Profil rasmi", profilePhotoHint: "Rasm faqat shu brauzerda saqlanadi.",
    choosePhoto: "Rasm tanlash", removePhoto: "Rasmni olib tashlash",
    avatarButtonLabel: "Profil va sozlamalarni ochish", photoError: "8 MB gacha bo‘lgan PNG, JPG yoki WebP rasm tanlang.",
    savedButton: "✓ Saqlandi", profileSaved: "Profil ma’lumotlari saqlandi.", nicknameSaved: "Taxallus saqlandi.", aboutTitle: "PennyGuard haqida",
    aboutDescription: "PennyGuard kundalik xarajatlarni qayd etish, oylik pulni rejalashtirish va sarflarni tushunishga yordam beradigan shaxsiy moliya loyihasi.",
    aboutHowItWorks: "Xarajatlaringizni sana va kategoriya bilan kiriting. PennyGuard jami sarf, byudjet qoldig‘i va hisobotlarni hisoblaydi.",
    aboutEyebrow: "PENNYGUARD · SHAXSIY MOLIYA TIZIMI",
    aboutHeroTitle: "Pulning har biri bir maqsadga.",
    aboutHeroText: "Mayda xarajatlar ham qayerga ketayotganini bilsang, tanlov o‘zingda. PennyGuard kundalik sarfni ko‘rinarli, rejalashni esa yengil qiladi.",
    aboutHeroAction: "Rejangni ko‘r", aboutStoryEyebrow: "G‘OYA",
    aboutStoryTitle: "Nazorat aybdor qilish uchun emas.",
    aboutStoryText: "Pul qayerga ketayotganini ko‘rish — o‘zingni cheklash degani emas. Bu keyingi qarorni ongli tanlash uchun kerak. PennyGuard xarajatlarni qayd etadi, byudjetni hisoblaydi va umumiy manzarani ko‘rsatadi.",
    aboutPrincipleOneTitle: "Aniqlik", aboutPrincipleOneText: "Xarajat, kategoriya va davr — hammasi bir qarashda.",
    aboutPrincipleTwoTitle: "O‘zing boshqar", aboutPrincipleTwoText: "Oylik reja va kategoriya limitlarini o‘zing belgilaysan.",
    aboutPrincipleThreeTitle: "Avval maxfiylik", aboutPrincipleThreeText: "Hozirgi beta’da ma’lumotlar shu brauzerda qoladi.",
    aboutCreditsEyebrow: "YARATUVCHI HAQIDA", aboutCreditsTitle: "Bu g‘oya qanday PennyGuard’ga aylandi?",
    aboutCreditsText: "PennyGuard — mening birinchi loyiham. Uni kundalik xarajatlarni qayd etish va byudjetni tushunarli boshqarishga yordam beradigan vosita yaratish uchun boshladim. Jarayon davomida dasturlash va qulay mahsulot yaratishni o‘rganyapman.",
    aboutAuthorRole: "LOYIHA MUALLIFI", aboutAiRole: "AI YORDAMCHISI", aboutCollaboration: "Navo",
    aboutFictionNote: "PennyGuard — mustaqil o‘quv loyihasi. G‘oya va muhim qarorlarni muallif belgilaydi, ishlab chiqish jarayonida esa AI yordamchisidan foydalaniladi. Hozircha ma’lumotlar faqat shu brauzerda saqlanadi.",
    appearanceSettingsTitle: "Ko‘rinish va til", themeSettingLabel: "Rang rejimi",
    colorPaletteLabel: "Rang uyg‘unligi", paletteEmerald: "Zumrad", paletteOcean: "Dengiz", paletteViolet: "Binafsha", paletteAmber: "Qahrabo", paletteRose: "Atirgul",
    brandHomeLabel: "PennyGuard — bosh sahifa", footerDescription: "PennyGuard — kundalik xarajatlarni rejalashga yordam beradigan shaxsiy loyiha.",
    footerAboutAuthor: "Loyiha va muallif haqida", footerPrivacy: "Ma’lumotlar faqat shu brauzerda saqlanadi.", footerBetaNotice: "Sinov nusxasi. Haqiqiy moliyaviy ma’lumot kiritmang.",
    footerFaqTitle: "FAQ · Ko‘p so‘raladigan savollar", faqStorageQuestion: "Ma’lumotlar qayerda saqlanadi?", faqStorageAnswer: "Xarajatlar shu qurilmadagi brauzerda saqlanadi. Hozircha serverga yuborilmaydi.", faqSafetyQuestion: "Haqiqiy pul ma’lumotlarini kiritsam bo‘ladimi?", faqSafetyAnswer: "Yo‘q. Bu sinov nusxasi, shuning uchun faqat o‘ylab topilgan summalardan foydalaning.", faqRatesQuestion: "Valyuta kurslari bank kurslari bilan bir xilmi?", faqRatesAnswer: "Yo‘q. Saytda Markaziy bankning rasmiy kurslari ko‘rsatiladi; bankning sotib olish va sotish kurslari farq qilishi mumkin.", footerCopyright: "© 2026 PennyGuard · Har kungi moliyaviy hamrohingiz",
    privacyNote: "Ma’lumotlar shu brauzerda saqlanadi", summaryLabel: "Xarajatlar ko‘rsatkichlari",
    totalLabel: "Jami xarajat", todayLabel: "Bugungi xarajat", periodTotalLabel: "Tanlangan davr jami",
    averageLabel: "O‘rtacha kunlik", reportTitle: "Hisobot", reportModeLabel: "Hisobot turi:",
    monthMode: "Oy bo‘yicha", rangeMode: "Sana oralig‘i bo‘yicha", monthLabel: "Oyni tanlang:",
    startDateLabel: "Boshlanish sanasi:", endDateLabel: "Tugash sanasi:", showReport: "Hisobotni ko‘rsatish",
    categoryFilterLabel: "Kategoriya bo‘yicha filtrlash", allCategories: "Barchasi",
    categoryTotalsTitle: "Kategoriyalar bo‘yicha", chartTitle: "Xarajatlar diagrammasi",
    chartAria: "Tanlangan davr xarajatlari kategoriyalar diagrammasi", newExpenseTitle: "Yangi xarajat",
    expenseNameLabel: "Xarajat nomi:", expenseNamePlaceholder: "Masalan: Oshxonada tushlik",
    foodCategoryHint: "Ovqat xarajati bo‘lsa, turini yozing: masalan, tushlik.",
    categoryLabel: "Kategoriya", chooseCategory: "Kategoriyani tanlang", amountLabel: "Summa:",
    amountPlaceholder: "Masalan: 20 000", dateLabel: "Sana:", addExpense: "Xarajat qo‘shish",
    quickExpensesTitle: "Oxirgi xarajatlardan tez tanlash",
    quickExpensesDescription: "Tanlasangiz, nomi, kategoriyasi va valyutasi to‘ladi. Summani o‘zingiz kiriting.",
    quickExpenseSelected: "Xarajat tanlandi. Endi summani kiriting.",
    expenseSavedUndoMessage: "Xarajat saqlandi.", undoExpense: "Bekor qilish", expenseUndone: "Xarajat bekor qilindi.",
    recurringTitle: "Takroriy xarajat eslatmalari", recurringDescription: "To‘lov kuni kelganda saytga kirganingizda eslatamiz. Xarajat faqat tasdiqlaganingizda qo‘shiladi.",
    recurringNamePlaceholder: "Masalan: Internet to‘lovi", recurringAmountPlaceholder: "Masalan: 100 000", recurringFrequencyLabel: "Takrorlanishi", recurringWeekly: "Har hafta", recurringMonthly: "Har oy", recurringNextDateLabel: "Keyingi eslatma sanasi", recurringAdd: "Eslatma qo‘shish", recurringEmpty: "Hozircha eslatma yo‘q.", recurringDue: "To‘lov vaqti keldi", recurringUpcoming: "Keyingi sana", recurringAddExpense: "Xarajat sifatida kiritish", recurringRemove: "Eslatmani o‘chirish", recurringSaved: "Eslatma saqlandi.", recurringRateError: "Kurs mavjud emas. Internetga ulang yoki UZS valyutasini tanlang.",
    recurringDashboardTitle: "To‘lov eslatmalari", recurringDashboardAction: "Eslatmalarni ko‘rish", recurringDueSummary: "To‘lov vaqti kelgan eslatmalar: {items}.", recurringAmountInvalid: "Musbat va tanlangan valyutaga mos summani kiriting.",
    chooseDate: "Sanani tanlang", chooseMonth: "Oyni tanlang:",
    previousMonth: "Oldingi oy", nextMonth: "Keyingi oy",
    previousYear: "Oldingi yil", nextYear: "Keyingi yil", todayLabel: "Bugun",
    currentMonthLabel: "Joriy oy",
    saveChanges: "O‘zgarishni saqlash", expenseListTitle: "Xarajatlar ro‘yxati",
    feedbackEyebrow: "PENNYGUARD · FIKR SIGNALI", feedbackTitle: "Fikringizni eshitmoqchimiz",
    feedbackPromptDashboard: "Bosh sahifadagi ko‘rsatkichlar pul holatingizni tez tushunishga yordam berdimi?",
    feedbackPromptExpenses: "Xarajat qo‘shish, tahrirlash va o‘chirish jarayoni tushunarlimi?",
    feedbackPromptBudget: "Oylik va kategoriya limitlarini belgilash sizga qulay bo‘ldimi?",
    feedbackPromptReports: "Hisobot, filtr va diagramma xarajatlaringizni tushunishga yordam berdimi?",
    feedbackPromptAbout: "PennyGuard g‘oyasi va dizayni sizda qanday taassurot qoldirdi?",
    feedbackPromptProfile: "Profil, til va ko‘rinish sozlamalarini topish oson bo‘ldimi?",
    feedbackPromptCurrencies: "Valyuta kurslarini ko‘rish va tushunish qulay bo‘ldimi?",
    feedbackPromptTrash: "O‘chirilgan xarajatlarni topish va qaytarish oson bo‘ldimi?",
    feedbackPromptNotes: "Rejalar va qaydlarni yozish, saqlash qulay bo‘ldimi?",
    feedbackPromptDebts: "Qarzlarni kiritish va qaytganini belgilash qulay bo‘ldimi?",
    feedbackDescription: "Qaysi qismi qulay bo‘ldi yoki nimani yaxshilash kerak? Qisqa fikringiz keyingi versiyani yaxshilashga yordam beradi.",
    feedbackButton: "Fikr bildirish", chartEmpty: "Diagramma uchun xarajat yo‘q.",
    listEmpty: "Tanlangan davrda xarajat topilmadi.", datePrefix: "Sana:", edit: "Tahrirlash",
    delete: "O‘chirish", deleteConfirm: "Bu xarajat savatga ko‘chirilsinmi? U 14 kun ichida qaytarilishi mumkin.",
    reportDateError: "Hisobot uchun oy yoki to‘g‘ri sana oralig‘ini tanlang.",
    expenseError: "Xarajat nomi, sana va musbat butun summani kiriting.",
    expenseNameRequired: "Xarajat nomini kiriting.", expenseCategoryRequired: "Kategoriyani tanlang.",
    expenseAmountRequired: "Musbat summa kiriting. UZSda butun, boshqa valyutalarda 2 tagacha kasr raqami mumkin.", expenseDateRequired: "Sanani tanlang.",
    chartImageLabel: "Kategoriyalar bo‘yicha xarajatlar diagrammasi", chartCenterLabel: "Jami xarajat",
    category: {
      ovqat: ["Ovqat", "Ovqat"], avtobus: ["Avtobus", "Transport — avtobus"],
      taksi: ["Taksi", "Transport — taksi"], uy: ["Uy-ro‘zg‘or", "Uy-ro‘zg‘or"],
      talim: ["Ta’lim", "Ta’lim"], aloqa: ["Aloqa", "Aloqa"], sogliq: ["Sog‘liq", "Sog‘liq"],
      kiyim: ["Kiyim-kechak", "Kiyim-kechak"],
      boshqa: ["Boshqa", "Boshqa"]
    }
  },
  ru: {
    languageLabel: "Язык", dashboardHeading: "Ваши финансы", tagline: "Управляйте ежедневными расходами проще.",
    darkMode: "Тёмная тема", lightMode: "Светлая тема",
    switchToDark: "Включить тёмную тему", switchToLight: "Включить светлую тему",
    mainNavLabel: "Главное меню", menuOpenLabel: "Открыть меню", menuCloseLabel: "Закрыть меню", navDashboard: "Главная", navExpenses: "Расходы", navTrash: "Удалённые", navNotes: "Планы и заметки", navDebts: "Долги",
    navBudget: "Бюджет", navReports: "Отчёты", navCurrencies: "Курсы валют", navAbout: "О проекте", navProfile: "Профиль и настройки",
    currencyEyebrow: "ЕЖЕДНЕВНЫЕ ДАННЫЕ", currencyPageTitle: "Курсы валют",
    currencyPageDescription: "Официальные курсы Центрального банка.", currencyStripLabel: "Курсы валют",
    officialRatesLabel: "Официальные курсы", viewAllRates: "Все курсы", refreshRates: "Обновить",
    rateLoading: "Загружаем курсы…", rateUpdated: "Дата курса: {date}", ratePerUnit: "Официальная стоимость одной единицы в сумах",
    rateUpdatedAt: "Время обновления: {time}", rateUnavailable: "Не удалось загрузить курсы.",
    rateUsingSaved: "Не удалось обновить через интернет. Показан сохранённый курс.",
    rateAutoRefresh: "Пока страница открыта, курсы автоматически проверяются каждые 24 часа.",
    rateEmpty: "Данные о курсах пока недоступны.", currencySourceNote: "Источник: Центральный банк Республики Узбекистан. Официальный курс может отличаться от цены покупки или продажи в банке.",
    dashboardSectionEyebrow: "СЕГОДНЯ", dashboardSectionDescription: "Следите за расходами и планами в одном месте.",
    weeklySummaryTitle: "Последние 7 дней", weeklySummaryDescription: "Краткий обзор расходов за неделю.", weeklyTotalLabel: "Всего за 7 дней", weeklyAverageLabel: "В среднем за день", weeklyTopCategoryLabel: "Самая затратная категория", weeklyNoCategory: "Расходов пока нет",
    quickAddExpense: "+ Добавить расход", reportsEyebrow: "АНАЛИЗ И РЕЗУЛЬТАТЫ",
    reportsPageTitle: "Отчёты", reportsPageDescription: "Анализируйте расходы по периоду и категории.",
    expensesEyebrow: "ЕЖЕДНЕВНЫЙ КОНТРОЛЬ", expensesPageTitle: "Расходы",
    expensesPageDescription: "Добавляйте новые расходы и управляйте сохранёнными.",
    trashEyebrow: "ВОССТАНОВЛЕНИЕ", trashPageTitle: "Корзина расходов",
    trashPageDescription: "Удалённые расходы можно восстановить в течение 14 дней.",
    trashPanelTitle: "Недавно удалённые расходы", trashRetentionNote: "Через 14 дней расходы из корзины удаляются автоматически.",
    trashCountLabel: "Расходов в корзине: {count}", trashDaysLeft: "Осталось дней: {days}",
    trashEmptyMessage: "Корзина пока пуста.", trashRestore: "Восстановить", trashDeleteForever: "Удалить навсегда",
    trashDeleteConfirm: "Удалить этот расход навсегда? Его нельзя будет восстановить.",
    notesEyebrow: "ПЛАНЫ И ИДЕИ", notesPageTitle: "Планы и заметки",
    notesPageDescription: "Планы и напоминания хранятся в браузере этого устройства отдельно от расходов.",
    noteFormTitle: "Новая заметка", noteTitleLabel: "Заголовок", noteTitlePlaceholder: "Например: План на летний отпуск",
    noteBodyLabel: "Подробности", noteBodyPlaceholder: "Запишите свой план или напоминание…",
    noteSave: "Сохранить заметку", noteUpdate: "Сохранить изменения", noteEditingTitle: "Редактирование заметки", noteCancelEdit: "Отмена",
    notesListTitle: "Сохранённые заметки", notesEmpty: "Заметок пока нет. Добавьте свой первый план.",
    noteEdit: "Изменить", noteDelete: "Удалить", noteDeleteConfirm: "Удалить эту заметку?",
    notesCountLabel: "Сохранённых заметок: {count}", noteCreatedLabel: "Создано: {date}",
    debtsEyebrow: "УЧЁТ ДОЛГОВ", debtsPageTitle: "Долги",
    debtsPageDescription: "Отслеживайте данные взаймы и взятые в долг суммы отдельно от расходов.",
    debtFormTitle: "Добавить долг", debtDirectionLabel: "Тип долга", debtLent: "Я одолжил(а)", debtBorrowed: "Я взял(а) в долг",
    debtPersonLabel: "С кем?", debtPersonPlaceholder: "Имя или примечание", debtAmountLabel: "Сумма",
    debtAmountPlaceholder: "Например: 100 000", debtCurrencyLabel: "Валюта", debtSave: "Сохранить долг",
    debtPersonError: "Укажите, с кем связан долг.", debtAmountError: "Введите положительную сумму. Для UZS используйте целое число, для других валют — до двух знаков после запятой.",
    debtUpdate: "Сохранить изменения", debtEditingTitle: "Изменить запись о долге", debtCancelEdit: "Отмена",
    debtsListTitle: "Список долгов", debtsSeparateNote: "Эти записи не учитываются в расходах и бюджете.",
    debtsEmpty: "Записей о долгах пока нет.", debtStatusPending: "Ожидает возврата",
    debtStatusLentSettled: "Возвращено", debtStatusBorrowedSettled: "Я вернул(а)",
    debtSettleLent: "Отметить как возвращённое", debtSettleBorrowed: "Отметить как возвращённое",
    debtReopen: "Отметить как открытый долг", debtEdit: "Изменить", debtDelete: "Удалить",
    debtDeleteConfirm: "Удалить эту запись о долге?", debtsCountLabel: "Количество долгов: {count}",
    budgetEyebrow: "ПЛАНИРОВАНИЕ", budgetPageTitle: "Бюджет",
    budgetPageDescription: "Укажите сумму на месяц и распределите её по категориям.",
    budgetSetupTitle: "План на месяц", budgetSetupDescription: "Лимит и планы категорий сохраняются на этом устройстве.",
    budgetMonthLabel: "Месяц", availableMoneyLabel: "Деньги на этот месяц",
    saveBudget: "Сохранить бюджет", budgetPlannedLabel: "Общий лимит на месяц",
    budgetSpentLabel: "Потрачено за месяц", budgetRemainingLabel: "Осталось",
    budgetUnassignedLabel: "Не распределено", budgetProgressLabel: "Расход месячного бюджета",
    budgetEnterAmount: "Введите сумму на месяц, PennyGuard рассчитает расходы и остаток.",
    budgetUsedMessage: "Потрачено {percent}% общего лимита.",
    budgetNearMessage: "Внимание: использовано {percent}% лимита. Осталось: {amount}.",
    budgetReachedMessage: "Месячный лимит полностью использован. Деньги, выделенные на этот месяц, закончились.",
    budgetExceededMessage: "Превышение месячного лимита на {amount}.",
    categoryNearMessage: "Лимит почти достигнут", categoryReachedMessage: "Лимит полностью использован", categoryExceededMessage: "Лимит превышен",
    categorySpentOfLimit: "Потрачено: {spent} · Лимит: {limit}",
    categoryRemainingAmount: "Осталось: {amount}",
    unallocatedMessage: "Не распределено по категориям: {amount}.",
    allocationExceededMessage: "Лимиты категорий превышают общий бюджет на {amount}.",
    categoryBudgetTitle: "Лимиты категорий",
    categoryBudgetDescription: "Укажите планируемый лимит расходов для каждой категории.",
    categoryLimitLabel: "Лимит категории", saveCategoryLimit: "Сохранить лимит",
    chooseBudgetCategory: "Выберите категорию", budgetAmountError: "Введите положительную сумму. Для UZS — целое число, для других валют — до 2 знаков после запятой.",
    expenseCurrencyLabel: "Валюта расхода", primaryCurrencyLabel: "Основная валюта",
    currencyRateRequired: "Дождитесь загрузки курса для этой валюты или выберите UZS.",
    budgetAmountPlaceholder: "Например: 3 000 000", categoryLimitPlaceholder: "Например: 500 000",
    categoryLimitError: "Выберите категорию и положительный лимит.", noCategoryBudgets: "Лимиты категорий пока не заданы.",
    customCategoryLabel: "Новая категория", customCategoryPlaceholder: "Например: Одежда",
    addCustomCategory: "Добавить категорию", customCategoryError: "Введите название категории.",
    duplicateCategoryError: "Такая категория уже существует.",
    manageCategoriesTitle: "Мои категории", noCustomCategories: "Пользовательских категорий пока нет.",
    editCategory: "Изменить название", deleteCategory: "Удалить", saveCategory: "Сохранить", cancelEdit: "Отмена",
    categoryNamePrompt: "Новое название категории", categoryDeleteConfirm: "Удалить категорию? Старые расходы будут перенесены в «Другое», лимиты этой категории будут удалены.",
    profileEyebrow: "ЛИЧНЫЕ НАСТРОЙКИ", profilePageTitle: "Профиль и настройки",
    profilePageDescription: "Настройте PennyGuard и профиль под себя.",
    profileDetailsTitle: "Данные профиля", profileNameLabel: "Ваше имя",
    profileNamePlaceholder: "Например: Алексей", saveProfile: "Сохранить профиль",
    nicknameLabel: "Псевдоним", nicknamePlaceholder: "Например: Алексей", saveNickname: "Сохранить псевдоним",
    welcomeEyebrow: "ВАШ ШАГ НА СЕГОДНЯ", welcomeTitle: "С возвращением, {name}!", welcomeGeneric: "С возвращением!",
    welcomeMessages: ["Небольшой шаг сегодня помогает легче следовать плану завтра.", "Каждая запись помогает лучше понимать свои расходы.", "Настройте план под себя — расчёты PennyGuard выполнит за вас.", "Сегодня хороший момент, чтобы посмотреть на свои расходы."],
    welcomeSettingLabel: "Приветствие по псевдониму", welcomeSettingHint: "На главной странице будет появляться короткое тёплое сообщение.", welcomeEnabledLabel: "Включено",
    introReplayLabel: "Знакомство с сайтом", introReplayHint: "Краткая инструкция по основным возможностям.", introReplayButton: "Показать инструкцию",
    dataToolsTitle: "Файлы с данными", dataToolsDescription: "JSON-файл сохраняет резервную копию всех данных PennyGuard. CSV можно открыть в таблице или загрузить расходы из него.",
    exportJsonButton: "Скачать резервную копию JSON", exportCsvButton: "Скачать расходы в CSV", importJsonButton: "Загрузить резервную копию JSON", importCsvButton: "Загрузить расходы из CSV",
    dataToolsWarning: "Импорт JSON заменит текущие данные. Импорт CSV добавит расходы в список; повторный импорт того же CSV создаст дубликаты. Храните резервную копию в безопасном месте.",
    exportDone: "Файл скачан.", importInvalid: "Не удалось прочитать резервную копию. Выберите JSON-файл, созданный PennyGuard.",
    importConfirm: "Данные из резервной копии заменят данные PennyGuard в этом браузере. Продолжить?",
    importDone: "Данные восстановлены. Страница обновится.", importFailed: "Не удалось восстановить данные. Текущие данные сохранены.",
    csvExpenseName: "Расход", csvCategory: "Категория", csvDate: "Дата", csvEnteredAmount: "Введённая сумма", csvCurrency: "Валюта", csvUzsAmount: "Сумма в сумах", csvRate: "Использованный курс", csvId: "Номер записи", csvCategoryId: "Номер категории",
    csvImportConfirm: "Расходы из CSV будут добавлены к существующему списку. Текущие данные не заменяются. Продолжить?",
    csvImportDone: "Из CSV добавлено расходов: {count}.", csvImportInvalid: "Не удалось прочитать CSV. Выберите файл расходов, скачанный из PennyGuard.",
    expensesStorageCorrupt: "Не удалось прочитать ранее сохранённые расходы. Сайт продолжит работу, повреждённая копия сохранена. Перед новыми изменениями скачайте резервную копию JSON.",
    introEyebrow: "КОРОТКОЕ ЗНАКОМСТВО", introTitle: "Добро пожаловать в PennyGuard",
    introDescription: "Записывайте расходы, планируйте бюджет на месяц и смотрите, куда уходят деньги.",
    introStepOneTitle: "Запишите расход", introStepOneText: "Укажите сумму, категорию и дату.",
    introStepTwoTitle: "Задайте бюджет", introStepTwoText: "Запланируйте сумму на месяц и следите за расходами.",
    introStepThreeTitle: "Управляйте своими данными", introStepThreeText: "Данные хранятся в браузере. Их можно сохранить в JSON-файл.",
    introSkip: "Пропустить пока", introStart: "Начать", introDisclaimer: "Тестовая версия: не вводите реальные финансовые данные.",
    profilePhotoTitle: "Фото профиля", profilePhotoHint: "Фото хранится только в этом браузере.",
    choosePhoto: "Выбрать фото", removePhoto: "Удалить фото",
    avatarButtonLabel: "Открыть профиль и настройки", photoError: "Выберите PNG, JPG или WebP до 8 МБ.",
    savedButton: "✓ Сохранено", profileSaved: "Данные профиля сохранены.", nicknameSaved: "Псевдоним сохранён.", aboutTitle: "О PennyGuard",
    aboutDescription: "PennyGuard — проект для учёта повседневных расходов, планирования месячных средств и понимания своих трат.",
    aboutHowItWorks: "Добавляйте расходы с датой и категорией. PennyGuard рассчитает общие траты, остаток бюджета и отчёты.",
    aboutEyebrow: "PENNYGUARD · ЛИЧНАЯ ФИНАНСОВАЯ СИСТЕМА",
    aboutHeroTitle: "У каждой суммы есть цель.",
    aboutHeroText: "Когда видно, куда уходят даже небольшие суммы, выбор остаётся за вами. PennyGuard помогает замечать ежедневные траты и проще планировать бюджет.",
    aboutHeroAction: "Посмотреть план", aboutStoryEyebrow: "ИДЕЯ",
    aboutStoryTitle: "Контроль — не повод себя винить.",
    aboutStoryText: "Понимать, куда уходят деньги, не значит запрещать себе покупки. Это помогает осознанно выбирать следующий шаг. PennyGuard записывает расходы, считает бюджет и показывает общую картину.",
    aboutPrincipleOneTitle: "Ясность", aboutPrincipleOneText: "Расходы, категории и периоды — всё видно с первого взгляда.",
    aboutPrincipleTwoTitle: "Вы управляете", aboutPrincipleTwoText: "Вы сами задаёте месячный план и лимиты категорий.",
    aboutPrincipleThreeTitle: "Приватность прежде всего", aboutPrincipleThreeText: "В текущей бета-версии данные остаются в этом браузере.",
    aboutCreditsEyebrow: "О СОЗДАТЕЛЕ", aboutCreditsTitle: "Как эта идея стала PennyGuard?",
    aboutCreditsText: "PennyGuard — мой первый проект. Я начал его как инструмент, который помогает записывать повседневные расходы и понятнее планировать бюджет. Во время работы над ним я изучаю программирование и создание удобных продуктов.",
    aboutAuthorRole: "АВТОР ПРОЕКТА", aboutAiRole: "ИИ-ПОМОЩНИК", aboutCollaboration: "Navo",
    aboutFictionNote: "PennyGuard — самостоятельный учебный проект. Идею и основные решения определяет автор, а при разработке используется помощь ИИ. Пока данные хранятся только в этом браузере.",
    appearanceSettingsTitle: "Внешний вид и язык", themeSettingLabel: "Цветовая тема",
    colorPaletteLabel: "Цветовая гамма", paletteEmerald: "Изумруд", paletteOcean: "Океан", paletteViolet: "Фиолетовый", paletteAmber: "Янтарный", paletteRose: "Розовый",
    brandHomeLabel: "PennyGuard — главная страница", footerDescription: "PennyGuard — личный проект для планирования повседневных расходов.",
    footerAboutAuthor: "О проекте и авторе", footerPrivacy: "Данные хранятся только в этом браузере.", footerBetaNotice: "Тестовая версия. Не вводите реальные финансовые данные.",
    footerFaqTitle: "FAQ · Частые вопросы", faqStorageQuestion: "Где хранятся данные?", faqStorageAnswer: "Расходы хранятся в браузере на этом устройстве. Пока они не отправляются на сервер.", faqSafetyQuestion: "Можно ли вводить реальные суммы?", faqSafetyAnswer: "Нет. Это тестовая версия, поэтому используйте только вымышленные суммы.", faqRatesQuestion: "Курсы валют совпадают с банковскими?", faqRatesAnswer: "Нет. На сайте показаны официальные курсы Центрального банка; курсы покупки и продажи в банке могут отличаться.", footerCopyright: "© 2026 PennyGuard · Ваш помощник в повседневных финансах",
    privacyNote: "Данные хранятся в этом браузере", summaryLabel: "Показатели расходов",
    totalLabel: "Всего расходов", todayLabel: "Расходы за сегодня", periodTotalLabel: "Итого за период",
    averageLabel: "В среднем за день", reportTitle: "Отчёт", reportModeLabel: "Тип отчёта:",
    monthMode: "По месяцу", rangeMode: "По диапазону дат", monthLabel: "Выберите месяц:",
    startDateLabel: "Дата начала:", endDateLabel: "Дата окончания:", showReport: "Показать отчёт",
    categoryFilterLabel: "Фильтр по категории", allCategories: "Все",
    categoryTotalsTitle: "По категориям", chartTitle: "Диаграмма расходов",
    chartAria: "Диаграмма расходов по категориям за выбранный период", newExpenseTitle: "Новый расход",
    expenseNameLabel: "Название расхода:", expenseNamePlaceholder: "Например: Обед в кафе",
    foodCategoryHint: "Если это расходы на еду, уточните вид: например, обед.",
    categoryLabel: "Категория", chooseCategory: "Выберите категорию", amountLabel: "Сумма:",
    amountPlaceholder: "Например: 20 000", dateLabel: "Дата:", addExpense: "Добавить расход",
    quickExpensesTitle: "Быстрый выбор недавних расходов",
    quickExpensesDescription: "При выборе заполнятся название, категория и валюта. Сумму введите сами.",
    quickExpenseSelected: "Расход выбран. Теперь введите сумму.",
    expenseSavedUndoMessage: "Расход сохранён.", undoExpense: "Отменить", expenseUndone: "Добавление расхода отменено.",
    recurringTitle: "Напоминания о регулярных расходах", recurringDescription: "Напомним при следующем входе в сайт. Расход добавится только после вашего подтверждения.",
    recurringNamePlaceholder: "Например: Оплата интернета", recurringAmountPlaceholder: "Например: 100 000", recurringFrequencyLabel: "Повторение", recurringWeekly: "Каждую неделю", recurringMonthly: "Каждый месяц", recurringNextDateLabel: "Дата следующего напоминания", recurringAdd: "Добавить напоминание", recurringEmpty: "Напоминаний пока нет.", recurringDue: "Пора оплатить", recurringUpcoming: "Следующая дата", recurringAddExpense: "Добавить как расход", recurringRemove: "Удалить напоминание", recurringSaved: "Напоминание сохранено.", recurringRateError: "Курс недоступен. Подключитесь к интернету или выберите UZS.",
    recurringDashboardTitle: "Напоминания об оплате", recurringDashboardAction: "Открыть напоминания", recurringDueSummary: "Наступил срок оплаты: {items}.", recurringAmountInvalid: "Введите положительную сумму в выбранной валюте.",
    chooseDate: "Выберите дату", chooseMonth: "Выберите месяц",
    previousMonth: "Предыдущий месяц", nextMonth: "Следующий месяц",
    previousYear: "Предыдущий год", nextYear: "Следующий год", todayLabel: "Сегодня",
    currentMonthLabel: "Текущий месяц",
    saveChanges: "Сохранить изменения", expenseListTitle: "Список расходов",
    feedbackEyebrow: "PENNYGUARD · СИГНАЛ ОТЗЫВА", feedbackTitle: "Нам важно ваше мнение",
    feedbackPromptDashboard: "Помогают ли показатели на главной быстро понять состояние ваших денег?",
    feedbackPromptExpenses: "Понятно ли добавлять, редактировать и удалять расходы?",
    feedbackPromptBudget: "Удобно ли задавать месячный бюджет и лимиты категорий?",
    feedbackPromptReports: "Помогают ли отчёт, фильтр и диаграмма понять ваши расходы?",
    feedbackPromptAbout: "Какое впечатление оставили идея и дизайн PennyGuard?",
    feedbackPromptProfile: "Легко ли найти настройки профиля, языка и оформления?",
    feedbackPromptCurrencies: "Удобно ли смотреть и понимать курсы валют?",
    feedbackPromptTrash: "Удобно ли находить и восстанавливать удалённые расходы?",
    feedbackPromptNotes: "Удобно ли создавать и сохранять планы и заметки?",
    feedbackPromptDebts: "Удобно ли добавлять долги и отмечать их возврат?",
    feedbackDescription: "Что было удобно и что стоит улучшить? Ваш отзыв поможет сделать следующую версию лучше.",
    feedbackButton: "Оставить отзыв", chartEmpty: "Нет расходов для диаграммы.",
    listEmpty: "За выбранный период расходов нет.", datePrefix: "Дата:", edit: "Изменить",
    delete: "Удалить", deleteConfirm: "Переместить расход в корзину? Его можно восстановить в течение 14 дней.",
    reportDateError: "Выберите месяц или корректный диапазон дат для отчёта.",
    expenseError: "Введите название расхода, дату и положительную целую сумму.",
    expenseNameRequired: "Введите название расхода.", expenseCategoryRequired: "Выберите категорию.",
    expenseAmountRequired: "Введите положительную сумму. Для UZS — целое число, для других валют — до 2 знаков после запятой.", expenseDateRequired: "Выберите дату.",
    chartImageLabel: "Диаграмма расходов по категориям", chartCenterLabel: "Всего расходов",
    category: {
      ovqat: ["Еда", "Еда"], avtobus: ["Автобус", "Транспорт — автобус"],
      taksi: ["Такси", "Транспорт — такси"], uy: ["Дом и быт", "Дом и быт"],
      talim: ["Образование", "Образование"], aloqa: ["Связь", "Связь"], sogliq: ["Здоровье", "Здоровье"],
      kiyim: ["Одежда", "Одежда"],
      boshqa: ["Другое", "Другое"]
    }
  },
  en: {
    languageLabel: "Language", dashboardHeading: "Your money overview", tagline: "Manage your daily spending with clarity.",
    darkMode: "Dark mode", lightMode: "Light mode",
    switchToDark: "Switch to dark mode", switchToLight: "Switch to light mode",
    mainNavLabel: "Main menu", menuOpenLabel: "Open menu", menuCloseLabel: "Close menu", navDashboard: "Dashboard", navExpenses: "Expenses", navTrash: "Deleted items", navNotes: "Plans & notes", navDebts: "Debts",
    navBudget: "Budget", navReports: "Reports", navCurrencies: "Exchange rates", navAbout: "About", navProfile: "Profile & settings",
    currencyEyebrow: "DAILY INFORMATION", currencyPageTitle: "Exchange rates",
    currencyPageDescription: "View official rates from the Central Bank.", currencyStripLabel: "Exchange rates",
    officialRatesLabel: "Official rates", viewAllRates: "View all", refreshRates: "Refresh",
    rateLoading: "Loading rates…", rateUpdated: "Rate date: {date}", ratePerUnit: "Official value of one unit in Uzbek soum",
    rateUpdatedAt: "Updated at: {time}", rateUnavailable: "Could not load exchange rates.",
    rateUsingSaved: "Could not refresh online. Showing the saved rates.",
    rateAutoRefresh: "Rates are checked automatically every 24 hours while the page is open.",
    rateEmpty: "Exchange-rate data is not available yet.", currencySourceNote: "Source: Central Bank of the Republic of Uzbekistan. The official rate may differ from a bank’s buying or selling price.",
    dashboardSectionEyebrow: "YOUR OVERVIEW", dashboardSectionDescription: "Keep your spending and plans together in one place.",
    weeklySummaryTitle: "Last 7 days", weeklySummaryDescription: "A quick view of your spending this week.", weeklyTotalLabel: "Total for 7 days", weeklyAverageLabel: "Daily average", weeklyTopCategoryLabel: "Top spending category", weeklyNoCategory: "No expenses yet",
    quickAddExpense: "+ Add expense", reportsEyebrow: "ANALYSIS AND INSIGHTS",
    reportsPageTitle: "Reports", reportsPageDescription: "Review your spending by date range and category.",
    expensesEyebrow: "DAILY TRACKING", expensesPageTitle: "Expenses",
    expensesPageDescription: "Add a new expense or manage saved entries.",
    trashEyebrow: "RECOVER AN EXPENSE", trashPageTitle: "Recently deleted",
    trashPageDescription: "You can restore deleted expenses for up to 14 days.",
    trashPanelTitle: "Deleted expenses", trashRetentionNote: "Items are permanently removed from the bin after 14 days.",
    trashCountLabel: "Items in bin: {count}", trashDaysLeft: "Kept for {days} more days",
    trashEmptyMessage: "Your bin is empty.", trashRestore: "Restore", trashDeleteForever: "Delete forever",
    trashDeleteConfirm: "Delete this expense forever? This cannot be undone.",
    notesEyebrow: "PLANS AND IDEAS", notesPageTitle: "Plans & notes",
    notesPageDescription: "Plans and reminders are stored in this device’s browser, separately from expenses.",
    noteFormTitle: "New note", noteTitleLabel: "Title", noteTitlePlaceholder: "For example: Summer holiday plan",
    noteBodyLabel: "Details", noteBodyPlaceholder: "Write down a plan or reminder…",
    noteSave: "Save note", noteUpdate: "Save changes", noteEditingTitle: "Edit note", noteCancelEdit: "Cancel",
    notesListTitle: "Saved notes", notesEmpty: "No notes yet. Add your first plan.",
    noteEdit: "Edit", noteDelete: "Delete", noteDeleteConfirm: "Delete this note?",
    notesCountLabel: "Saved notes: {count}", noteCreatedLabel: "Created: {date}",
    debtsEyebrow: "DEBT TRACKER", debtsPageTitle: "Debts",
    debtsPageDescription: "Track money you lent or borrowed separately from expenses.",
    debtFormTitle: "Add a debt", debtDirectionLabel: "Debt type", debtLent: "I lent money", debtBorrowed: "I borrowed money",
    debtPersonLabel: "Who is it with?", debtPersonPlaceholder: "Name or note", debtAmountLabel: "Amount",
    debtAmountPlaceholder: "For example: 100,000", debtCurrencyLabel: "Currency", debtSave: "Save debt",
    debtPersonError: "Enter who the debt is with.", debtAmountError: "Enter a positive amount. Use whole numbers for UZS and up to two decimal places for other currencies.",
    debtUpdate: "Save changes", debtEditingTitle: "Edit debt", debtCancelEdit: "Cancel",
    debtsListTitle: "Debt records", debtsSeparateNote: "These records are not included in expenses or budget totals.",
    debtsEmpty: "No debt records yet.", debtStatusPending: "Awaiting repayment",
    debtStatusLentSettled: "Repaid", debtStatusBorrowedSettled: "I repaid it",
    debtSettleLent: "Mark as repaid", debtSettleBorrowed: "Mark as repaid",
    debtReopen: "Mark as outstanding", debtEdit: "Edit", debtDelete: "Delete",
    debtDeleteConfirm: "Delete this debt record?", debtsCountLabel: "Debt records: {count}",
    budgetEyebrow: "PLANNING", budgetPageTitle: "Budget",
    budgetPageDescription: "Set your monthly amount and plan it across categories.",
    budgetSetupTitle: "Monthly plan", budgetSetupDescription: "Your monthly limit and category plans stay on this device.",
    budgetMonthLabel: "Month", availableMoneyLabel: "Money available this month",
    saveBudget: "Save budget", budgetPlannedLabel: "Monthly total limit",
    budgetSpentLabel: "Spent this month", budgetRemainingLabel: "Remaining",
    budgetUnassignedLabel: "Unassigned", budgetProgressLabel: "Monthly budget usage",
    budgetEnterAmount: "Enter your monthly amount; PennyGuard will calculate spending and what remains.",
    budgetUsedMessage: "{percent}% of the overall limit has been spent.",
    budgetNearMessage: "Heads up: {percent}% of the limit is used. Remaining: {amount}.",
    budgetReachedMessage: "The monthly limit has been fully used. No money remains for this month.",
    budgetExceededMessage: "Monthly limit exceeded by {amount}.",
    categoryNearMessage: "Approaching limit", categoryReachedMessage: "Limit fully used", categoryExceededMessage: "Limit exceeded",
    categorySpentOfLimit: "Spent: {spent} · Limit: {limit}",
    categoryRemainingAmount: "Remaining: {amount}",
    unallocatedMessage: "Not assigned to categories: {amount}.",
    allocationExceededMessage: "Category limits exceed the overall budget by {amount}.",
    categoryBudgetTitle: "Category limits",
    categoryBudgetDescription: "Set the amount you plan to spend in each category.",
    categoryLimitLabel: "Category limit", saveCategoryLimit: "Save limit",
    chooseBudgetCategory: "Choose a category", budgetAmountError: "Enter a positive amount. Use whole numbers for UZS and up to 2 decimal places for other currencies.",
    expenseCurrencyLabel: "Expense currency", primaryCurrencyLabel: "Main currency",
    currencyRateRequired: "Wait for this currency’s rate to load, or choose UZS.",
    budgetAmountPlaceholder: "For example: 3 000 000", categoryLimitPlaceholder: "For example: 500 000",
    categoryLimitError: "Choose a category and a positive limit.", noCategoryBudgets: "No category limits have been set yet.",
    customCategoryLabel: "New category", customCategoryPlaceholder: "For example: Clothing",
    addCustomCategory: "Add category", customCategoryError: "Enter a category name.",
    duplicateCategoryError: "This category already exists.",
    manageCategoriesTitle: "My categories", noCustomCategories: "No custom categories yet.",
    editCategory: "Rename", deleteCategory: "Delete", saveCategory: "Save", cancelEdit: "Cancel",
    categoryNamePrompt: "New category name", categoryDeleteConfirm: "Delete this category? Existing expenses will move to Other, and this category’s limits will be removed.",
    profileEyebrow: "PERSONAL SETTINGS", profilePageTitle: "Profile & settings",
    profilePageDescription: "Personalize PennyGuard and your profile.",
    profileDetailsTitle: "Profile details", profileNameLabel: "Your name",
    profileNamePlaceholder: "For example: Alex", saveProfile: "Save profile",
    nicknameLabel: "Nickname", nicknamePlaceholder: "For example: Alex", saveNickname: "Save nickname",
    welcomeEyebrow: "YOUR NEXT STEP", welcomeTitle: "Welcome back, {name}!", welcomeGeneric: "Welcome back!",
    welcomeMessages: ["A small step today can make tomorrow’s plan easier.", "Each entry gives you a clearer picture of your spending.", "Make the plan your own — PennyGuard will handle the calculations.", "Today is a good time to review your spending."],
    welcomeSettingLabel: "Nickname greeting", welcomeSettingHint: "A short, friendly message will appear on the dashboard.", welcomeEnabledLabel: "Enabled",
    introReplayLabel: "App introduction", introReplayHint: "A quick guide to the main features.", introReplayButton: "Show introduction",
    dataToolsTitle: "Data files", dataToolsDescription: "The JSON file backs up all PennyGuard data. CSV can be opened in a spreadsheet or used to add expenses from a file.",
    exportJsonButton: "Download JSON backup", exportCsvButton: "Download expenses as CSV", importJsonButton: "Restore JSON backup", importCsvButton: "Import expenses from CSV",
    dataToolsWarning: "Importing JSON replaces the current data. Importing CSV adds expenses; importing the same CSV again will add duplicates. Keep backups somewhere safe.",
    exportDone: "File downloaded.", importInvalid: "Could not read this backup. Choose a JSON file exported from PennyGuard.",
    importConfirm: "The backup will replace the PennyGuard data in this browser. Continue?",
    importDone: "Data restored. The page will reload.", importFailed: "Could not restore the data. Your current data has been kept.",
    csvExpenseName: "Expense", csvCategory: "Category", csvDate: "Date", csvEnteredAmount: "Entered amount", csvCurrency: "Currency", csvUzsAmount: "Amount in UZS", csvRate: "Rate used", csvId: "Record ID", csvCategoryId: "Category ID",
    csvImportConfirm: "Expenses from the CSV will be added to the current list. Existing data will not be replaced. Continue?",
    csvImportDone: "Added {count} expenses from the CSV file.", csvImportInvalid: "Could not read this CSV. Choose an expenses CSV file downloaded from PennyGuard.",
    expensesStorageCorrupt: "Previously saved expenses could not be read. The site will continue, and the damaged copy was preserved. Download a JSON backup before making new changes.",
    introEyebrow: "A QUICK INTRODUCTION", introTitle: "Welcome to PennyGuard",
    introDescription: "Record expenses, plan a monthly budget, and see where your money goes.",
    introStepOneTitle: "Record an expense", introStepOneText: "Enter the amount, category, and date.",
    introStepTwoTitle: "Set a budget", introStepTwoText: "Plan your monthly amount and keep track of spending.",
    introStepThreeTitle: "Stay in control of your data", introStepThreeText: "Your data stays in this browser. You can back it up as a JSON file.",
    introSkip: "Skip for now", introStart: "Get started", introDisclaimer: "Beta version: do not enter real financial data.",
    profilePhotoTitle: "Profile photo", profilePhotoHint: "The photo is saved only in this browser.",
    choosePhoto: "Choose photo", removePhoto: "Remove photo",
    avatarButtonLabel: "Open profile and settings", photoError: "Choose a PNG, JPG, or WebP image up to 8 MB.",
    savedButton: "✓ Saved", profileSaved: "Profile details saved.", nicknameSaved: "Nickname saved.", aboutTitle: "About PennyGuard",
    aboutDescription: "PennyGuard is a personal finance project that helps track daily expenses, plan monthly spending, and understand where money goes.",
    aboutHowItWorks: "Add expenses with a date and category. PennyGuard calculates total spending, remaining budget, and reports.",
    aboutEyebrow: "PENNYGUARD · PERSONAL FINANCE SYSTEM",
    aboutHeroTitle: "Every amount has a purpose.",
    aboutHeroText: "When you can see where even small expenses go, the choice stays yours. PennyGuard makes daily spending visible and planning easier.",
    aboutHeroAction: "See your plan", aboutStoryEyebrow: "THE IDEA",
    aboutStoryTitle: "Awareness without the guilt.",
    aboutStoryText: "Knowing where your money goes is not about denying yourself. It helps you make the next choice with intention. PennyGuard records expenses, tracks your budget, and shows the bigger picture.",
    aboutPrincipleOneTitle: "Clarity", aboutPrincipleOneText: "Expenses, categories, and time periods at a glance.",
    aboutPrincipleTwoTitle: "You stay in control", aboutPrincipleTwoText: "Set your own monthly plan and category limits.",
    aboutPrincipleThreeTitle: "Privacy first", aboutPrincipleThreeText: "In this beta, your data stays in this browser.",
    aboutCreditsEyebrow: "ABOUT THE CREATOR", aboutCreditsTitle: "How did this idea become PennyGuard?",
    aboutCreditsText: "PennyGuard is my first project. I started it as a tool to record everyday expenses and make budgeting easier to understand. While building it, I am learning programming and how to create useful, easy-to-use products.",
    aboutAuthorRole: "PROJECT CREATOR", aboutAiRole: "AI ASSISTANT", aboutCollaboration: "Navo",
    aboutFictionNote: "PennyGuard is an independent learning project. The creator sets the idea and makes the key decisions, with an AI assistant used during development. For now, data stays only in this browser.",
    appearanceSettingsTitle: "Appearance and language", themeSettingLabel: "Color theme",
    colorPaletteLabel: "Color palette", paletteEmerald: "Emerald", paletteOcean: "Ocean", paletteViolet: "Violet", paletteAmber: "Amber", paletteRose: "Rose",
    brandHomeLabel: "PennyGuard — home", footerDescription: "PennyGuard is a personal project for planning everyday expenses.",
    footerAboutAuthor: "About the project and author", footerPrivacy: "Data is stored only in this browser.", footerBetaNotice: "Test version. Do not enter real financial data.",
    footerFaqTitle: "FAQ · Frequently asked questions", faqStorageQuestion: "Where is my data stored?", faqStorageAnswer: "Expenses are stored in the browser on this device. They are not sent to a server yet.", faqSafetyQuestion: "Can I enter real financial amounts?", faqSafetyAnswer: "No. This is a test version, so please use made-up amounts only.", faqRatesQuestion: "Are these the same as bank exchange rates?", faqRatesAnswer: "No. The site shows official Central Bank rates; a bank’s buying and selling rates may differ.", footerCopyright: "© 2026 PennyGuard · Your everyday money companion",
    privacyNote: "Your data stays in this browser", summaryLabel: "Spending overview",
    totalLabel: "Total spending", todayLabel: "Today’s spending", periodTotalLabel: "Selected period total",
    averageLabel: "Daily average", reportTitle: "Report", reportModeLabel: "Report type:",
    monthMode: "By month", rangeMode: "By date range", monthLabel: "Choose month:",
    startDateLabel: "Start date:", endDateLabel: "End date:", showReport: "Show report",
    categoryFilterLabel: "Filter by category", allCategories: "All",
    categoryTotalsTitle: "By category", chartTitle: "Spending chart",
    chartAria: "Spending by category for the selected period", newExpenseTitle: "New expense",
    expenseNameLabel: "Expense name:", expenseNamePlaceholder: "For example: Lunch at a café",
    foodCategoryHint: "If this is food, add a detail such as lunch.",
    categoryLabel: "Category", chooseCategory: "Choose a category", amountLabel: "Amount:",
    amountPlaceholder: "For example: 20 000", dateLabel: "Date:", addExpense: "Add expense",
    quickExpensesTitle: "Choose a recent expense",
    quickExpensesDescription: "Choosing one fills in its name, category, and currency. Enter the amount yourself.",
    quickExpenseSelected: "Expense selected. Enter the amount now.",
    expenseSavedUndoMessage: "Expense saved.", undoExpense: "Undo", expenseUndone: "Expense entry undone.",
    recurringTitle: "Recurring expense reminders", recurringDescription: "We’ll remind you when you next open the site. The expense is added only after you confirm.",
    recurringNamePlaceholder: "For example: Internet bill", recurringAmountPlaceholder: "For example: 100,000", recurringFrequencyLabel: "Repeats", recurringWeekly: "Every week", recurringMonthly: "Every month", recurringNextDateLabel: "Next reminder date", recurringAdd: "Add reminder", recurringEmpty: "No reminders yet.", recurringDue: "Payment is due", recurringUpcoming: "Next date", recurringAddExpense: "Add as an expense", recurringRemove: "Delete reminder", recurringSaved: "Reminder saved.", recurringRateError: "Rate unavailable. Connect to the internet or choose UZS.",
    recurringDashboardTitle: "Payment reminders", recurringDashboardAction: "View reminders", recurringDueSummary: "Payments due: {items}.", recurringAmountInvalid: "Enter a positive amount valid for the selected currency.",
    chooseDate: "Choose a date", chooseMonth: "Choose a month",
    previousMonth: "Previous month", nextMonth: "Next month",
    previousYear: "Previous year", nextYear: "Next year", todayLabel: "Today",
    currentMonthLabel: "This month",
    saveChanges: "Save changes", expenseListTitle: "Expense list",
    feedbackEyebrow: "PENNYGUARD · FEEDBACK SIGNAL", feedbackTitle: "We’d love your feedback",
    feedbackPromptDashboard: "Do the dashboard figures help you understand your money at a glance?",
    feedbackPromptExpenses: "Is it clear how to add, edit, and delete an expense?",
    feedbackPromptBudget: "Is it easy to set a monthly budget and category limits?",
    feedbackPromptReports: "Do the report, filters, and chart help you understand your spending?",
    feedbackPromptAbout: "What impression did PennyGuard’s idea and design leave on you?",
    feedbackPromptProfile: "Was it easy to find profile, language, and appearance settings?",
    feedbackPromptCurrencies: "Was it easy to view and understand exchange rates?",
    feedbackPromptTrash: "Was it easy to find and restore deleted expenses?",
    feedbackPromptNotes: "Was it easy to write and save plans and notes?",
    feedbackPromptDebts: "Was it easy to record debts and mark them as repaid?",
    feedbackDescription: "What felt useful, and what could be better? Your feedback will help improve the next version.",
    feedbackButton: "Share feedback", chartEmpty: "No expenses to show in the chart.",
    listEmpty: "No expenses found for this period.", datePrefix: "Date:", edit: "Edit",
    delete: "Delete", deleteConfirm: "Move this expense to the bin? You can restore it within 14 days.",
    reportDateError: "Choose a month or a valid date range for the report.",
    expenseError: "Enter an expense name, date, and a positive whole amount.",
    expenseNameRequired: "Enter an expense name.", expenseCategoryRequired: "Choose a category.",
    expenseAmountRequired: "Enter a positive amount. Use whole numbers for UZS and up to 2 decimal places for other currencies.", expenseDateRequired: "Choose a date.",
    chartImageLabel: "Spending by category chart", chartCenterLabel: "Total spending",
    category: {
      ovqat: ["Food", "Food"], avtobus: ["Bus", "Transport — bus"],
      taksi: ["Taxi", "Transport — taxi"], uy: ["Home & household", "Home & household"],
      talim: ["Education", "Education"], aloqa: ["Phone & internet", "Phone & internet"],
      sogliq: ["Health", "Health"], kiyim: ["Clothing", "Clothing"], boshqa: ["Other", "Other"]
    }
  }
};

const LANGUAGE_KEY = "pennyguard_v3_language";
const CUSTOM_CATEGORIES_KEY = "pennyguard_v3_custom_categories";
let customCategories = [];
try {
  const savedCustomCategories = JSON.parse(localStorage.getItem(CUSTOM_CATEGORIES_KEY) || "[]");
  if (Array.isArray(savedCustomCategories)) {
    customCategories = savedCustomCategories.filter(function (item) {
      return item && typeof item.id === "string" && item.id.startsWith("custom-") &&
        typeof item.name === "string" && item.name.trim().length > 0;
    });
  }
} catch (error) {
  customCategories = [];
}
const savedLanguage = localStorage.getItem(LANGUAGE_KEY);
let currentLanguage = translations[savedLanguage] ? savedLanguage : "uz";
const languageButtons = document.querySelectorAll(".language-option");
const THEME_KEY = "pennyguard_final_beta_theme";
const PALETTE_KEY = "pennyguard_final_beta_palette";
const savedTheme = localStorage.getItem(THEME_KEY);
let currentTheme = savedTheme === "dark" ? "dark" : "light";
const themeToggleButtons = document.querySelectorAll(".theme-toggle");
const PALETTES = ["emerald", "ocean", "violet", "amber", "rose"];
const savedPalette = localStorage.getItem(PALETTE_KEY);
let currentPalette = PALETTES.includes(savedPalette) ? savedPalette : "emerald";
const paletteButtons = document.querySelectorAll(".palette-option");

function t(key) {
  return translations[currentLanguage][key];
}

function applyTheme() {
  document.body.dataset.theme = currentTheme;
  document.body.dataset.palette = currentPalette;
  const switchToDark = currentTheme === "light";
  themeToggleButtons.forEach(function (button) {
    button.querySelector(".theme-toggle-label").textContent =
      switchToDark ? t("darkMode") : t("lightMode");
    button.setAttribute("aria-label", t(switchToDark ? "switchToDark" : "switchToLight"));
    button.setAttribute("aria-pressed", String(currentTheme === "dark"));
    button.querySelector("[aria-hidden='true']").textContent = switchToDark ? "☾" : "☼";
  });
}

function getCategoryLabel(category, fullLabel = false) {
  const labels = translations[currentLanguage].category[category];
  if (labels) {
    return labels[fullLabel ? 1 : 0];
  }
  const customCategory = customCategories.find(function (item) {
    return item.id === category;
  });
  return customCategory ? customCategory.name : category;
}

function getAllCategoryIds() {
  return Object.keys(translations[currentLanguage].category).concat(
    customCategories.map(function (item) { return item.id; })
  );
}

function populateExpenseCategorySelect() {
  const selectedValue = categorySelect.value;
  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.disabled = true;
  placeholder.textContent = t("chooseCategory");
  categorySelect.replaceChildren(placeholder);
  getAllCategoryIds().forEach(function (categoryId) {
    const option = document.createElement("option");
    option.value = categoryId;
    option.textContent = getCategoryLabel(categoryId, true);
    categorySelect.appendChild(option);
  });
  categorySelect.value = selectedValue;
  if (!categorySelect.value) {
    placeholder.selected = true;
  }
}

function renderCategoryFilters() {
  categoryFiltersContainer.replaceChildren();
  const allButton = document.createElement("button");
  allButton.type = "button";
  allButton.className = "category-filter";
  allButton.dataset.category = "all";
  allButton.textContent = t("allCategories");
  categoryFiltersContainer.appendChild(allButton);
  getAllCategoryIds().forEach(function (categoryId) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "category-filter";
    button.dataset.category = categoryId;
    button.textContent = getCategoryLabel(categoryId, true);
    categoryFiltersContainer.appendChild(button);
  });
  const activeButton = categoryFiltersContainer.querySelector('[data-category="' + activeCategory + '"]') || allButton;
  if (activeButton === allButton && activeCategory !== "all") {
    activeCategory = "all";
  }
  categoryFiltersContainer.querySelectorAll(".category-filter").forEach(function (button) {
    const isActive = button === activeButton;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function populateBudgetCategorySelect() {
  if (!budgetCategorySelect) {
    return;
  }

  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.disabled = true;
  placeholder.selected = true;
  placeholder.textContent = t("chooseBudgetCategory");
  budgetCategorySelect.replaceChildren(placeholder);

  getAllCategoryIds().forEach(function (categoryId) {
    const option = document.createElement("option");
    option.value = categoryId;
    option.textContent = getCategoryLabel(categoryId, true);
    budgetCategorySelect.appendChild(option);
  });
}

function renderCustomCategoryManager() {
  if (!customCategoryList) return;
  customCategoryList.replaceChildren();
  if (customCategories.length === 0) {
    const empty = document.createElement("p");
    empty.className = "budget-empty";
    empty.textContent = t("noCustomCategories");
    customCategoryList.appendChild(empty);
    return;
  }

  customCategories.forEach(function (category) {
    const row = document.createElement("div");
    row.className = "custom-category-row";
    row.dataset.categoryId = category.id;
    const name = document.createElement("strong");
    name.textContent = category.name;
    const actions = document.createElement("div");
    actions.className = "custom-category-actions";
    const edit = document.createElement("button");
    edit.type = "button";
    edit.className = "secondary-button";
    edit.dataset.action = "edit";
    edit.textContent = t("editCategory");
    edit.setAttribute("aria-label", t("editCategory") + ": " + category.name);
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "delete-button";
    remove.dataset.action = "delete";
    remove.textContent = t("deleteCategory");
    remove.setAttribute("aria-label", t("deleteCategory") + ": " + category.name);
    actions.append(edit, remove);
    row.append(name, actions);
    customCategoryList.appendChild(row);
  });
}

function applyTranslations() {
  document.documentElement.lang = currentLanguage;
  document.querySelectorAll("[data-i18n]").forEach(function (element) {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(function (element) {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach(function (element) {
    element.setAttribute("aria-label", t(element.dataset.i18nAria));
  });
  document.querySelectorAll("[data-i18n-title]").forEach(function (element) {
    element.title = t(element.dataset.i18nTitle);
  });
  renderWelcome();
  document.querySelectorAll("[data-i18n-category]").forEach(function (element) {
    element.textContent = getCategoryLabel(
      element.dataset.i18nCategory,
      element.tagName === "OPTION"
    );
  });
  populateExpenseCategorySelect();
  renderCategoryFilters();
  languageButtons.forEach(function (button) {
    const isActive = button.dataset.language === currentLanguage;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  populateBudgetCategorySelect();
  renderCustomCategoryManager();
  applyTheme();
  refreshAllDatePickers();
  renderCurrencyRates();
  renderPrimaryCurrencyMenu();
  renderExpenseCurrencyMenu();
  renderQuickExpenses();
  renderRecurringExpenses();
  renderTrash();
  renderNotes();
  renderDebts();
  if (editingNoteId) {
    noteSubmitButton.textContent = t("noteUpdate");
    noteFormHeading.textContent = t("noteEditingTitle");
  }
  if (editingDebtId) {
    debtSubmitButton.textContent = t("debtUpdate");
    debtFormHeading.textContent = t("debtEditingTitle");
  }
}

const form = document.querySelector("#expense-form");
const nameInput = document.querySelector("#expense-name");
const categorySelect = document.querySelector("#expense-category");
const amountInput = document.querySelector("#expense-amount");
const expenseCurrencySelect = document.querySelector("#expense-currency");
const expenseCurrencyControl = document.querySelector("#expense-currency-control");
const expenseCurrencyTrigger = document.querySelector("#expense-currency-trigger");
const expenseCurrencyCurrent = document.querySelector("#expense-currency-current");
const expenseCurrencyMenu = document.querySelector("#expense-currency-menu");
const expenseDateInput = document.querySelector("#expense-date");
const submitButton = form.querySelector('button[type="submit"]');
const expenseList = document.querySelector("#expense-list");
const trashList = document.querySelector("#trash-list");
const trashCount = document.querySelector("#trash-count");
const noteForm = document.querySelector("#note-form");
const noteFormHeading = document.querySelector("#notes-form-title");
const noteTitleInput = document.querySelector("#note-title");
const noteBodyInput = document.querySelector("#note-body");
const noteSubmitButton = document.querySelector("#note-submit");
const noteCancelEditButton = document.querySelector("#note-cancel-edit");
const notesList = document.querySelector("#notes-list");
const notesCount = document.querySelector("#notes-count");
const debtForm = document.querySelector("#debt-form");
const debtFormHeading = document.querySelector("#debt-form-heading");
const debtDirectionSelect = document.querySelector("#debt-direction");
const debtPersonInput = document.querySelector("#debt-person");
const debtAmountInput = document.querySelector("#debt-amount");
const debtCurrencySelect = document.querySelector("#debt-currency");
const debtDateInput = document.querySelector("#debt-date");
const debtSubmitButton = document.querySelector("#debt-submit");
const debtCancelEditButton = document.querySelector("#debt-cancel-edit");
const debtsList = document.querySelector("#debts-list");
const debtsCount = document.querySelector("#debts-count");
const quickExpensePanel = document.querySelector("#quick-expense-panel");
const quickExpenseOptions = document.querySelector("#quick-expense-options");
const quickExpenseStatus = document.querySelector("#quick-expense-status");
const recurringForm = document.querySelector("#recurring-form");
const recurringNameInput = document.querySelector("#recurring-name");
const recurringAmountInput = document.querySelector("#recurring-amount");
const recurringCurrencySelect = document.querySelector("#recurring-currency");
const recurringCategorySelect = document.querySelector("#recurring-category");
const recurringFrequencySelect = document.querySelector("#recurring-frequency");
const recurringNextDateInput = document.querySelector("#recurring-next-date");
const recurringList = document.querySelector("#recurring-list");
const recurringStatus = document.querySelector("#recurring-status");
const recurringDueBanner = document.querySelector("#recurring-due-banner");
const recurringDueMessage = document.querySelector("#recurring-due-message");
const expenseUndoToast = document.querySelector("#expense-undo-toast");
const expenseUndoButton = document.querySelector("#expense-undo-button");
const totalAmountElement = document.querySelector("#total-amount");
const currencyStripDate = document.querySelector("#currency-strip-date");
const currencyRateStatus = document.querySelector("#currency-rate-status");
const currencyRateCards = document.querySelector("#currency-rate-cards");
const refreshCurrencyRatesButton = document.querySelector("#refresh-currency-rates");
const currencyStripValues = {
  USD: document.querySelector("#strip-rate-usd"),
  EUR: document.querySelector("#strip-rate-eur"),
  RUB: document.querySelector("#strip-rate-rub")
};
let editingExpense = null;

const pageViews = document.querySelectorAll("[data-page-view]");
const pageLinks = document.querySelectorAll("[data-page-link]");
const sidebar = document.querySelector(".sidebar");
const menuToggle = document.querySelector("#menu-toggle");

function setSidebarMenuOpen(isOpen) {
  sidebar.classList.toggle("menu-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.dataset.i18nAria = isOpen ? "menuCloseLabel" : "menuOpenLabel";
  menuToggle.dataset.i18nTitle = menuToggle.dataset.i18nAria;
  const label = t(menuToggle.dataset.i18nAria);
  menuToggle.setAttribute("aria-label", label);
  menuToggle.title = label;
}

menuToggle.addEventListener("click", function () {
  setSidebarMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});

pageLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    if (window.matchMedia("(max-width: 640px)").matches) {
      setSidebarMenuOpen(false);
    }
  });
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    setSidebarMenuOpen(false);
    menuToggle.focus();
  }
});

function showPageFromHash() {
  const pageId = window.location.hash.slice(1);
  const targetPage = Array.from(pageViews).find(function (page) {
    return page.id === pageId;
  }) || document.querySelector('[data-page-view="dashboard"]');

  pageViews.forEach(function (page) {
    page.hidden = page !== targetPage;
  });
  pageLinks.forEach(function (link) {
    if (link.dataset.pageLink === targetPage.dataset.pageView) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  if (window.location.hash !== "#" + targetPage.id) {
    history.replaceState(null, "", window.location.pathname + window.location.search + "#" + targetPage.id);
  }
  if (window.matchMedia("(max-width: 640px)").matches) {
    setSidebarMenuOpen(false);
  }
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", showPageFromHash);
showPageFromHash();

const budgetMonthInput = document.querySelector("#budget-month");
const monthlyBudgetInput = document.querySelector("#monthly-budget");
const budgetForm = document.querySelector("#budget-form");
const budgetSpentValue = document.querySelector("#budget-spent-value");
const budgetTotalValue = document.querySelector("#budget-total-value");
const budgetRemainingValue = document.querySelector("#budget-remaining-value");
const budgetUnassignedValue = document.querySelector("#budget-unassigned-value");
const budgetOverallProgress = document.querySelector("#budget-overall-progress");
const budgetOverallTrack = document.querySelector(".budget-progress-track");
const budgetOverallNote = document.querySelector("#budget-overall-note");
const categoryBudgetForm = document.querySelector("#category-budget-form");
const budgetCategorySelect = document.querySelector("#budget-category-select");
const budgetCategoryAmountInput = document.querySelector("#budget-category-amount");
const monthlyCurrencyCode = document.querySelector("#monthly-currency-code");
const categoryCurrencyCode = document.querySelector("#category-currency-code");
const budgetCategoryList = document.querySelector("#budget-category-list");
const customCategoryForm = document.querySelector("#custom-category-form");
const customCategoryNameInput = document.querySelector("#custom-category-name");
const customCategoryList = document.querySelector("#custom-category-list");
const profileForm = document.querySelector("#profile-form");
const profileNameInput = document.querySelector("#profile-name");
const nicknameForm = document.querySelector("#nickname-form");
const nicknameInput = document.querySelector("#profile-nickname");
const welcomeEnabledInput = document.querySelector("#welcome-enabled");
const welcomeCard = document.querySelector("#welcome-card");
const welcomeTitle = document.querySelector("#welcome-title");
const welcomeMessage = document.querySelector("#welcome-message");
const introDialog = document.querySelector("#intro-dialog");
const introReplayButton = document.querySelector("#intro-replay");
const introStartButton = document.querySelector("#intro-start");
const introSkipButton = document.querySelector("#intro-skip");
const importJsonInput = document.querySelector("#import-json-file");
const importCsvInput = document.querySelector("#import-csv-file");
const dataToolsStatus = document.querySelector("#data-tools-status");
const expensesStorageWarning = document.querySelector("#expenses-storage-warning");
const primaryCurrencySelect = document.querySelector("#primary-currency");
const primaryCurrencyControl = document.querySelector("#primary-currency-control");
const primaryCurrencyTrigger = document.querySelector("#primary-currency-trigger");
const primaryCurrencyCurrent = document.querySelector("#primary-currency-current");
const primaryCurrencyMenu = document.querySelector("#primary-currency-menu");
const profileSaveStatus = document.querySelector("#profile-save-status");
const nicknameSaveStatus = document.querySelector("#nickname-save-status");
const profilePhotoInput = document.querySelector("#profile-photo-input");
const profilePhotoButtons = [
  document.querySelector("#profile-photo-trigger")
];
const removeProfilePhotoButton = document.querySelector("#remove-profile-photo");
const profileAvatarImages = document.querySelectorAll(".profile-avatar-image");
const profileAvatarInitials = document.querySelectorAll(".profile-avatar-initials");
const PROFILE_KEY = "pennyguard_v3_profile_name";
const PROFILE_PHOTO_KEY = "pennyguard_v3_profile_photo";
const NICKNAME_KEY = "pennyguard_final_beta_nickname";
const WELCOME_ENABLED_KEY = "pennyguard_final_beta_welcome_enabled";
const INTRO_SEEN_KEY = "pennyguard_final_beta_intro_seen";
const BUDGET_KEY_PREFIX = "pennyguard_final_beta_budget_";
const LEGACY_BUDGET_KEY_PREFIX = "pennyguard_v3_budget_";

function getCurrentMonthKey() {
  return getTodayDate().slice(0, 7);
}

function getBudgetForMonth(month) {
  try {
    const currentBudget = localStorage.getItem(BUDGET_KEY_PREFIX + month);
    const savedBudget = currentBudget || localStorage.getItem(LEGACY_BUDGET_KEY_PREFIX + month);
    if (!savedBudget) {
      return { monthlyLimit: 0, categoryLimits: {} };
    }
    const budget = JSON.parse(savedBudget);
    const categoryLimits = budget.categoryLimits && typeof budget.categoryLimits === "object"
      ? { ...budget.categoryLimits } : {};
    const oldFoodCategories = ["nonushta", "tushlik", "kechki-ovqat"];
    let migratedFoodLimit = Number.isSafeInteger(categoryLimits.ovqat) ? categoryLimits.ovqat : 0;
    let shouldSaveBudget = !currentBudget;
    oldFoodCategories.forEach(function (categoryId) {
      if (Object.prototype.hasOwnProperty.call(categoryLimits, categoryId)) {
        const oldLimit = Number(categoryLimits[categoryId]);
        if (Number.isSafeInteger(oldLimit) && oldLimit > 0) migratedFoodLimit += oldLimit;
        delete categoryLimits[categoryId];
        shouldSaveBudget = true;
      }
    });
    if (shouldSaveBudget) {
      if (migratedFoodLimit > 0) categoryLimits.ovqat = migratedFoodLimit;
      else delete categoryLimits.ovqat;
      saveBudgetForMonth(month, { ...budget, categoryLimits: categoryLimits });
    }

    return {
      monthlyLimit: Number.isSafeInteger(budget.monthlyLimit) && budget.monthlyLimit > 0
        ? budget.monthlyLimit : 0,
      categoryLimits: categoryLimits
    };
  } catch (error) {
    return { monthlyLimit: 0, categoryLimits: {} };
  }
}

function saveBudgetForMonth(month, budget) {
  localStorage.setItem(BUDGET_KEY_PREFIX + month, JSON.stringify(budget));
}

function renderBudget() {
  const month = budgetMonthInput.value;
  if (!month) {
    return;
  }

  const budget = getBudgetForMonth(month);
  const displayedBudget = budget.monthlyLimit ? convertFromUzs(budget.monthlyLimit, primaryCurrency) : null;
  monthlyBudgetInput.value = budget.monthlyLimit
    ? String(Number((displayedBudget === null ? budget.monthlyLimit : displayedBudget).toFixed(primaryCurrency === "UZS" ? 0 : 2)))
    : "";
  formatAmountInput(monthlyBudgetInput);

  const monthExpenses = expenses.filter(function (expense) {
    return expense.date && expense.date.slice(0, 7) === month;
  });
  const spent = monthExpenses.reduce(function (sum, expense) {
    return sum + expense.amount;
  }, 0);
  const allocated = Object.values(budget.categoryLimits).reduce(function (sum, amount) {
    return sum + (Number.isSafeInteger(amount) && amount > 0 ? amount : 0);
  }, 0);
  const remaining = budget.monthlyLimit - spent;
  const unassigned = budget.monthlyLimit - allocated;
  const percentage = budget.monthlyLimit > 0
    ? Math.floor((spent / budget.monthlyLimit) * 100) : 0;

  budgetTotalValue.textContent = formatMoney(budget.monthlyLimit);
  budgetSpentValue.textContent = formatMoney(spent);
  budgetRemainingValue.textContent = formatMoney(remaining);
  budgetUnassignedValue.textContent = formatMoney(unassigned);
  budgetRemainingValue.dataset.status = remaining < 0 ? "over" : remaining === 0 && budget.monthlyLimit > 0 ? "reached" : "normal";

  const progressWidth = Math.min(Math.max(percentage, 0), 100);
  budgetOverallProgress.style.width = progressWidth + "%";
  budgetOverallProgress.dataset.status = spent > budget.monthlyLimit && budget.monthlyLimit > 0
    ? "over" : spent === budget.monthlyLimit && budget.monthlyLimit > 0
      ? "reached" : spent >= budget.monthlyLimit * 0.8 && budget.monthlyLimit > 0 ? "near" : "normal";
  budgetOverallTrack.setAttribute("aria-valuenow", String(progressWidth));
  budgetOverallTrack.setAttribute("aria-valuetext", formatMoney(spent) + " / " + formatMoney(budget.monthlyLimit));

  if (budget.monthlyLimit === 0) {
    budgetOverallNote.textContent = t("budgetEnterAmount");
    budgetOverallNote.dataset.status = "normal";
  } else if (remaining < 0) {
    budgetOverallNote.textContent = t("budgetExceededMessage").replace("{amount}", formatMoney(Math.abs(remaining)));
    budgetOverallNote.dataset.status = "over";
  } else if (remaining === 0) {
    budgetOverallNote.textContent = t("budgetReachedMessage");
    budgetOverallNote.dataset.status = "reached";
  } else if (spent >= budget.monthlyLimit * 0.8) {
    budgetOverallNote.textContent = t("budgetNearMessage")
      .replace("{percent}", String(percentage))
      .replace("{amount}", formatMoney(remaining));
    budgetOverallNote.dataset.status = "near";
  } else {
    budgetOverallNote.textContent = t("budgetUsedMessage").replace("{percent}", String(percentage));
    budgetOverallNote.dataset.status = "normal";
  }
  budgetUnassignedValue.dataset.status = unassigned < 0 ? "over" : "normal";

  budgetCategoryList.replaceChildren();
  const categoryIds = Object.keys(budget.categoryLimits).filter(function (categoryId) {
    return Number.isSafeInteger(budget.categoryLimits[categoryId]) && budget.categoryLimits[categoryId] > 0;
  });

  if (categoryIds.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "budget-empty";
    emptyMessage.textContent = t("noCategoryBudgets");
    budgetCategoryList.appendChild(emptyMessage);
  }

  categoryIds.forEach(function (categoryId) {
    const limit = budget.categoryLimits[categoryId];
    const categorySpent = monthExpenses.filter(function (expense) {
      return expense.category === categoryId;
    }).reduce(function (sum, expense) {
      return sum + expense.amount;
    }, 0);
    const categoryRemaining = limit - categorySpent;
    const categoryPercent = Math.floor((categorySpent / limit) * 100);
    const status = categorySpent > limit ? "over" : categorySpent === limit
      ? "reached" : categorySpent >= limit * 0.8 ? "near" : "normal";

    const row = document.createElement("article");
    row.className = "budget-category-row";
    row.dataset.status = status;
    const name = document.createElement("strong");
    name.className = "budget-category-name";
    name.textContent = getCategoryLabel(categoryId, true);

    const meta = document.createElement("div");
    meta.className = "budget-category-meta";
    const values = document.createElement("span");
    values.className = "budget-category-values";
    values.textContent = t("categorySpentOfLimit")
      .replace("{spent}", formatMoney(categorySpent))
      .replace("{limit}", formatMoney(limit));
    const track = document.createElement("div");
    track.className = "category-budget-progress-track";
    track.setAttribute("role", "progressbar");
    track.setAttribute("aria-valuemin", "0");
    track.setAttribute("aria-valuemax", "100");
    track.setAttribute("aria-valuenow", String(Math.min(Math.max(categoryPercent, 0), 100)));
    const fill = document.createElement("div");
    fill.className = "category-budget-progress-fill";
    fill.dataset.status = status;
    fill.style.width = Math.min(Math.max(categoryPercent, 0), 100) + "%";
    track.appendChild(fill);
    meta.append(values, track);

    const remainingLabel = document.createElement("span");
    remainingLabel.className = "budget-category-remaining";
    remainingLabel.dataset.status = status;
    if (categoryRemaining < 0) {
      remainingLabel.textContent = t("categoryExceededMessage") + " · " + formatMoney(Math.abs(categoryRemaining));
      remainingLabel.dataset.status = "over";
    } else if (categoryRemaining === 0) {
      remainingLabel.textContent = t("categoryReachedMessage");
      remainingLabel.dataset.status = "reached";
    } else if (categorySpent >= limit * 0.8) {
      remainingLabel.textContent = t("categoryNearMessage") + " · " + t("categoryRemainingAmount").replace("{amount}", formatMoney(categoryRemaining));
      remainingLabel.dataset.status = "near";
    } else {
      remainingLabel.textContent = t("categoryRemainingAmount").replace("{amount}", formatMoney(categoryRemaining));
      remainingLabel.dataset.status = "normal";
    }
    row.append(name, meta, remainingLabel);
    budgetCategoryList.appendChild(row);
  });

  if (budget.monthlyLimit > 0 && allocated > budget.monthlyLimit) {
    budgetOverallNote.textContent = t("allocationExceededMessage")
      .replace("{amount}", formatMoney(allocated - budget.monthlyLimit));
    budgetOverallNote.dataset.status = "over";
  } else if (budget.monthlyLimit > 0 && unassigned > 0) {
    budgetUnassignedValue.setAttribute("aria-label", t("unallocatedMessage").replace("{amount}", formatMoney(unassigned)));
  } else {
    budgetUnassignedValue.removeAttribute("aria-label");
  }
}

const reportMode = document.querySelector("#report-mode");
const monthFilter = document.querySelector("#month-filter");
const reportMonthInput = document.querySelector("#report-month");
const rangeFilter = document.querySelector("#range-filter");
const reportStartInput = document.querySelector("#report-start");
const reportEndInput = document.querySelector("#report-end");
const applyReportButton = document.querySelector("#apply-report");
const todayTotalElement = document.querySelector("#today-total");
const reportTotalElement = document.querySelector("#report-total");
const averageDailyElement = document.querySelector("#average-daily");
const weeklyTotalElement = document.querySelector("#weekly-total");
const weeklyAverageElement = document.querySelector("#weekly-average");
const weeklyTopCategoryElement = document.querySelector("#weekly-top-category");
const reportCategoryList = document.querySelector("#report-category-list");
const categoryFiltersContainer = document.querySelector("#category-filters");
const categoryChart = document.querySelector("#category-chart");
let activeCategory = "all";

languageButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    currentLanguage = button.dataset.language;
    localStorage.setItem(LANGUAGE_KEY, currentLanguage);
    applyTranslations();
    submitButton.textContent = getSubmitButtonText();
    renderReport();
  });
});

themeToggleButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    currentTheme = currentTheme === "dark" ? "light" : "dark";
    localStorage.setItem(THEME_KEY, currentTheme);
    applyTheme();
  });
});

function applyPalette() {
  document.body.dataset.palette = currentPalette;
  paletteButtons.forEach(function (button) {
    const isSelected = button.dataset.paletteChoice === currentPalette;
    button.setAttribute("aria-pressed", String(isSelected));
  });
}

paletteButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    if (!PALETTES.includes(button.dataset.paletteChoice)) return;
    currentPalette = button.dataset.paletteChoice;
    localStorage.setItem(PALETTE_KEY, currentPalette);
    applyPalette();
    renderReport();
  });
});
applyPalette();

// Final Beta xarajatlari V3 ma'lumotlaridan alohida kalitda saqlanadi.
const STORAGE_KEY = "pennyguard_final_beta_expenses";
const LEGACY_STORAGE_KEY = "pennyguard_v3_expenses";
const EXPENSE_TRASH_KEY = "pennyguard_final_beta_expense_trash";
const NOTES_STORAGE_KEY = "pennyguard_final_beta_notes";
const RECURRING_EXPENSES_KEY = "pennyguard_final_beta_recurring_expenses";
const TRASH_RETENTION_MS = 14 * 24 * 60 * 60 * 1000;
const savedExpenses = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
let expenses = [];
let expensesStorageWasCorrupt = false;
if (savedExpenses) {
  try {
    const parsedExpenses = JSON.parse(savedExpenses);
    if (!Array.isArray(parsedExpenses)) throw new Error("Expense data is not a list");
    expenses = parsedExpenses.filter(function (expense) {
      return expense && typeof expense.name === "string" && typeof expense.category === "string" &&
        Number.isFinite(expense.amount) && expense.amount > 0 && typeof expense.date === "string";
    });
    if (expenses.length !== parsedExpenses.length) throw new Error("Expense data contains invalid entries");
  } catch (error) {
    expensesStorageWasCorrupt = true;
    try {
      localStorage.setItem("pennyguard_final_beta_recovery_expenses", savedExpenses);
    } catch (storageError) {
      // Even if the browser is out of storage space, keep the app usable for this session.
    }
  }
}
let notes = [];
try {
  const savedNotes = JSON.parse(localStorage.getItem(NOTES_STORAGE_KEY) || "[]");
  if (Array.isArray(savedNotes)) {
    notes = savedNotes.filter(function (note) {
      return note && typeof note.id === "string" && typeof note.title === "string" &&
        typeof note.body === "string" && Number.isFinite(note.createdAt);
    });
  }
} catch (error) {
  notes = [];
}
let editingNoteId = null;

function saveNotes() {
  localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
}

const DEBTS_STORAGE_KEY = "pennyguard_final_beta_debts";
const DEBT_CURRENCIES = ["UZS", "USD", "EUR", "RUB"];
let debts = [];
try {
  const savedDebts = JSON.parse(localStorage.getItem(DEBTS_STORAGE_KEY) || "[]");
  if (Array.isArray(savedDebts)) {
    debts = savedDebts.filter(function (debt) {
      return debt && typeof debt.id === "string" &&
        (debt.direction === "lent" || debt.direction === "borrowed") &&
        typeof debt.person === "string" && Number.isFinite(debt.amount) && debt.amount > 0 &&
        DEBT_CURRENCIES.includes(debt.currency) && typeof debt.date === "string";
    });
  }
} catch (error) {
  debts = [];
}
let editingDebtId = null;

function saveDebts() {
  localStorage.setItem(DEBTS_STORAGE_KEY, JSON.stringify(debts));
}

let expenseTrash = [];
try {
  const savedTrash = JSON.parse(localStorage.getItem(EXPENSE_TRASH_KEY) || "[]");
  if (Array.isArray(savedTrash)) {
    expenseTrash = savedTrash.filter(function (entry) {
      return entry && typeof entry.id === "string" && entry.expense &&
        typeof entry.expense.name === "string" && Number.isFinite(entry.deletedAt);
    });
  }
} catch (error) {
  expenseTrash = [];
}

function saveExpenseTrash() {
  localStorage.setItem(EXPENSE_TRASH_KEY, JSON.stringify(expenseTrash));
}

let recurringExpenses = [];
try {
  const savedRecurring = JSON.parse(localStorage.getItem(RECURRING_EXPENSES_KEY) || "[]");
  if (Array.isArray(savedRecurring)) {
    recurringExpenses = savedRecurring.filter(function (item) {
      return item && typeof item.id === "string" && typeof item.name === "string" &&
        Number.isFinite(item.amount) && item.amount > 0 &&
        ["UZS", "USD", "EUR", "RUB"].includes(item.currency) && typeof item.category === "string" &&
        (item.frequency === "weekly" || item.frequency === "monthly") &&
        /^\d{4}-\d{2}-\d{2}$/.test(item.nextDate);
    });
  }
} catch (error) {
  recurringExpenses = [];
}

function saveRecurringExpenses() {
  localStorage.setItem(RECURRING_EXPENSES_KEY, JSON.stringify(recurringExpenses));
}

function syncRecurringCategoryOptions() {
  if (!recurringCategorySelect) return;
  recurringCategorySelect.replaceChildren();
  Array.from(categorySelect.options).forEach(function (option) {
    if (option.disabled || !option.value) return;
    const copy = option.cloneNode(true);
    copy.selected = false;
    recurringCategorySelect.appendChild(copy);
  });
  if (!recurringCategorySelect.value && recurringCategorySelect.options.length) {
    recurringCategorySelect.selectedIndex = 0;
  }
}

function renderRecurringExpenses() {
  if (!recurringList) return;
  syncRecurringCategoryOptions();
  recurringList.replaceChildren();
  const dueItems = recurringExpenses.filter(function (entry) { return entry.nextDate <= getTodayDate(); });
  if (recurringDueBanner && recurringDueMessage) {
    recurringDueBanner.hidden = dueItems.length === 0;
    recurringDueMessage.textContent = dueItems.length
      ? t("recurringDueSummary").replace("{items}", dueItems.map(function (entry) { return entry.name; }).join(", "))
      : "";
  }
  if (!recurringExpenses.length) {
    const empty = document.createElement("li");
    empty.className = "recurring-empty";
    empty.textContent = t("recurringEmpty");
    recurringList.appendChild(empty);
    return;
  }

  recurringExpenses.forEach(function (entry) {
    const item = document.createElement("li");
    item.className = "recurring-item";
    const copy = document.createElement("div");
    copy.className = "recurring-item-copy";
    const title = document.createElement("strong");
    title.textContent = entry.name + " · " + formatCurrencyUnits(entry.amount, entry.currency);
    const details = document.createElement("span");
    details.textContent = getCategoryLabel(entry.category, true) + " · " +
      t(entry.frequency === "weekly" ? "recurringWeekly" : "recurringMonthly") + " · " +
      t("recurringUpcoming") + ": " + formatDate(entry.nextDate);
    copy.append(title, details);

    const actions = document.createElement("div");
    actions.className = "recurring-item-actions";
    if (entry.nextDate <= getTodayDate()) {
      item.classList.add("is-due");
      const dueLabel = document.createElement("span");
      dueLabel.className = "recurring-due-label";
      dueLabel.textContent = t("recurringDue");
      const addButton = document.createElement("button");
      addButton.type = "button";
      addButton.className = "recurring-add-button";
      addButton.dataset.recurringAction = "add";
      addButton.dataset.recurringId = entry.id;
      addButton.textContent = t("recurringAddExpense");
      actions.append(dueLabel, addButton);
    }
    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "secondary-button recurring-remove-button";
    removeButton.dataset.recurringAction = "remove";
    removeButton.dataset.recurringId = entry.id;
    removeButton.textContent = t("recurringRemove");
    actions.appendChild(removeButton);
    item.append(copy, actions);
    recurringList.appendChild(item);
  });
}

function getNextRecurringDate(dateValue, frequency, preferredDay = null) {
  const parts = dateValue.split("-").map(Number);
  const next = new Date(parts[0], parts[1] - 1, parts[2], 12);
  if (frequency === "weekly") {
    next.setDate(next.getDate() + 7);
  } else {
    const day = preferredDay || next.getDate();
    next.setDate(1);
    next.setMonth(next.getMonth() + 1);
    const lastDay = new Date(next.getFullYear(), next.getMonth() + 1, 0).getDate();
    next.setDate(Math.min(day, lastDay));
  }
  return next.getFullYear() + "-" + String(next.getMonth() + 1).padStart(2, "0") + "-" +
    String(next.getDate()).padStart(2, "0");
}

function purgeExpiredTrash() {
  const beforeCount = expenseTrash.length;
  const now = Date.now();
  expenseTrash = expenseTrash.filter(function (entry) {
    return now - entry.deletedAt < TRASH_RETENTION_MS;
  });
  if (expenseTrash.length !== beforeCount) saveExpenseTrash();
  return expenseTrash.length !== beforeCount;
}

purgeExpiredTrash();
let migratedFoodExpenses = false;
expenses.forEach(function (expense) {
  if (["nonushta", "tushlik", "kechki-ovqat"].includes(expense.category)) {
    expense.category = "ovqat";
    expense.categoryLabel = getCategoryLabel("ovqat", true);
    migratedFoodExpenses = true;
  }
});
if (migratedFoodExpenses) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

function formatMoney(amount) {
  const rate = getRateToUzs(primaryCurrency);
  if (!rate) return formatCurrencyUnits(amount, "UZS");
  return formatCurrencyUnits(amount / rate, primaryCurrency);
}

const CURRENCY_RATES_KEY = "pennyguard_final_beta_currency_rates";
const CBU_RATES_URL = "https://cbu.uz/uz/arkhiv-kursov-valyut/json/";
const SHOWN_CURRENCIES = ["USD", "EUR", "RUB"];
const SUPPORTED_CURRENCIES = ["UZS", "USD", "EUR", "RUB"];
const PRIMARY_CURRENCY_KEY = "pennyguard_final_beta_primary_currency";
const CURRENCY_REFRESH_INTERVAL = 24 * 60 * 60 * 1000;
let currencyRateData = null;
let currencyRatesLoading = false;
let currencyRefreshTimer = null;
const savedPrimaryCurrency = localStorage.getItem(PRIMARY_CURRENCY_KEY);
let primaryCurrency = SUPPORTED_CURRENCIES.includes(savedPrimaryCurrency) ? savedPrimaryCurrency : "UZS";

function getRateToUzs(currency) {
  if (currency === "UZS") return 1;
  const rate = currencyRateData && currencyRateData.rates
    ? Number(currencyRateData.rates[currency]) : NaN;
  return Number.isFinite(rate) && rate > 0 ? rate : null;
}

function formatCurrencyUnits(amount, currency) {
  const localeByLanguage = { uz: "uz-UZ", ru: "ru-RU", en: "en-US" };
  const digits = currency === "UZS" ? 0 : 2;
  const formatted = new Intl.NumberFormat(localeByLanguage[currentLanguage], {
    minimumFractionDigits: 0,
    maximumFractionDigits: digits
  }).format(amount);
  const label = currency === "UZS"
    ? ({ uz: "so‘m", ru: "сум", en: "UZS" }[currentLanguage])
    : currency;
  return formatted + " " + label;
}

function convertToUzs(amount, currency) {
  const rate = getRateToUzs(currency);
  if (!rate || !Number.isFinite(amount) || amount <= 0) return null;
  const converted = Math.round(amount * rate);
  return Number.isSafeInteger(converted) && converted > 0 ? converted : null;
}

function convertFromUzs(amount, currency) {
  const rate = getRateToUzs(currency);
  return rate ? amount / rate : null;
}

function convertInputCurrency(input, fromCurrency, toCurrency) {
  const value = readAmountInput(input);
  if (!Number.isFinite(value) || value <= 0) return;
  const baseValue = convertToUzs(value, fromCurrency);
  const converted = baseValue === null ? null : convertFromUzs(baseValue, toCurrency);
  if (converted !== null) {
    input.value = String(Number(converted.toFixed(toCurrency === "UZS" ? 0 : 2)));
    formatAmountInput(input);
  }
}

function readSavedCurrencyRates() {
  try {
    const saved = JSON.parse(localStorage.getItem(CURRENCY_RATES_KEY) || "null");
    if (!saved || !saved.rates || typeof saved.date !== "string") return null;
    const validRates = {};
    SHOWN_CURRENCIES.forEach(function (code) {
      const rate = Number(saved.rates[code]);
      if (Number.isFinite(rate) && rate > 0) validRates[code] = rate;
    });
    if (Object.keys(validRates).length !== SHOWN_CURRENCIES.length) return null;
    return { date: saved.date, fetchedAt: saved.fetchedAt || "", rates: validRates };
  } catch (error) {
    return null;
  }
}

function formatRateNumber(value) {
  const localeByLanguage = { uz: "uz-UZ", ru: "ru-RU", en: "en-US" };
  return new Intl.NumberFormat(localeByLanguage[currentLanguage], {
    maximumFractionDigits: 2
  }).format(value);
}

function getRateDateLabel(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) ? formatDate(value) : value;
}

function setCurrencyLoading(isLoading) {
  [currencyStripDate, currencyRateStatus].forEach(function (element) {
    if (!element) return;
    element.toggleAttribute("data-loading", isLoading);
    element.setAttribute("aria-busy", String(isLoading));
  });
  if (refreshCurrencyRatesButton) {
    refreshCurrencyRatesButton.disabled = isLoading;
    refreshCurrencyRatesButton.classList.toggle("is-loading", isLoading);
    refreshCurrencyRatesButton.setAttribute("aria-busy", String(isLoading));
  }
}

function renderCurrencyRates(statusKey = "") {
  const hasRates = currencyRateData && currencyRateData.rates;
  SHOWN_CURRENCIES.forEach(function (code) {
    const element = currencyStripValues[code];
    if (element) element.textContent = hasRates ? formatRateNumber(currencyRateData.rates[code]) + " UZS" : "—";
  });

  if (currencyStripDate) {
    currencyStripDate.textContent = hasRates
      ? t("rateUpdated").replace("{date}", getRateDateLabel(currencyRateData.date))
      : t(statusKey || "rateLoading");
  }
  if (!currencyRateCards || !currencyRateStatus) return;

  currencyRateCards.replaceChildren();
  if (!hasRates) {
    currencyRateStatus.textContent = t(statusKey || "rateEmpty");
    const empty = document.createElement("p");
    empty.className = "currency-rate-empty";
    empty.textContent = t("rateEmpty");
    currencyRateCards.appendChild(empty);
    return;
  }

  SHOWN_CURRENCIES.forEach(function (code) {
    const card = document.createElement("article");
    card.className = "currency-rate-card";
    const pair = document.createElement("span");
    pair.className = "currency-rate-pair";
    pair.textContent = "1 " + code;
    const value = document.createElement("strong");
    value.textContent = formatRateNumber(currencyRateData.rates[code]) + " UZS";
    const caption = document.createElement("span");
    caption.className = "currency-rate-caption";
    caption.textContent = t("ratePerUnit");
    card.append(pair, value, caption);
    currencyRateCards.appendChild(card);
  });

  const updatedTime = currencyRateData.fetchedAt
    ? new Intl.DateTimeFormat({ uz: "uz-UZ", ru: "ru-RU", en: "en-US" }[currentLanguage], {
        hour: "2-digit", minute: "2-digit"
      }).format(new Date(currencyRateData.fetchedAt))
    : "";
  currencyRateStatus.textContent = statusKey === "rateUsingSaved"
    ? t("rateUsingSaved")
    : t("rateUpdatedAt").replace("{time}", updatedTime)
      + " · " + t("rateUpdated").replace("{date}", getRateDateLabel(currencyRateData.date));
}

function scheduleCurrencyRateRefresh(delay = CURRENCY_REFRESH_INTERVAL) {
  window.clearTimeout(currencyRefreshTimer);
  currencyRefreshTimer = window.setTimeout(function () {
    refreshCurrencyRates();
  }, Math.max(delay, 1000));
}

async function refreshCurrencyRates() {
  if (currencyRatesLoading) return;
  currencyRatesLoading = true;
  const loadingStartedAt = Date.now();
  setCurrencyLoading(true);
  if (currencyRateStatus) currencyRateStatus.textContent = t("rateLoading");
  if (currencyStripDate) currencyStripDate.textContent = t("rateLoading");
  const requestController = new AbortController();
  const requestTimeout = window.setTimeout(function () {
    requestController.abort();
  }, 12000);

  try {
    const response = await fetch(CBU_RATES_URL, { cache: "no-store", signal: requestController.signal });
    if (!response.ok) throw new Error("Kurs manbasi javob bermadi.");
    const rows = await response.json();
    if (!Array.isArray(rows)) throw new Error("Kurs ma’lumoti kutilgan shaklda emas.");

    const rates = {};
    SHOWN_CURRENCIES.forEach(function (code) {
      const row = rows.find(function (item) { return item.Ccy === code; });
      if (!row) return;
      const rate = Number(String(row.Rate).replace(",", "."));
      const nominal = Math.max(Number(row.Nominal) || 1, 1);
      if (Number.isFinite(rate) && rate > 0) rates[code] = rate / nominal;
    });
    if (Object.keys(rates).length !== SHOWN_CURRENCIES.length) {
      throw new Error("Kurslarning ayrimlari topilmadi.");
    }

    currencyRateData = {
      date: rows.find(function (row) { return row.Date; })?.Date || getTodayDate(),
      fetchedAt: new Date().toISOString(),
      rates: rates
    };
    localStorage.setItem(CURRENCY_RATES_KEY, JSON.stringify(currencyRateData));
    renderCurrencyRates();
    renderReport();
  } catch (error) {
    renderCurrencyRates(currencyRateData ? "rateUsingSaved" : "rateUnavailable");
  } finally {
    window.clearTimeout(requestTimeout);
    // Juda tez javob kelganda ham yuklanish belgisi kamida bir lahza ko‘rinsin.
    const loadingVisibleFor = Date.now() - loadingStartedAt;
    if (loadingVisibleFor < 450) {
      await new Promise(function (resolve) {
        window.setTimeout(resolve, 450 - loadingVisibleFor);
      });
    }
    currencyRatesLoading = false;
    setCurrencyLoading(false);
    scheduleCurrencyRateRefresh();
  }
}

function initializeCurrencyRates() {
  currencyRateData = readSavedCurrencyRates();
  renderCurrencyRates(currencyRateData ? "rateUsingSaved" : "rateLoading");
  renderReport();
  const savedFetchDay = currencyRateData && currencyRateData.fetchedAt
    ? currencyRateData.fetchedAt.slice(0, 10) : "";
  const fetchedAtTime = currencyRateData ? Date.parse(currencyRateData.fetchedAt) : NaN;
  if (Number.isFinite(fetchedAtTime)) {
    scheduleCurrencyRateRefresh(fetchedAtTime + CURRENCY_REFRESH_INTERVAL - Date.now());
  } else {
    scheduleCurrencyRateRefresh();
  }
  if (!currencyRateData || savedFetchDay !== getTodayDate()) {
    refreshCurrencyRates();
  }
}

document.addEventListener("visibilitychange", function () {
  if (document.visibilityState !== "visible" || currencyRatesLoading) return;
  const fetchedAtTime = currencyRateData ? Date.parse(currencyRateData.fetchedAt) : NaN;
  if (!Number.isFinite(fetchedAtTime) || Date.now() - fetchedAtTime >= CURRENCY_REFRESH_INTERVAL) {
    refreshCurrencyRates();
  }
});

if (refreshCurrencyRatesButton) {
  refreshCurrencyRatesButton.addEventListener("click", refreshCurrencyRates);
}

function readAmountInput(input) {
  const normalized = input.value.replace(/\s/g, "").replace(",", ".");
  if (!/^(?:\d+(?:\.\d{0,2})?|\.\d{1,2})$/.test(normalized)) return NaN;
  return Number(normalized);
}

function isValidAmountForCurrency(amount, currency) {
  return Number.isFinite(amount) && amount > 0 &&
    (currency !== "UZS" || Number.isInteger(amount));
}

function formatAmountInput(input) {
  const oldValue = input.value;
  const oldCursor = input.selectionStart;
  const digitsBeforeCursor = oldCursor === null
    ? oldValue.length
    : oldValue.slice(0, oldCursor).replace(/\D/g, "").length;
  const normalized = oldValue.replace(/\s/g, "").replace(",", ".").replace(/[^\d.]/g, "");
  const decimalIndex = normalized.indexOf(".");
  const hasDecimal = decimalIndex >= 0;
  const wholeDigits = (hasDecimal ? normalized.slice(0, decimalIndex) : normalized).replace(/\D/g, "");
  const decimalDigits = hasDecimal ? normalized.slice(decimalIndex + 1).replace(/\D/g, "").slice(0, 2) : "";
  const groupedWhole = wholeDigits.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  const formatted = groupedWhole + (hasDecimal ? "." + decimalDigits : "");

  input.value = formatted;
  if (oldCursor === null) return;

  let cursor = 0;
  let countedDigits = 0;
  while (cursor < formatted.length && countedDigits < digitsBeforeCursor) {
    if (/\d/.test(formatted[cursor])) countedDigits += 1;
    cursor += 1;
  }
  if (hasDecimal && oldCursor > oldValue.search(/[.,]/) && cursor <= groupedWhole.length) {
    cursor = groupedWhole.length + 1 + decimalDigits.length;
  }
  input.setSelectionRange(cursor, cursor);
}

[amountInput, monthlyBudgetInput, budgetCategoryAmountInput, debtAmountInput, recurringAmountInput].forEach(function (input) {
  input.addEventListener("input", function () {
    formatAmountInput(input);
  });
});

function formatDate(dateValue) {
  if (!dateValue) {
    return "";
  }
  const parts = dateValue.split("-").map(Number);
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  if (currentLanguage === "uz") {
    const months = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];
    return parts[2] + "-" + months[parts[1] - 1] + ", " + parts[0];
  }
  const localeByLanguage = { uz: "uz-UZ", ru: "ru-RU", en: "en-US" };
  return new Intl.DateTimeFormat(localeByLanguage[currentLanguage], {
    year: "numeric",
    month: "short",
    day: "numeric"
  }).format(date);
}

function renderTrash() {
  if (!trashList || !trashCount) return;
  purgeExpiredTrash();
  trashList.replaceChildren();
  trashCount.textContent = String(expenseTrash.length);
  trashCount.setAttribute("aria-label", t("trashCountLabel").replace("{count}", String(expenseTrash.length)));

  if (expenseTrash.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "trash-empty";
    emptyItem.textContent = t("trashEmptyMessage");
    trashList.appendChild(emptyItem);
    return;
  }

  const now = Date.now();
  expenseTrash.slice().sort(function (a, b) { return b.deletedAt - a.deletedAt; }).forEach(function (entry) {
    const item = document.createElement("li");
    item.className = "trash-item";
    item.dataset.trashId = entry.id;

    const copy = document.createElement("div");
    copy.className = "trash-item-copy";
    const title = document.createElement("strong");
    title.className = "trash-item-title";
    const expense = entry.expense;
    const amount = Number.isFinite(expense.enteredAmount) ? expense.enteredAmount : expense.amount;
    title.textContent = expense.name + " · " + getCategoryLabel(expense.category, true) + " · " +
      formatCurrencyUnits(amount, expense.currency || "UZS");

    const details = document.createElement("span");
    details.className = "trash-item-details";
    details.textContent = t("datePrefix") + " " + formatDate(expense.date);

    const daysLeft = Math.max(1, Math.ceil((entry.deletedAt + TRASH_RETENTION_MS - now) / (24 * 60 * 60 * 1000)));
    const expiry = document.createElement("span");
    expiry.className = "trash-item-expiry";
    expiry.textContent = t("trashDaysLeft").replace("{days}", String(daysLeft));
    copy.append(title, details, expiry);

    const actions = document.createElement("div");
    actions.className = "trash-item-actions";
    const restoreButton = document.createElement("button");
    restoreButton.type = "button";
    restoreButton.className = "secondary-button trash-restore-button";
    restoreButton.dataset.trashAction = "restore";
    restoreButton.textContent = t("trashRestore");
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button trash-delete-button";
    deleteButton.dataset.trashAction = "delete";
    deleteButton.textContent = t("trashDeleteForever");
    actions.append(restoreButton, deleteButton);
    item.append(copy, actions);
    trashList.appendChild(item);
  });
}

function renderNotes() {
  if (!notesList || !notesCount) return;
  notesList.replaceChildren();
  notesCount.textContent = String(notes.length);
  notesCount.setAttribute("aria-label", t("notesCountLabel").replace("{count}", String(notes.length)));

  if (notes.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "notes-empty";
    emptyItem.textContent = t("notesEmpty");
    notesList.appendChild(emptyItem);
    return;
  }

  const localeByLanguage = { uz: "uz-UZ", ru: "ru-RU", en: "en-US" };
  notes.slice().sort(function (a, b) {
    return (b.updatedAt || b.createdAt) - (a.updatedAt || a.createdAt);
  }).forEach(function (note) {
    const item = document.createElement("li");
    item.className = "note-card";
    item.dataset.noteId = note.id;

    const copy = document.createElement("div");
    copy.className = "note-card-copy";
    const title = document.createElement("h4");
    title.textContent = note.title;
    const body = document.createElement("p");
    body.textContent = note.body;
    const created = document.createElement("span");
    created.className = "note-created";
    const dateText = new Intl.DateTimeFormat(localeByLanguage[currentLanguage], {
      year: "numeric", month: "short", day: "numeric"
    }).format(new Date(note.createdAt));
    created.textContent = t("noteCreatedLabel").replace("{date}", dateText);
    copy.append(title, body, created);

    const actions = document.createElement("div");
    actions.className = "note-card-actions";
    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "secondary-button";
    editButton.dataset.noteAction = "edit";
    editButton.textContent = t("noteEdit");
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.dataset.noteAction = "delete";
    deleteButton.textContent = t("noteDelete");
    actions.append(editButton, deleteButton);
    item.append(copy, actions);
    notesList.appendChild(item);
  });
}

function resetNoteEditor() {
  editingNoteId = null;
  noteForm.reset();
  noteSubmitButton.textContent = t("noteSave");
  noteFormHeading.textContent = t("noteFormTitle");
  noteCancelEditButton.hidden = true;
}

noteForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const title = noteTitleInput.value.trim();
  const body = noteBodyInput.value.trim();
  if (!title || !body) return;

  const now = Date.now();
  if (editingNoteId) {
    const note = notes.find(function (item) { return item.id === editingNoteId; });
    if (note) {
      note.title = title;
      note.body = body;
      note.updatedAt = now;
    }
  } else {
    notes.push({
      id: "note-" + now + "-" + Math.random().toString(36).slice(2, 8),
      title: title,
      body: body,
      createdAt: now,
      updatedAt: now
    });
  }

  saveNotes();
  resetNoteEditor();
  renderNotes();
});

noteCancelEditButton.addEventListener("click", resetNoteEditor);

notesList.addEventListener("click", function (event) {
  const button = event.target.closest("button[data-note-action]");
  const item = button && button.closest("li[data-note-id]");
  if (!button || !item) return;
  const note = notes.find(function (entry) { return entry.id === item.dataset.noteId; });
  if (!note) return;

  if (button.dataset.noteAction === "edit") {
    editingNoteId = note.id;
    noteTitleInput.value = note.title;
    noteBodyInput.value = note.body;
    noteSubmitButton.textContent = t("noteUpdate");
    noteFormHeading.textContent = t("noteEditingTitle");
    noteCancelEditButton.hidden = false;
    noteForm.scrollIntoView({ behavior: "smooth", block: "center" });
    noteTitleInput.focus();
    return;
  }

  if (button.dataset.noteAction === "delete" && confirm(t("noteDeleteConfirm"))) {
    notes = notes.filter(function (entry) { return entry.id !== note.id; });
    if (editingNoteId === note.id) resetNoteEditor();
    saveNotes();
    renderNotes();
  }
});

function renderDebts() {
  if (!debtsList || !debtsCount) return;
  debtsList.replaceChildren();
  debtsCount.textContent = String(debts.length);
  debtsCount.setAttribute("aria-label", t("debtsCountLabel").replace("{count}", String(debts.length)));

  if (debts.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "debts-empty";
    emptyItem.textContent = t("debtsEmpty");
    debtsList.appendChild(emptyItem);
    return;
  }

  debts.slice().sort(function (a, b) {
    return (b.updatedAt || b.createdAt || Date.parse(b.date)) -
      (a.updatedAt || a.createdAt || Date.parse(a.date));
  }).forEach(function (debt) {
    const item = document.createElement("li");
    item.className = "debt-card";
    item.dataset.debtId = debt.id;
    const copy = document.createElement("div");
    copy.className = "debt-card-copy";
    const direction = document.createElement("span");
    direction.className = "debt-direction";
    direction.textContent = t(debt.direction === "lent" ? "debtLent" : "debtBorrowed");
    const title = document.createElement("h4");
    title.textContent = debt.person + " · " + formatCurrencyUnits(debt.amount, debt.currency);
    const details = document.createElement("span");
    details.className = "debt-card-date";
    details.textContent = t("datePrefix") + " " + formatDate(debt.date);
    const status = document.createElement("span");
    status.className = "debt-status";
    status.dataset.settled = String(Boolean(debt.settled));
    status.textContent = debt.settled
      ? t(debt.direction === "lent" ? "debtStatusLentSettled" : "debtStatusBorrowedSettled")
      : t("debtStatusPending");
    copy.append(direction, title, details, status);

    const actions = document.createElement("div");
    actions.className = "debt-card-actions";
    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "secondary-button";
    editButton.dataset.debtAction = "edit";
    editButton.textContent = t("debtEdit");
    const statusButton = document.createElement("button");
    statusButton.type = "button";
    statusButton.className = "debt-status-button";
    statusButton.dataset.debtAction = "toggle";
    statusButton.textContent = debt.settled ? t("debtReopen") :
      t(debt.direction === "lent" ? "debtSettleLent" : "debtSettleBorrowed");
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.dataset.debtAction = "delete";
    deleteButton.textContent = t("debtDelete");
    actions.append(editButton, statusButton, deleteButton);
    item.append(copy, actions);
    debtsList.appendChild(item);
  });
}

function resetDebtEditor() {
  editingDebtId = null;
  debtForm.reset();
  debtDateInput.value = getTodayDate();
  debtCurrencySelect.value = primaryCurrency;
  debtSubmitButton.textContent = t("debtSave");
  debtFormHeading.textContent = t("debtFormTitle");
  debtCancelEditButton.hidden = true;
}

debtForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const person = debtPersonInput.value.trim();
  const amount = readAmountInput(debtAmountInput);
  const currency = debtCurrencySelect.value;
  if (!person) {
    alert(t("debtPersonError"));
    debtPersonInput.focus();
    return;
  }
  if (!isValidAmountForCurrency(amount, currency)) {
    alert(t("debtAmountError"));
    debtAmountInput.focus();
    return;
  }

  const now = Date.now();
  if (editingDebtId) {
    const debt = debts.find(function (entry) { return entry.id === editingDebtId; });
    if (debt) {
      debt.direction = debtDirectionSelect.value;
      debt.person = person;
      debt.amount = amount;
      debt.currency = currency;
      debt.date = debtDateInput.value;
      debt.updatedAt = now;
    }
  } else {
    debts.push({
      id: "debt-" + now + "-" + Math.random().toString(36).slice(2, 8),
      direction: debtDirectionSelect.value,
      person: person,
      amount: amount,
      currency: currency,
      date: debtDateInput.value,
      settled: false,
      createdAt: now,
      updatedAt: now
    });
  }

  saveDebts();
  resetDebtEditor();
  renderDebts();
});

debtCancelEditButton.addEventListener("click", resetDebtEditor);

debtsList.addEventListener("click", function (event) {
  const button = event.target.closest("button[data-debt-action]");
  const item = button && button.closest("li[data-debt-id]");
  if (!button || !item) return;
  const debt = debts.find(function (entry) { return entry.id === item.dataset.debtId; });
  if (!debt) return;

  if (button.dataset.debtAction === "edit") {
    editingDebtId = debt.id;
    debtDirectionSelect.value = debt.direction;
    debtPersonInput.value = debt.person;
    debtAmountInput.value = String(debt.amount);
    formatAmountInput(debtAmountInput);
    debtCurrencySelect.value = debt.currency;
    debtDateInput.value = debt.date;
    debtSubmitButton.textContent = t("debtUpdate");
    debtFormHeading.textContent = t("debtEditingTitle");
    debtCancelEditButton.hidden = false;
    debtForm.scrollIntoView({ behavior: "smooth", block: "center" });
    debtPersonInput.focus();
    return;
  }

  if (button.dataset.debtAction === "toggle") {
    debt.settled = !debt.settled;
    debt.updatedAt = Date.now();
    saveDebts();
    renderDebts();
    return;
  }

  if (button.dataset.debtAction === "delete" && confirm(t("debtDeleteConfirm"))) {
    debts = debts.filter(function (entry) { return entry.id !== debt.id; });
    if (editingDebtId === debt.id) resetDebtEditor();
    saveDebts();
    renderDebts();
  }
});

trashList.addEventListener("click", function (event) {
  const button = event.target.closest("button[data-trash-action]");
  const item = button && button.closest("li[data-trash-id]");
  if (!button || !item) return;
  const index = expenseTrash.findIndex(function (entry) { return entry.id === item.dataset.trashId; });
  if (index < 0) return;

  if (button.dataset.trashAction === "restore") {
    const restoredExpense = expenseTrash[index].expense;
    expenseTrash.splice(index, 1);
    expenses.push(restoredExpense);
    saveExpenses();
    saveExpenseTrash();
    renderTrash();
    renderQuickExpenses();
    renderReport();
    return;
  }

  if (button.dataset.trashAction === "delete" && confirm(t("trashDeleteConfirm"))) {
    expenseTrash.splice(index, 1);
    saveExpenseTrash();
    renderTrash();
  }
});

window.addEventListener("hashchange", function () {
  if (window.location.hash === "#page-trash") renderTrash();
});

function getSubmitButtonText() {
  return editingExpense ? t("saveChanges") : t("addExpense");
}

function getTodayDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return year + "-" + month + "-" + day;
}

function getCurrentMonth() {
  return getTodayDate().slice(0, 7);
}

const datePickerInstances = new Map();

function parsePickerValue(input) {
  const parts = input.value.split("-").map(Number);
  if (parts.length === 3) return new Date(parts[0], parts[1] - 1, parts[2]);
  if (parts.length === 2) return new Date(parts[0], parts[1] - 1, 1);
  const today = getTodayDate().split("-").map(Number);
  return new Date(today[0], today[1] - 1, today[2]);
}

function refreshDatePicker(input) {
  const picker = datePickerInstances.get(input);
  if (picker) picker.refresh();
}

function refreshAllDatePickers() {
  datePickerInstances.forEach(function (picker) { picker.refresh(); });
}

function initializeDatePicker(input) {
  const wrapper = input.closest(".date-control");
  if (!wrapper) return;

  const isMonthPicker = input.type === "month";
  const button = document.createElement("button");
  button.type = "button";
  button.id = input.id + "-picker";
  button.className = "date-picker-trigger";
  button.setAttribute("aria-haspopup", "dialog");
  button.setAttribute("aria-expanded", "false");
  if (input.hasAttribute("aria-describedby")) {
    button.setAttribute("aria-describedby", input.getAttribute("aria-describedby"));
  }

  const valueText = document.createElement("span");
  valueText.className = "date-picker-value";
  const icon = document.createElement("span");
  icon.className = "date-picker-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = "▦";
  button.append(valueText, icon);

  const popover = document.createElement("div");
  popover.className = "date-picker-popover";
  popover.setAttribute("role", "dialog");
  popover.setAttribute("aria-label", t(isMonthPicker ? "chooseMonth" : "chooseDate"));
  popover.hidden = true;

  wrapper.append(button, popover);
  input.classList.add("date-picker-native");
  input.tabIndex = -1;
  input.setAttribute("aria-hidden", "true");

  let viewDate = parsePickerValue(input);

  function refresh() {
    const locale = { uz: "uz-UZ", ru: "ru-RU", en: "en-US" }[currentLanguage];
    const selectedDate = input.value ? parsePickerValue(input) : null;
    valueText.textContent = input.value
      ? (isMonthPicker
          ? new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(selectedDate)
          : formatDate(input.value))
      : t(isMonthPicker ? "chooseMonth" : "chooseDate");
    button.setAttribute("aria-label", valueText.textContent);
    popover.setAttribute("aria-label", t(isMonthPicker ? "chooseMonth" : "chooseDate"));
  }

  function closePicker(restoreFocus) {
    popover.hidden = true;
    button.setAttribute("aria-expanded", "false");
    if (restoreFocus) button.focus();
  }

  function chooseValue(value) {
    input.value = value;
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
    refresh();
    closePicker(true);
  }

  function makeButton(label, className, ariaLabel, onClick) {
    const control = document.createElement("button");
    control.type = "button";
    control.className = className;
    control.textContent = label;
    control.setAttribute("aria-label", ariaLabel);
    control.addEventListener("click", onClick);
    return control;
  }

  function renderPicker() {
    popover.replaceChildren();
    const locale = { uz: "uz-UZ", ru: "ru-RU", en: "en-US" }[currentLanguage];
    const header = document.createElement("div");
    header.className = "date-picker-header";
    const previousLabel = t(isMonthPicker ? "previousYear" : "previousMonth");
    const nextLabel = t(isMonthPicker ? "nextYear" : "nextMonth");
    const previous = makeButton("‹", "date-picker-nav", previousLabel, function () {
      viewDate = isMonthPicker
        ? new Date(viewDate.getFullYear() - 1, viewDate.getMonth(), 1)
        : new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1);
      renderPicker();
    });
    const title = document.createElement("strong");
    title.className = "date-picker-title";
    title.textContent = isMonthPicker
      ? String(viewDate.getFullYear())
      : new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(viewDate);
    const next = makeButton("›", "date-picker-nav", nextLabel, function () {
      viewDate = isMonthPicker
        ? new Date(viewDate.getFullYear() + 1, viewDate.getMonth(), 1)
        : new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1);
      renderPicker();
    });
    header.append(previous, title, next);
    popover.appendChild(header);

    if (isMonthPicker) {
      const months = document.createElement("div");
      months.className = "date-picker-month-grid";
      for (let monthIndex = 0; monthIndex < 12; monthIndex += 1) {
        const monthDate = new Date(viewDate.getFullYear(), monthIndex, 1);
        const monthButton = makeButton(
          new Intl.DateTimeFormat(locale, { month: "short" }).format(monthDate),
          "date-picker-month",
          new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(monthDate),
          function () {
            chooseValue(viewDate.getFullYear() + "-" + String(monthIndex + 1).padStart(2, "0"));
          }
        );
        if (input.value === viewDate.getFullYear() + "-" + String(monthIndex + 1).padStart(2, "0")) {
          monthButton.classList.add("selected");
        }
        months.appendChild(monthButton);
      }
      popover.appendChild(months);
    } else {
      const calendar = document.createElement("div");
      calendar.className = "date-picker-calendar";
      const weekdays = document.createElement("div");
      weekdays.className = "date-picker-weekdays";
      const weekdayLabels = {
        uz: ["Du", "Se", "Chor", "Pay", "Jum", "Shan", "Yak"],
        ru: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"],
        en: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
      }[currentLanguage];
      for (let dayIndex = 0; dayIndex < 7; dayIndex += 1) {
        const weekday = document.createElement("span");
        weekday.className = "date-picker-weekday";
        weekday.textContent = weekdayLabels[dayIndex];
        weekdays.appendChild(weekday);
      }
      calendar.appendChild(weekdays);

      const days = document.createElement("div");
      days.className = "date-picker-day-grid";
      const year = viewDate.getFullYear();
      const month = viewDate.getMonth();
      const offset = (new Date(year, month, 1).getDay() + 6) % 7;
      const dayCount = new Date(year, month + 1, 0).getDate();
      for (let blank = 0; blank < offset; blank += 1) {
        const spacer = document.createElement("span");
        spacer.setAttribute("aria-hidden", "true");
        days.appendChild(spacer);
      }
      for (let day = 1; day <= dayCount; day += 1) {
        const dateValue = year + "-" + String(month + 1).padStart(2, "0") + "-" + String(day).padStart(2, "0");
        const dayButton = makeButton(String(day), "date-picker-day", formatDate(dateValue), function () {
          chooseValue(dateValue);
        });
        if (input.value === dateValue) dayButton.classList.add("selected");
        if (dateValue === getTodayDate()) dayButton.classList.add("today");
        days.appendChild(dayButton);
      }
      calendar.appendChild(days);
      popover.appendChild(calendar);
    }

    const footer = document.createElement("div");
    footer.className = "date-picker-footer";
    const currentButton = makeButton(
      t(isMonthPicker ? "currentMonthLabel" : "todayLabel"),
      "date-picker-current",
      t(isMonthPicker ? "currentMonthLabel" : "todayLabel"),
      function () {
        chooseValue(isMonthPicker ? getCurrentMonth() : getTodayDate());
      }
    );
    footer.appendChild(currentButton);
    popover.appendChild(footer);
  }

  button.addEventListener("click", function () {
    const shouldOpen = popover.hidden;
    if (!shouldOpen) {
      closePicker(false);
      return;
    }
    viewDate = parsePickerValue(input);
    renderPicker();
    popover.hidden = false;
    const triggerRect = button.getBoundingClientRect();
    const popoverHeight = popover.getBoundingClientRect().height;
    const spaceBelow = window.innerHeight - triggerRect.bottom;
    const spaceAbove = triggerRect.top;
    if (spaceBelow < popoverHeight + 12 && spaceAbove > spaceBelow) {
      popover.dataset.placement = "top";
    } else {
      delete popover.dataset.placement;
    }
    button.setAttribute("aria-expanded", "true");
  });

  document.addEventListener("click", function (event) {
    if (!wrapper.contains(event.target)) closePicker(false);
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !popover.hidden) closePicker(true);
  });

  datePickerInstances.set(input, { refresh: refresh });
  refresh();
}

function initializeDatePickers() {
  document.querySelectorAll(".date-control > input[type='date'], .date-control > input[type='month']")
    .forEach(initializeDatePicker);
}

function setDefaultReportDates() {
  const currentMonth = getCurrentMonth();
  const parts = currentMonth.split("-").map(Number);
  const lastDay = new Date(parts[0], parts[1], 0).getDate();

  reportMonthInput.value = currentMonth;
  reportStartInput.value = currentMonth + "-01";
  reportEndInput.value = currentMonth + "-" + String(lastDay).padStart(2, "0");
}

function getSelectedDateRange() {
  if (reportMode.value === "month") {
    if (!reportMonthInput.value) {
      return null;
    }

    const parts = reportMonthInput.value.split("-").map(Number);
    const lastDay = new Date(parts[0], parts[1], 0).getDate();

    return {
      start: reportMonthInput.value + "-01",
      end: reportMonthInput.value + "-" + String(lastDay).padStart(2, "0")
    };
  }

  const start = reportStartInput.value;
  const end = reportEndInput.value;

  if (!start || !end || start > end) {
    return null;
  }

  return { start: start, end: end };
}

function getDaysInRange(start, end) {
  const startDate = new Date(start + "T00:00:00");
  const endDate = new Date(end + "T00:00:00");
  const millisecondsPerDay = 24 * 60 * 60 * 1000;

  return Math.floor((endDate - startDate) / millisecondsPerDay) + 1;
}

function saveExpenses() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

function renderQuickExpenses() {
  quickExpenseOptions.replaceChildren();
  quickExpenseStatus.hidden = true;
  quickExpenseStatus.textContent = "";

  if (editingExpense) {
    quickExpensePanel.hidden = true;
    return;
  }

  const availableCategories = new Set(
    Array.from(categorySelect.options).map(function (option) { return option.value; })
  );
  const recent = [];
  const seen = new Set();

  for (let index = expenses.length - 1; index >= 0 && recent.length < 5; index -= 1) {
    const expense = expenses[index];
    if (!expense || typeof expense.name !== "string" || !expense.name.trim()) continue;

    const currency = SUPPORTED_CURRENCIES.includes(expense.currency) ? expense.currency : "UZS";
    const key = [expense.name.trim().toLocaleLowerCase(), expense.category, currency].join("|");
    if (seen.has(key) || !availableCategories.has(expense.category)) continue;
    seen.add(key);
    recent.push({ expense: expense, currency: currency, key: key });
  }

  quickExpensePanel.hidden = recent.length === 0;

  recent.forEach(function (item) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "quick-expense-option";
    button.setAttribute("aria-pressed", "false");

    const name = document.createElement("span");
    name.className = "quick-expense-option-name";
    name.textContent = item.expense.name;

    const details = document.createElement("span");
    details.className = "quick-expense-option-details";
    details.textContent = getCategoryLabel(item.expense.category, true) + " · " + item.currency;
    button.append(name, details);

    button.addEventListener("click", function () {
      if (!getRateToUzs(item.currency)) {
        alert(t("currencyRateRequired"));
        return;
      }

      quickExpenseOptions.querySelectorAll(".quick-expense-option").forEach(function (option) {
        const isSelected = option === button;
        option.classList.toggle("selected", isSelected);
        option.setAttribute("aria-pressed", String(isSelected));
      });

      nameInput.value = item.expense.name;
      nameInput.dispatchEvent(new Event("input", { bubbles: true }));
      categorySelect.value = item.expense.category;
      categorySelect.dispatchEvent(new Event("change", { bubbles: true }));
      expenseCurrencySelect.value = item.currency;
      lastExpenseCurrency = item.currency;
      renderExpenseCurrencyMenu();
      amountInput.value = "";
      expenseDateInput.value = getTodayDate();
      expenseDateInput.dispatchEvent(new Event("change", { bubbles: true }));
      refreshDatePicker(expenseDateInput);
      quickExpenseStatus.textContent = t("quickExpenseSelected");
      quickExpenseStatus.hidden = false;
      amountInput.focus();
    });

    quickExpenseOptions.appendChild(button);
  });
}

function renderCategoryChart(categoryEntries) {
  categoryChart.replaceChildren();

  if (categoryEntries.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.textContent = t("chartEmpty");
    categoryChart.appendChild(emptyMessage);
    return;
  }

  const chartColorsByPalette = {
    emerald: { ovqat: "#e3ae42", avtobus: "#6097b5", taksi: "#1f6b50", uy: "#9174ae", talim: "#6479a8", aloqa: "#408e90", sogliq: "#93a24b", boshqa: "#88948e" },
    ocean: { ovqat: "#e6a34d", avtobus: "#3298b8", taksi: "#155a78", uy: "#7188ce", talim: "#4266a1", aloqa: "#54b7a5", sogliq: "#8da863", boshqa: "#7c929a" },
    violet: { ovqat: "#e3ae42", avtobus: "#708bd0", taksi: "#7253ad", uy: "#a77ac9", talim: "#57418a", aloqa: "#568eb3", sogliq: "#8c9b66", boshqa: "#92909e" },
    amber: { ovqat: "#dc9f32", avtobus: "#668db0", taksi: "#815317", uy: "#aa7445", talim: "#897447", aloqa: "#4e8c80", sogliq: "#92954c", boshqa: "#8d887d" },
    rose: { ovqat: "#e3a34c", avtobus: "#7787bf", taksi: "#8a3f5d", uy: "#a65e8d", talim: "#65538f", aloqa: "#548f91", sogliq: "#9a9454", boshqa: "#92858b" }
  };
  const colorsByCategory = chartColorsByPalette[currentPalette] || chartColorsByPalette.emerald;
  const fallbackColors = Object.values(colorsByCategory);
  const total = categoryEntries.reduce(function (sum, entry) {
    return sum + entry[1];
  }, 0);
  const segments = [];
  let currentAngle = 0;

  categoryEntries.forEach(function (entry, index) {
    const segmentAngle = (entry[1] / total) * 360;
    const nextAngle = currentAngle + segmentAngle;
    const segmentColor = colorsByCategory[entry[0]] ||
      fallbackColors[index % fallbackColors.length];
    segments.push(
      segmentColor + " " + currentAngle + "deg " + nextAngle + "deg"
    );
    currentAngle = nextAngle;
  });

  const chartLayout = document.createElement("div");
  chartLayout.className = "chart-layout";

  const donut = document.createElement("div");
  donut.className = "chart-donut";
  donut.style.background = "conic-gradient(" + segments.join(", ") + ")";
  donut.setAttribute("role", "img");
  donut.setAttribute("aria-label", t("chartImageLabel"));

  const center = document.createElement("div");
  center.className = "chart-center";

  const centerLabel = document.createElement("span");
  centerLabel.textContent = t("chartCenterLabel");

  const centerTotal = document.createElement("strong");
  centerTotal.textContent = formatMoney(total);
  center.append(centerLabel, centerTotal);
  donut.appendChild(center);

  const legend = document.createElement("ul");
  legend.className = "chart-legend";

  categoryEntries.forEach(function (entry, index) {
    const categoryId = entry[0];
    const categoryLabel = getCategoryLabel(categoryId, true);
    const amount = entry[1];
    const item = document.createElement("li");
    item.className = "chart-legend-item";

    const dot = document.createElement("span");
    dot.className = "chart-color-dot";
    dot.style.backgroundColor = colorsByCategory[categoryId] ||
      fallbackColors[index % fallbackColors.length];
    dot.setAttribute("aria-hidden", "true");

    const name = document.createElement("span");
    name.className = "chart-legend-name";
    name.textContent = categoryLabel;

    const value = document.createElement("span");
    value.className = "chart-legend-value";
    const percentage = ((amount / total) * 100).toFixed(1);
    value.textContent = formatMoney(amount) + " · " + percentage + "%";

    item.append(dot, name, value);
    legend.appendChild(item);
  });

  chartLayout.append(donut, legend);
  categoryChart.appendChild(chartLayout);
}

function renderExpenseList(filteredExpenses) {
  expenseList.replaceChildren();

  if (filteredExpenses.length === 0) {
    const emptyMessage = document.createElement("li");
    emptyMessage.textContent = t("listEmpty");
    expenseList.appendChild(emptyMessage);
    return;
  }

  filteredExpenses.forEach(function (expense) {
    const listItem = document.createElement("li");
    listItem.textContent =
      expense.name + " - " + getCategoryLabel(expense.category, true) + " - " +
      formatCurrencyUnits(
        Number.isFinite(expense.enteredAmount) ? expense.enteredAmount : expense.amount,
        expense.currency || "UZS"
      ) + " - " + t("datePrefix") + " " + formatDate(expense.date);

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "edit-button";
    editButton.textContent = t("edit");
    editButton.addEventListener("click", function () {
      editingExpense = expense;
      renderQuickExpenses();
      nameInput.value = expense.name;
      categorySelect.value = expense.category;
      expenseCurrencySelect.value = expense.currency || "UZS";
      lastExpenseCurrency = expenseCurrencySelect.value;
      renderExpenseCurrencyMenu();
      amountInput.value = Number.isFinite(expense.enteredAmount)
        ? expense.enteredAmount : expense.amount;
      formatAmountInput(amountInput);
      expenseDateInput.value = expense.date;
      refreshDatePicker(expenseDateInput);
      submitButton.textContent = getSubmitButtonText();
      form.scrollIntoView({ behavior: "smooth", block: "center" });
      nameInput.focus();
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = t("delete");
    deleteButton.addEventListener("click", function () {
      const confirmed = confirm(t("deleteConfirm"));
      if (!confirmed) {
        return;
      }

      const expenseIndex = expenses.indexOf(expense);
      if (expenseIndex < 0) return;
      expenses.splice(expenseIndex, 1);
      expenseTrash.unshift({
        id: "trash-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8),
        expense: expense,
        deletedAt: Date.now()
      });
      if (editingExpense === expense) {
        editingExpense = null;
        form.reset();
        expenseDateInput.value = getTodayDate();
        refreshDatePicker(expenseDateInput);
        submitButton.textContent = getSubmitButtonText();
      }
      saveExpenses();
      saveExpenseTrash();
      renderTrash();
      renderQuickExpenses();
      renderReport();
    });

    listItem.appendChild(editButton);
    listItem.appendChild(deleteButton);
    expenseList.appendChild(listItem);
  });
}

function renderReport(showValidationMessage = false) {
  const range = getSelectedDateRange();

  if (!range) {
    if (showValidationMessage) {
      alert(t("reportDateError"));
    }
    return;
  }

  const reportExpenses = expenses.filter(function (expense) {
    return expense.date >= range.start && expense.date <= range.end;
  });

  const filteredExpenses = activeCategory === "all"
    ? reportExpenses
    : reportExpenses.filter(function (expense) {
        return expense.category === activeCategory;
      });

  const reportTotal = filteredExpenses.reduce(function (sum, expense) {
    return sum + expense.amount;
  }, 0);

  const today = getTodayDate();
  const todayTotal = expenses
    .filter(function (expense) {
      return expense.date === today;
    })
    .reduce(function (sum, expense) {
      return sum + expense.amount;
    }, 0);

  const averageDaily = Math.round(
    reportTotal / getDaysInRange(range.start, range.end)
  );

  totalAmountElement.textContent = formatMoney(
    expenses.reduce(function (sum, expense) {
      return sum + expense.amount;
    }, 0)
  );
  todayTotalElement.textContent = formatMoney(todayTotal);
  reportTotalElement.textContent = formatMoney(reportTotal);
  averageDailyElement.textContent = formatMoney(averageDaily);
  renderWeeklySummary(today);

  reportCategoryList.replaceChildren();
  const categoryTotals = {};

  filteredExpenses.forEach(function (expense) {
    categoryTotals[expense.category] =
      (categoryTotals[expense.category] || 0) + expense.amount;
  });

  const sortedCategoryTotals = Object.entries(categoryTotals)
    .sort(function (first, second) {
      return second[1] - first[1];
    });

  sortedCategoryTotals.forEach(function (entry) {
      const item = document.createElement("li");
      item.textContent = getCategoryLabel(entry[0], true) + ": " + formatMoney(entry[1]);
      reportCategoryList.appendChild(item);
    });

  renderCategoryChart(sortedCategoryTotals);
  renderExpenseList(filteredExpenses);
  renderBudget();
}

function renderWeeklySummary(todayValue = getTodayDate()) {
  if (!weeklyTotalElement || !weeklyAverageElement || !weeklyTopCategoryElement) return;
  const todayParts = todayValue.split("-").map(Number);
  const startDate = new Date(todayParts[0], todayParts[1] - 1, todayParts[2], 12);
  startDate.setDate(startDate.getDate() - 6);
  const startKey = startDate.getFullYear() + "-" + String(startDate.getMonth() + 1).padStart(2, "0") + "-" +
    String(startDate.getDate()).padStart(2, "0");
  const recentExpenses = expenses.filter(function (expense) {
    return expense.date >= startKey && expense.date <= todayValue;
  });
  const total = recentExpenses.reduce(function (sum, expense) { return sum + expense.amount; }, 0);
  const totalsByCategory = {};
  recentExpenses.forEach(function (expense) {
    totalsByCategory[expense.category] = (totalsByCategory[expense.category] || 0) + expense.amount;
  });
  const topCategory = Object.entries(totalsByCategory).sort(function (a, b) { return b[1] - a[1]; })[0];
  weeklyTotalElement.textContent = formatMoney(total);
  weeklyAverageElement.textContent = formatMoney(Math.round(total / 7));
  weeklyTopCategoryElement.textContent = topCategory
    ? getCategoryLabel(topCategory[0], true) + " · " + formatMoney(topCategory[1])
    : t("weeklyNoCategory");
}

categoryFiltersContainer.addEventListener("click", function (event) {
  const button = event.target.closest(".category-filter");
  if (!button) {
    return;
  }
  activeCategory = button.dataset.category;
  renderCategoryFilters();
  renderReport();
});

reportMode.addEventListener("change", function () {
  const isMonthMode = reportMode.value === "month";
  monthFilter.hidden = !isMonthMode;
  rangeFilter.hidden = isMonthMode;
  renderReport();
});

applyReportButton.addEventListener("click", function () {
  renderReport(true);
});

budgetMonthInput.value = getCurrentMonthKey();
budgetMonthInput.addEventListener("change", renderBudget);

budgetForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const amount = readAmountInput(monthlyBudgetInput);
  if (!isValidAmountForCurrency(amount, primaryCurrency)) {
    alert(t("budgetAmountError"));
    return;
  }
  const amountInUzs = convertToUzs(amount, primaryCurrency);
  if (amountInUzs === null) {
    alert(t("currencyRateRequired"));
    return;
  }

  const budget = getBudgetForMonth(budgetMonthInput.value);
  budget.monthlyLimit = amountInUzs;
  saveBudgetForMonth(budgetMonthInput.value, budget);
  renderBudget();
});

categoryBudgetForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const categoryId = budgetCategorySelect.value;
  const amount = readAmountInput(budgetCategoryAmountInput);
  if (!categoryId || !isValidAmountForCurrency(amount, primaryCurrency)) {
    alert(t("categoryLimitError"));
    return;
  }
  const amountInUzs = convertToUzs(amount, primaryCurrency);
  if (amountInUzs === null) {
    alert(t("currencyRateRequired"));
    return;
  }

  const budget = getBudgetForMonth(budgetMonthInput.value);
  budget.categoryLimits[categoryId] = amountInUzs;
  saveBudgetForMonth(budgetMonthInput.value, budget);
  categoryBudgetForm.reset();
  renderBudget();
});

primaryCurrencySelect.value = primaryCurrency;
expenseCurrencySelect.value = primaryCurrency;
let lastExpenseCurrency = primaryCurrency;

function renderExpenseCurrencyMenu() {
  if (!expenseCurrencyMenu || !expenseCurrencyCurrent || !expenseCurrencyTrigger) return;
  expenseCurrencyCurrent.textContent = expenseCurrencySelect.value;
  expenseCurrencyTrigger.setAttribute("aria-label", t("expenseCurrencyLabel") + ": " + expenseCurrencyCurrent.textContent);
  expenseCurrencyMenu.replaceChildren();

  SUPPORTED_CURRENCIES.forEach(function (currency) {
    const option = document.createElement("button");
    const isSelected = currency === expenseCurrencySelect.value;
    option.type = "button";
    option.className = "currency-choice-option";
    option.setAttribute("role", "option");
    option.setAttribute("aria-selected", String(isSelected));
    option.classList.toggle("selected", isSelected);
    option.textContent = currency;
    option.addEventListener("click", function () {
      expenseCurrencySelect.value = currency;
      expenseCurrencySelect.dispatchEvent(new Event("change", { bubbles: true }));
      setExpenseCurrencyMenuOpen(false);
      expenseCurrencyTrigger.focus();
    });
    expenseCurrencyMenu.appendChild(option);
  });
}

function setExpenseCurrencyMenuOpen(isOpen) {
  expenseCurrencyMenu.hidden = !isOpen;
  expenseCurrencyTrigger.setAttribute("aria-expanded", String(isOpen));
}

expenseCurrencyTrigger.addEventListener("click", function () {
  setExpenseCurrencyMenuOpen(expenseCurrencyMenu.hidden);
});

expenseCurrencyTrigger.addEventListener("keydown", function (event) {
  if (event.key === "ArrowDown") {
    event.preventDefault();
    setExpenseCurrencyMenuOpen(true);
    expenseCurrencyMenu.querySelector(".currency-choice-option").focus();
  }
});

expenseCurrencyMenu.addEventListener("keydown", function (event) {
  const options = Array.from(expenseCurrencyMenu.querySelectorAll(".currency-choice-option"));
  const currentIndex = options.indexOf(document.activeElement);
  if (event.key === "Escape") {
    setExpenseCurrencyMenuOpen(false);
    expenseCurrencyTrigger.focus();
  } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    const step = event.key === "ArrowDown" ? 1 : -1;
    options[(currentIndex + step + options.length) % options.length].focus();
  }
});

document.addEventListener("click", function (event) {
  if (expenseCurrencyControl && !expenseCurrencyControl.contains(event.target)) {
    setExpenseCurrencyMenuOpen(false);
  }
});

function updateCurrencyCodes() {
  monthlyCurrencyCode.textContent = primaryCurrency;
  categoryCurrencyCode.textContent = primaryCurrency;
}

function renderPrimaryCurrencyMenu() {
  if (!primaryCurrencyMenu || !primaryCurrencyCurrent || !primaryCurrencyTrigger) return;
  const currencyNames = {
    uz: { UZS: "so‘m", USD: "dollar", EUR: "yevro", RUB: "rubl" },
    ru: { UZS: "сум", USD: "доллар", EUR: "евро", RUB: "рубль" },
    en: { UZS: "soum", USD: "dollar", EUR: "euro", RUB: "ruble" }
  }[currentLanguage];

  primaryCurrencyCurrent.textContent = primaryCurrency + " — " + currencyNames[primaryCurrency];
  primaryCurrencyTrigger.setAttribute(
    "aria-label",
    t("primaryCurrencyLabel") + ": " + primaryCurrencyCurrent.textContent
  );
  primaryCurrencyMenu.replaceChildren();

  SUPPORTED_CURRENCIES.forEach(function (currency) {
    const option = document.createElement("button");
    const isSelected = currency === primaryCurrency;
    option.type = "button";
    option.className = "currency-choice-option";
    option.setAttribute("role", "option");
    option.setAttribute("aria-selected", String(isSelected));
    option.classList.toggle("selected", isSelected);
    option.textContent = currency + " — " + currencyNames[currency];
    option.addEventListener("click", function () {
      primaryCurrencySelect.value = currency;
      primaryCurrencySelect.dispatchEvent(new Event("change", { bubbles: true }));
      setPrimaryCurrencyMenuOpen(false);
      primaryCurrencyTrigger.focus();
    });
    primaryCurrencyMenu.appendChild(option);
  });
}

function setPrimaryCurrencyMenuOpen(isOpen) {
  primaryCurrencyMenu.hidden = !isOpen;
  primaryCurrencyTrigger.setAttribute("aria-expanded", String(isOpen));
}

primaryCurrencyTrigger.addEventListener("click", function () {
  setPrimaryCurrencyMenuOpen(primaryCurrencyMenu.hidden);
});

primaryCurrencyTrigger.addEventListener("keydown", function (event) {
  if (event.key === "ArrowDown") {
    event.preventDefault();
    setPrimaryCurrencyMenuOpen(true);
    primaryCurrencyMenu.querySelector(".currency-choice-option").focus();
  }
});

primaryCurrencyMenu.addEventListener("keydown", function (event) {
  const options = Array.from(primaryCurrencyMenu.querySelectorAll(".currency-choice-option"));
  const currentIndex = options.indexOf(document.activeElement);
  if (event.key === "Escape") {
    setPrimaryCurrencyMenuOpen(false);
    primaryCurrencyTrigger.focus();
  } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    const step = event.key === "ArrowDown" ? 1 : -1;
    options[(currentIndex + step + options.length) % options.length].focus();
  }
});

document.addEventListener("click", function (event) {
  if (primaryCurrencyControl && !primaryCurrencyControl.contains(event.target)) {
    setPrimaryCurrencyMenuOpen(false);
  }
});

updateCurrencyCodes();
renderPrimaryCurrencyMenu();
renderExpenseCurrencyMenu();

profileNameInput.value = localStorage.getItem(PROFILE_KEY) || "";
nicknameInput.value = localStorage.getItem(NICKNAME_KEY) || "";
welcomeEnabledInput.checked = localStorage.getItem(WELCOME_ENABLED_KEY) !== "false";
function renderWelcome() {
  if (!welcomeCard || !welcomeEnabledInput || !welcomeEnabledInput.checked) {
    if (welcomeCard) welcomeCard.hidden = true;
    return;
  }
  const nickname = nicknameInput.value.trim() || profileNameInput.value.trim();
  welcomeTitle.textContent = nickname
    ? t("welcomeTitle").replace("{name}", nickname)
    : t("welcomeGeneric");
  const messages = t("welcomeMessages");
  const today = new Date();
  const messageIndex = (today.getFullYear() * 372 + today.getMonth() * 31 + today.getDate()) % messages.length;
  welcomeMessage.textContent = messages[messageIndex];
  welcomeCard.hidden = false;
}

function openIntroduction() {
  introReturnFocus = document.activeElement;
  introDialog.hidden = false;
  document.body.classList.add("intro-open");
  introSkipButton.focus();
}

let introReturnFocus = null;
function closeIntroduction() {
  localStorage.setItem(INTRO_SEEN_KEY, "true");
  introDialog.hidden = true;
  document.body.classList.remove("intro-open");
  if (introReturnFocus && introReturnFocus !== document.body && introReturnFocus.isConnected && introReturnFocus.getClientRects().length) {
    introReturnFocus.focus();
  } else if (introReplayButton.getClientRects().length) {
    introReplayButton.focus();
  } else {
    document.querySelector("#page-dashboard .dashboard-primary-link").focus();
  }
}

introReplayButton.addEventListener("click", openIntroduction);
introStartButton.addEventListener("click", closeIntroduction);
introSkipButton.addEventListener("click", closeIntroduction);
introDialog.addEventListener("click", function (event) {
  if (event.target === introDialog) closeIntroduction();
});
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && !introDialog.hidden) closeIntroduction();
});

nicknameForm.addEventListener("submit", function (event) {
  event.preventDefault();
  localStorage.setItem(NICKNAME_KEY, nicknameInput.value.trim());
  renderWelcome();
  showSaveFeedback(nicknameForm, nicknameSaveStatus, "nicknameSaved");
});

welcomeEnabledInput.addEventListener("change", function () {
  localStorage.setItem(WELCOME_ENABLED_KEY, String(welcomeEnabledInput.checked));
  renderWelcome();
});

function updateProfileInitials() {
  const words = profileNameInput.value.trim().split(/\s+/).filter(Boolean);
  const initials = words.length > 1
    ? words[0].charAt(0) + words[words.length - 1].charAt(0)
    : (words[0] || "PG").slice(0, 2);
  profileAvatarInitials.forEach(function (element) {
    element.textContent = initials.toLocaleUpperCase();
  });
}

function renderProfilePhoto() {
  const photo = localStorage.getItem(PROFILE_PHOTO_KEY);
  const hasPhoto = typeof photo === "string" && photo.startsWith("data:image/jpeg;base64,");
  profileAvatarImages.forEach(function (image) {
    image.hidden = !hasPhoto;
    if (hasPhoto) {
      image.src = photo;
    } else {
      image.removeAttribute("src");
    }
  });
  profileAvatarInitials.forEach(function (element) {
    element.hidden = hasPhoto;
  });
  removeProfilePhotoButton.disabled = !hasPhoto;
}

updateProfileInitials();
renderProfilePhoto();
profilePhotoButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    profilePhotoInput.click();
  });
});

profilePhotoInput.addEventListener("change", function () {
  const file = profilePhotoInput.files[0];
  if (!file) {
    return;
  }
  if (!/^image\/(png|jpeg|webp)$/.test(file.type) || file.size > 8 * 1024 * 1024) {
    alert(t("photoError"));
    profilePhotoInput.value = "";
    return;
  }

  const objectUrl = URL.createObjectURL(file);
  const sourceImage = new Image();
  sourceImage.onload = function () {
    URL.revokeObjectURL(objectUrl);
    const maxSide = 320;
    const scale = Math.min(1, maxSide / Math.max(sourceImage.width, sourceImage.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(sourceImage.width * scale));
    canvas.height = Math.max(1, Math.round(sourceImage.height * scale));
    const context = canvas.getContext("2d");
    if (!context) {
      alert(t("photoError"));
      return;
    }
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(sourceImage, 0, 0, canvas.width, canvas.height);
    canvas.toBlob(function (blob) {
      if (!blob) {
        alert(t("photoError"));
        return;
      }
      const reader = new FileReader();
      reader.onload = function () {
        try {
          localStorage.setItem(PROFILE_PHOTO_KEY, reader.result);
          renderProfilePhoto();
        } catch (error) {
          alert(t("photoError"));
        }
        profilePhotoInput.value = "";
      };
      reader.onerror = function () {
        alert(t("photoError"));
        profilePhotoInput.value = "";
      };
      reader.readAsDataURL(blob);
    }, "image/jpeg", 0.82);
  };
  sourceImage.onerror = function () {
    URL.revokeObjectURL(objectUrl);
    alert(t("photoError"));
    profilePhotoInput.value = "";
  };
  sourceImage.src = objectUrl;
});

removeProfilePhotoButton.addEventListener("click", function () {
  localStorage.removeItem(PROFILE_PHOTO_KEY);
  renderProfilePhoto();
});

profileForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = profileNameInput.value.trim();
  localStorage.setItem(PROFILE_KEY, name);
  updateProfileInitials();
  renderWelcome();
  showSaveFeedback(profileForm, profileSaveStatus, "profileSaved");
});

function showSaveFeedback(formElement, statusElement, messageKey) {
  const button = formElement.querySelector('button[type="submit"]');
  if (!button.dataset.saveIdleKey) button.dataset.saveIdleKey = button.dataset.i18n;
  button.dataset.i18n = "savedButton";
  button.textContent = t("savedButton");
  button.classList.add("save-complete");
  statusElement.dataset.i18n = messageKey;
  statusElement.textContent = t(messageKey);
  statusElement.hidden = false;
  window.clearTimeout(button.saveFeedbackTimer);
  button.saveFeedbackTimer = window.setTimeout(function () {
    button.dataset.i18n = button.dataset.saveIdleKey;
    button.textContent = t(button.dataset.saveIdleKey);
    button.classList.remove("save-complete");
    statusElement.hidden = true;
  }, 2200);
}

function isPennyGuardBackupKey(key) {
  return key.startsWith("pennyguard_final_beta_") ||
    key === PROFILE_KEY || key === PROFILE_PHOTO_KEY || key === LANGUAGE_KEY ||
    key === CUSTOM_CATEGORIES_KEY || key === LEGACY_STORAGE_KEY ||
    key.startsWith(LEGACY_BUDGET_KEY_PREFIX);
}

function downloadDataFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  dataToolsStatus.textContent = t("exportDone");
  dataToolsStatus.hidden = false;
}

function getPennyGuardBackupData() {
  const data = {};
  for (let index = 0; index < localStorage.length; index += 1) {
    const key = localStorage.key(index);
    if (isPennyGuardBackupKey(key)) data[key] = localStorage.getItem(key);
  }
  return data;
}

document.querySelector("#export-json").addEventListener("click", function () {
  const backup = {
    app: "PennyGuard",
    format: "pennyguard-backup",
    version: 1,
    exportedAt: new Date().toISOString(),
    data: getPennyGuardBackupData()
  };
  const dateStamp = new Date().toISOString().slice(0, 10);
  downloadDataFile("pennyguard-backup-" + dateStamp + ".json", JSON.stringify(backup, null, 2), "application/json;charset=utf-8");
});

function csvCell(value) {
  let text = String(value === null || value === undefined ? "" : value);
  if (/^[=+@\-\t\r]/.test(text)) text = "'" + text;
  return "\"" + text.replace(/\"/g, "\"\"") + "\"";
}

document.querySelector("#export-csv").addEventListener("click", function () {
  const rows = [[t("csvExpenseName"), t("csvCategory"), t("csvDate"), t("csvEnteredAmount"), t("csvCurrency"), t("csvUzsAmount"), t("csvRate"), t("csvCategoryId")]];
  expenses.forEach(function (expense) {
    rows.push([
      expense.name,
      expense.categoryLabel || getCategoryLabel(expense.category, true),
      expense.date,
      Number.isFinite(expense.enteredAmount) ? expense.enteredAmount : expense.amount,
      expense.currency || "UZS",
      expense.amount,
      Number.isFinite(expense.exchangeRate) ? expense.exchangeRate : "",
      expense.category
    ]);
  });
  const csv = "\uFEFF" + rows.map(function (row) { return row.map(csvCell).join(","); }).join("\r\n");
  downloadDataFile("pennyguard-expenses-" + new Date().toISOString().slice(0, 10) + ".csv", csv, "text/csv;charset=utf-8");
});

function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let inQuotes = false;
  const source = text.replace(/^\uFEFF/, "");
  for (let index = 0; index < source.length; index += 1) {
    const character = source[index];
    if (inQuotes) {
      if (character === '"' && source[index + 1] === '"') {
        cell += '"';
        index += 1;
      } else if (character === '"') {
        inQuotes = false;
      } else {
        cell += character;
      }
    } else if (character === '"' && cell.length === 0) {
      inQuotes = true;
    } else if (character === ",") {
      row.push(cell);
      cell = "";
    } else if (character === "\n" || character === "\r") {
      if (character === "\r" && source[index + 1] === "\n") index += 1;
      row.push(cell);
      if (row.some(function (value) { return value.trim() !== ""; })) rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += character;
    }
  }
  if (inQuotes) throw new Error("CSV has an unclosed quoted field");
  row.push(cell);
  if (row.some(function (value) { return value.trim() !== ""; })) rows.push(row);
  return rows;
}

function normalizeCategoryText(value) {
  return String(value || "").trim().toLocaleLowerCase();
}

function resolveCsvCategory(categoryLabel, categoryId) {
  const existingIds = getAllCategoryIds();
  if (categoryId && existingIds.includes(categoryId)) return categoryId;
  if (categoryId && categoryId.startsWith("custom-")) {
    customCategories.push({ id: categoryId, name: categoryLabel || getCategoryLabel("boshqa", true) });
    return categoryId;
  }
  const normalizedLabel = normalizeCategoryText(categoryLabel);
  for (const id of Object.keys(translations[currentLanguage].category)) {
    const matchesLanguage = Object.keys(translations).some(function (language) {
      const labels = translations[language].category[id];
      return labels && labels.some(function (label) { return normalizeCategoryText(label) === normalizedLabel; });
    });
    if (matchesLanguage) return id;
  }
  const existingCustom = customCategories.find(function (item) {
    return normalizeCategoryText(item.name) === normalizedLabel;
  });
  if (existingCustom) return existingCustom.id;
  if (!normalizedLabel) return "boshqa";
  const newId = "custom-import-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  customCategories.push({ id: newId, name: categoryLabel.trim() });
  return newId;
}

function parseCsvAmount(value) {
  const normalized = String(value || "").trim().replace(/\s/g, "");
  if (!/^(?:\d+)(?:\.\d+)?$/.test(normalized)) return NaN;
  return Number(normalized);
}

function isValidIsoDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + "T12:00:00");
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

importCsvInput.addEventListener("change", async function () {
  const file = importCsvInput.files[0];
  importCsvInput.value = "";
  if (!file) return;
  if (file.size > 12 * 1024 * 1024) {
    dataToolsStatus.textContent = t("csvImportInvalid");
    dataToolsStatus.hidden = false;
    return;
  }
  try {
    const rows = parseCsv(await file.text());
    if (rows.length < 2 || rows[0].length < 7) throw new Error("CSV columns are missing");
    const knownHeaders = Object.keys(translations).some(function (language) {
      return rows[0][0].trim() === translations[language].csvExpenseName;
    });
    if (!knownHeaders) throw new Error("Unexpected CSV header");

    const imported = rows.slice(1).map(function (columns) {
      if (columns.length < 7) throw new Error("CSV row is incomplete");
      const name = columns[0].trim();
      const categoryLabel = columns[1].trim();
      const date = columns[2].trim();
      const enteredAmount = parseCsvAmount(columns[3]);
      const currency = columns[4].trim().toUpperCase();
      const amount = parseCsvAmount(columns[5]);
      const exchangeRate = columns[6].trim() ? parseCsvAmount(columns[6]) : null;
      if (!name || name.length > 60 || !categoryLabel || !isValidIsoDate(date) ||
          !SUPPORTED_CURRENCIES.includes(currency) || !Number.isFinite(enteredAmount) || enteredAmount <= 0 ||
          !Number.isFinite(amount) || amount <= 0 ||
          (currency === "UZS" && (!Number.isInteger(enteredAmount) || !Number.isInteger(amount))) ||
          (currency !== "UZS" && (!Number.isFinite(exchangeRate) || exchangeRate <= 0))) {
        throw new Error("CSV contains an invalid expense");
      }
      return {
        name: name,
        categoryId: columns[7] ? columns[7].trim() : "",
        categoryLabel: categoryLabel,
        date: date,
        enteredAmount: enteredAmount,
        currency: currency,
        amount: amount,
        exchangeRate: currency === "UZS" ? 1 : exchangeRate,
        rateDate: currencyRateData ? currencyRateData.date : date
      };
    });
    if (!imported.length) throw new Error("CSV contains no expenses");
    if (!window.confirm(t("csvImportConfirm"))) return;
    const readyToSave = imported.map(function (expense) {
      return {
        name: expense.name,
        category: resolveCsvCategory(expense.categoryLabel, expense.categoryId),
        categoryLabel: expense.categoryLabel,
        date: expense.date,
        enteredAmount: expense.enteredAmount,
        currency: expense.currency,
        amount: expense.amount,
        exchangeRate: expense.exchangeRate,
        rateDate: expense.rateDate
      };
    });
    const previousExpenses = expenses.slice();
    const previousCustomCategories = customCategories.slice();
    const previousCategoryData = localStorage.getItem(CUSTOM_CATEGORIES_KEY);
    try {
      expenses.push(...readyToSave);
      localStorage.setItem(CUSTOM_CATEGORIES_KEY, JSON.stringify(customCategories));
      saveExpenses();
    } catch {
      expenses = previousExpenses;
      customCategories = previousCustomCategories;
      try {
        if (previousCategoryData === null) localStorage.removeItem(CUSTOM_CATEGORIES_KEY);
        else localStorage.setItem(CUSTOM_CATEGORIES_KEY, previousCategoryData);
      } catch (restoreError) {
        // Keep the current browser session usable even if storage is full.
      }
      dataToolsStatus.textContent = t("importFailed");
      dataToolsStatus.hidden = false;
      return;
    }
    populateExpenseCategorySelect();
    populateBudgetCategorySelect();
    renderCustomCategoryManager();
    renderCategoryFilters();
    renderQuickExpenses();
    renderReport();
    dataToolsStatus.textContent = t("csvImportDone").replace("{count}", String(readyToSave.length));
    dataToolsStatus.hidden = false;
  } catch (error) {
    dataToolsStatus.textContent = t("csvImportInvalid");
    dataToolsStatus.hidden = false;
  }
});

function validateBackupData(backup) {
  if (!backup || backup.app !== "PennyGuard" || backup.format !== "pennyguard-backup" ||
      backup.version !== 1 || !backup.data || typeof backup.data !== "object" || Array.isArray(backup.data)) return false;
  const entries = Object.entries(backup.data);
  if (entries.length > 300) return false;
  let totalSize = 0;
  const jsonKeys = new Set([
    STORAGE_KEY, LEGACY_STORAGE_KEY, EXPENSE_TRASH_KEY, NOTES_STORAGE_KEY, DEBTS_STORAGE_KEY,
    CUSTOM_CATEGORIES_KEY, CURRENCY_RATES_KEY
  ]);
  for (const [key, value] of entries) {
    if (!isPennyGuardBackupKey(key) || typeof value !== "string") return false;
    totalSize += key.length + value.length;
    if (totalSize > 12 * 1024 * 1024) return false;
    if (jsonKeys.has(key) || key.startsWith(BUDGET_KEY_PREFIX) || key.startsWith(LEGACY_BUDGET_KEY_PREFIX)) {
      let parsed;
      try { parsed = JSON.parse(value); } catch (error) { return false; }
      if ([STORAGE_KEY, LEGACY_STORAGE_KEY, EXPENSE_TRASH_KEY, NOTES_STORAGE_KEY, DEBTS_STORAGE_KEY, CUSTOM_CATEGORIES_KEY].includes(key) && !Array.isArray(parsed)) return false;
      if ((key.startsWith(BUDGET_KEY_PREFIX) || key.startsWith(LEGACY_BUDGET_KEY_PREFIX) || key === CURRENCY_RATES_KEY) && (!parsed || typeof parsed !== "object" || Array.isArray(parsed))) return false;
    }
  }
  return true;
}

importJsonInput.addEventListener("change", async function () {
  const file = importJsonInput.files[0];
  importJsonInput.value = "";
  if (!file) return;
  if (file.size > 12 * 1024 * 1024) {
    dataToolsStatus.textContent = t("importInvalid");
    dataToolsStatus.hidden = false;
    return;
  }
  try {
    const backup = JSON.parse(await file.text());
    if (!validateBackupData(backup)) throw new Error("Invalid backup");
    if (!window.confirm(t("importConfirm"))) return;

    const previous = getPennyGuardBackupData();
    try {
      Object.keys(previous).forEach(function (key) { localStorage.removeItem(key); });
      Object.entries(backup.data).forEach(function ([key, value]) { localStorage.setItem(key, value); });
    } catch (error) {
      Object.keys(getPennyGuardBackupData()).forEach(function (key) { localStorage.removeItem(key); });
      Object.entries(previous).forEach(function ([key, value]) { localStorage.setItem(key, value); });
      throw error;
    }
    dataToolsStatus.textContent = t("importDone");
    dataToolsStatus.hidden = false;
    window.setTimeout(function () { window.location.reload(); }, 900);
  } catch (error) {
    dataToolsStatus.textContent = t("importInvalid");
    dataToolsStatus.hidden = false;
  }
});

customCategoryForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = customCategoryNameInput.value.trim();
  if (!name) {
    alert(t("customCategoryError"));
    return;
  }
  const knownNames = getAllCategoryIds().map(function (categoryId) {
    return getCategoryLabel(categoryId, true).trim().toLocaleLowerCase();
  });
  if (knownNames.includes(name.toLocaleLowerCase())) {
    alert(t("duplicateCategoryError"));
    return;
  }

  customCategories.push({
    id: "custom-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
    name: name
  });
  localStorage.setItem(CUSTOM_CATEGORIES_KEY, JSON.stringify(customCategories));
  customCategoryForm.reset();
  populateExpenseCategorySelect();
  populateBudgetCategorySelect();
  renderCustomCategoryManager();
  renderCategoryFilters();
  renderQuickExpenses();
  renderBudget();
});

customCategoryList.addEventListener("click", function (event) {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const row = button.closest(".custom-category-row");
  const categoryId = row && row.dataset.categoryId;
  const category = customCategories.find(function (item) { return item.id === categoryId; });
  if (!category) return;

  if (button.dataset.action === "edit") {
    const editor = document.createElement("form");
    editor.className = "custom-category-editor";
    const input = document.createElement("input");
    input.type = "text";
    input.maxLength = 30;
    input.required = true;
    input.value = category.name;
    input.setAttribute("aria-label", t("categoryNamePrompt"));
    const save = document.createElement("button");
    save.type = "submit";
    save.className = "secondary-button";
    save.textContent = t("saveCategory");
    const cancel = document.createElement("button");
    cancel.type = "button";
    cancel.className = "secondary-button";
    cancel.dataset.action = "cancel";
    cancel.textContent = t("cancelEdit");
    editor.append(input, save, cancel);
    row.replaceChildren(editor);
    input.focus();
    return;
  }

  if (button.dataset.action === "cancel") {
    renderCustomCategoryManager();
    return;
  }

  if (button.dataset.action === "delete") {
    if (!confirm(t("categoryDeleteConfirm"))) return;
    expenses.forEach(function (expense) {
      if (expense.category === categoryId) {
        expense.category = "boshqa";
        expense.categoryLabel = getCategoryLabel("boshqa", true);
      }
    });
    expenseTrash.forEach(function (entry) {
      if (entry.expense.category === categoryId) {
        entry.expense.category = "boshqa";
        entry.expense.categoryLabel = getCategoryLabel("boshqa", true);
      }
    });
    saveExpenseTrash();
    saveExpenses();
    for (let index = 0; index < localStorage.length; index += 1) {
      const key = localStorage.key(index);
      if (!key || !key.startsWith(BUDGET_KEY_PREFIX)) continue;
      try {
        const budget = JSON.parse(localStorage.getItem(key) || "{}");
        if (budget.categoryLimits && Object.prototype.hasOwnProperty.call(budget.categoryLimits, categoryId)) {
          delete budget.categoryLimits[categoryId];
          localStorage.setItem(key, JSON.stringify(budget));
        }
      } catch (error) {
        // A damaged saved budget should not prevent removing the custom category.
      }
    }
    customCategories = customCategories.filter(function (item) { return item.id !== categoryId; });
    localStorage.setItem(CUSTOM_CATEGORIES_KEY, JSON.stringify(customCategories));
    let changedRecurringCategory = false;
    recurringExpenses.forEach(function (entry) {
      if (entry.category === categoryId) {
        entry.category = "boshqa";
        changedRecurringCategory = true;
      }
    });
    if (changedRecurringCategory) saveRecurringExpenses();
    if (activeCategory === categoryId) activeCategory = "all";
    populateExpenseCategorySelect();
    populateBudgetCategorySelect();
    renderCustomCategoryManager();
    renderCategoryFilters();
    renderQuickExpenses();
    renderRecurringExpenses();
    renderReport();
    return;
  }
});

customCategoryList.addEventListener("submit", function (event) {
  const editor = event.target.closest(".custom-category-editor");
  if (!editor) return;
  event.preventDefault();
  const row = editor.closest(".custom-category-row");
  const category = customCategories.find(function (item) { return item.id === row.dataset.categoryId; });
  const newName = editor.querySelector("input").value.trim();
  if (!newName) return;
  const duplicate = customCategories.some(function (item) {
    return item.id !== category.id && item.name.trim().toLocaleLowerCase() === newName.toLocaleLowerCase();
  }) || Object.keys(translations[currentLanguage].category).some(function (id) {
    return getCategoryLabel(id, true).trim().toLocaleLowerCase() === newName.toLocaleLowerCase();
  });
  if (duplicate) {
    alert(t("duplicateCategoryError"));
    return;
  }
  category.name = newName;
  localStorage.setItem(CUSTOM_CATEGORIES_KEY, JSON.stringify(customCategories));
  populateExpenseCategorySelect();
  populateBudgetCategorySelect();
  renderCustomCategoryManager();
  renderCategoryFilters();
  renderQuickExpenses();
  renderRecurringExpenses();
  renderReport();
});

expenseDateInput.value = getTodayDate();
setDefaultReportDates();
initializeDatePickers();

const expenseFieldRules = [
  {
    input: nameInput,
    error: document.querySelector("#expense-name-error"),
    messageKey: "expenseNameRequired",
    isValid: function () { return nameInput.value.trim().length > 0; }
  },
  {
    input: categorySelect,
    error: document.querySelector("#expense-category-error"),
    messageKey: "expenseCategoryRequired",
    isValid: function () { return categorySelect.value !== ""; }
  },
  {
    input: amountInput,
    error: document.querySelector("#expense-amount-error"),
    messageKey: "expenseAmountRequired",
    isValid: function () {
      const amount = readAmountInput(amountInput);
      return isValidAmountForCurrency(amount, expenseCurrencySelect.value);
    }
  },
  {
    input: expenseDateInput,
    error: document.querySelector("#expense-date-error"),
    messageKey: "expenseDateRequired",
    isValid: function () { return expenseDateInput.value !== ""; }
  }
];

function setExpenseFieldError(field, hasError) {
  field.input.closest(".expense-field").classList.toggle("is-invalid", hasError);
  field.input.setAttribute("aria-invalid", String(hasError));
  const datePickerButton = field.input.closest(".date-control") &&
    field.input.closest(".date-control").querySelector(".date-picker-trigger");
  if (datePickerButton) datePickerButton.setAttribute("aria-invalid", String(hasError));
  field.error.hidden = !hasError;
  field.error.textContent = hasError ? t(field.messageKey) : "";
}

function validateExpenseFields() {
  const invalidFields = expenseFieldRules.filter(function (field) {
    const isValid = field.isValid();
    setExpenseFieldError(field, !isValid);
    return !isValid;
  });

  if (invalidFields.length === 0) return true;

  const firstInvalidInput = invalidFields[0].input;
  const datePickerButton = firstInvalidInput.closest(".date-control") &&
    firstInvalidInput.closest(".date-control").querySelector(".date-picker-trigger");
  const firstInvalidControl = datePickerButton || firstInvalidInput;
  firstInvalidControl.scrollIntoView({ behavior: "smooth", block: "center" });
  firstInvalidControl.focus({ preventScroll: true });
  return false;
}

expenseFieldRules.forEach(function (field) {
  ["input", "change"].forEach(function (eventName) {
    field.input.addEventListener(eventName, function () {
      if (!field.error.hidden) {
        setExpenseFieldError(field, !field.isValid());
      }
    });
  });
});

expenseCurrencySelect.addEventListener("change", function () {
  const nextCurrency = expenseCurrencySelect.value;
  if (!getRateToUzs(nextCurrency)) {
    expenseCurrencySelect.value = lastExpenseCurrency;
    renderExpenseCurrencyMenu();
    alert(t("currencyRateRequired"));
    return;
  }
  lastExpenseCurrency = nextCurrency;
  renderExpenseCurrencyMenu();
  const amountField = expenseFieldRules.find(function (field) { return field.input === amountInput; });
  if (amountField && !amountField.error.hidden) {
    setExpenseFieldError(amountField, !amountField.isValid());
  }
});

primaryCurrencySelect.addEventListener("change", function () {
  const previousCurrency = primaryCurrency;
  const nextCurrency = primaryCurrencySelect.value;
  if (!getRateToUzs(nextCurrency)) {
    primaryCurrencySelect.value = previousCurrency;
    renderPrimaryCurrencyMenu();
    alert(t("currencyRateRequired"));
    return;
  }

  convertInputCurrency(monthlyBudgetInput, previousCurrency, nextCurrency);
  convertInputCurrency(budgetCategoryAmountInput, previousCurrency, nextCurrency);
  if (!editingExpense && expenseCurrencySelect.value === previousCurrency) {
    convertInputCurrency(amountInput, previousCurrency, nextCurrency);
    expenseCurrencySelect.value = nextCurrency;
    lastExpenseCurrency = nextCurrency;
    renderExpenseCurrencyMenu();
  }

  primaryCurrency = nextCurrency;
  localStorage.setItem(PRIMARY_CURRENCY_KEY, primaryCurrency);
  updateCurrencyCodes();
  renderPrimaryCurrencyMenu();
  const monthlyDraft = monthlyBudgetInput.value;
  const categoryDraft = budgetCategoryAmountInput.value;
  renderReport();
  monthlyBudgetInput.value = monthlyDraft;
  budgetCategoryAmountInput.value = categoryDraft;
});

recurringForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = recurringNameInput.value.trim();
  const amount = readAmountInput(recurringAmountInput);
  const currency = recurringCurrencySelect.value;
  const category = recurringCategorySelect.value;
  const nextDate = recurringNextDateInput.value;
  if (!name || !category || !nextDate || !isValidAmountForCurrency(amount, currency)) {
    alert(t("recurringAmountInvalid"));
    return;
  }

  recurringExpenses.push({
    id: "recurring-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8),
    name: name,
    amount: amount,
    currency: currency,
    category: category,
    frequency: recurringFrequencySelect.value,
    nextDate: nextDate,
    dayOfMonth: Number(nextDate.slice(-2))
  });
  saveRecurringExpenses();
  recurringForm.reset();
  recurringCurrencySelect.value = primaryCurrency;
  recurringNextDateInput.value = getTodayDate();
  renderRecurringExpenses();
  recurringStatus.textContent = t("recurringSaved");
  recurringStatus.hidden = false;
  window.clearTimeout(recurringStatus.hideTimer);
  recurringStatus.hideTimer = window.setTimeout(function () { recurringStatus.hidden = true; }, 2800);
});

function showExpenseUndo(expense) {
  if (!expenseUndoToast || !expenseUndoButton) return;
  lastUndoExpense = expense;
  expenseUndoToast.hidden = false;
  expenseUndoToast.querySelector("[data-i18n='expenseSavedUndoMessage']").textContent = t("expenseSavedUndoMessage");
  expenseUndoButton.hidden = false;
  window.clearTimeout(expenseUndoTimer);
  expenseUndoTimer = window.setTimeout(function () {
    expenseUndoToast.hidden = true;
    lastUndoExpense = null;
  }, 8000);
}

let lastUndoExpense = null;
let expenseUndoTimer = 0;
expenseUndoButton.addEventListener("click", function () {
  if (!lastUndoExpense) return;
  const index = expenses.indexOf(lastUndoExpense);
  if (index < 0) return;
  expenses.splice(index, 1);
  saveExpenses();
  renderQuickExpenses();
  renderReport();
  lastUndoExpense = null;
  window.clearTimeout(expenseUndoTimer);
  expenseUndoToast.querySelector("[data-i18n='expenseSavedUndoMessage']").textContent = t("expenseUndone");
  expenseUndoButton.hidden = true;
  window.setTimeout(function () { expenseUndoToast.hidden = true; }, 1800);
});

function recordRecurringExpense(entry) {
  const rate = getRateToUzs(entry.currency);
  if (!rate) {
    alert(t("recurringRateError"));
    return;
  }
  const amountInUzs = convertToUzs(entry.amount, entry.currency);
  if (!Number.isFinite(amountInUzs)) return;
  const expense = {
    name: entry.name,
    category: entry.category,
    categoryLabel: getCategoryLabel(entry.category, true),
    amount: amountInUzs,
    enteredAmount: entry.amount,
    currency: entry.currency,
    exchangeRate: rate,
    rateDate: currencyRateData ? currencyRateData.date : getTodayDate(),
    date: entry.nextDate
  };
  expenses.push(expense);
  let nextDate = getNextRecurringDate(entry.nextDate, entry.frequency, entry.dayOfMonth);
  let guard = 0;
  while (nextDate <= getTodayDate() && guard < 1200) {
    nextDate = getNextRecurringDate(nextDate, entry.frequency, entry.dayOfMonth);
    guard += 1;
  }
  entry.nextDate = nextDate;
  saveExpenses();
  saveRecurringExpenses();
  renderRecurringExpenses();
  renderQuickExpenses();
  renderReport();
  showExpenseUndo(expense);
}

recurringList.addEventListener("click", function (event) {
  const button = event.target.closest("button[data-recurring-action]");
  if (!button) return;
  const entry = recurringExpenses.find(function (item) { return item.id === button.dataset.recurringId; });
  if (!entry) return;
  if (button.dataset.recurringAction === "add") {
    recordRecurringExpense(entry);
  } else if (button.dataset.recurringAction === "remove") {
    recurringExpenses = recurringExpenses.filter(function (item) { return item.id !== entry.id; });
    saveRecurringExpenses();
    renderRecurringExpenses();
  }
});

form.addEventListener("submit", function (event) {
  event.preventDefault();
  if (!validateExpenseFields()) return;

  const name = nameInput.value.trim();
  const category = categorySelect.value;
  const categoryLabel =
    categorySelect.options[categorySelect.selectedIndex].text;
  const amount = readAmountInput(amountInput);
  const currency = expenseCurrencySelect.value;
  const amountInUzs = convertToUzs(amount, currency);
  const date = expenseDateInput.value;

  if (amountInUzs === null) {
    alert(t("currencyRateRequired"));
    return;
  }

  let newlyAddedExpense = null;
  if (editingExpense) {
    editingExpense.name = name;
    editingExpense.category = category;
    editingExpense.categoryLabel = categoryLabel;
    editingExpense.amount = amountInUzs;
    editingExpense.enteredAmount = amount;
    editingExpense.currency = currency;
    editingExpense.exchangeRate = getRateToUzs(currency);
    editingExpense.rateDate = currencyRateData ? currencyRateData.date : getTodayDate();
    editingExpense.date = date;
  } else {
    newlyAddedExpense = {
      name: name,
      category: category,
      categoryLabel: categoryLabel,
      amount: amountInUzs,
      enteredAmount: amount,
      currency: currency,
      exchangeRate: getRateToUzs(currency),
      rateDate: currencyRateData ? currencyRateData.date : getTodayDate(),
      date: date
    };
    expenses.push(newlyAddedExpense);
  }

  saveExpenses();
  form.reset();
  expenseCurrencySelect.value = primaryCurrency;
  lastExpenseCurrency = primaryCurrency;
  renderExpenseCurrencyMenu();
  editingExpense = null;
  renderQuickExpenses();
  submitButton.textContent = getSubmitButtonText();
  expenseDateInput.value = getTodayDate();
  refreshDatePicker(expenseDateInput);
  renderReport();
  if (newlyAddedExpense) showExpenseUndo(newlyAddedExpense);
});

const feedbackCardTemplate = document.querySelector("#feedback-card-template");
pageViews.forEach(function (page, index) {
  const feedbackCard = feedbackCardTemplate.content.firstElementChild.cloneNode(true);
  const pageKey = page.dataset.pageView.charAt(0).toUpperCase() + page.dataset.pageView.slice(1);
  const title = feedbackCard.querySelector(".feedback-title");
  title.id = "feedback-title-" + page.dataset.pageView;
  feedbackCard.setAttribute("aria-labelledby", title.id);
  feedbackCard.querySelector(".feedback-page-prompt").dataset.i18n = "feedbackPrompt" + pageKey;
  feedbackCard.querySelector(".feedback-page-index").textContent =
    String(index + 1).padStart(2, "0") + " / " + String(pageViews.length).padStart(2, "0");
  page.appendChild(feedbackCard);
});

debtDateInput.value = getTodayDate();
debtCurrencySelect.value = primaryCurrency;
recurringNextDateInput.value = getTodayDate();
recurringCurrencySelect.value = primaryCurrency;
applyTranslations();
expensesStorageWarning.hidden = !expensesStorageWasCorrupt;
renderDebts();
renderTrash();
renderReport();
renderBudget();
if (localStorage.getItem(INTRO_SEEN_KEY) !== "true") openIntroduction();
initializeCurrencyRates();
window.setInterval(function () {
  if (purgeExpiredTrash() && window.location.hash === "#page-trash") renderTrash();
}, 60 * 1000);


