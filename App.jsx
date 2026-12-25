// ... existing code ...
const TRANSLATIONS = {
  ar: {
    brand: 'مِنَصَّةُ الْقِسْمِ',
    brandSub: 'فضاء القسم الدراسي',
    teacherVer: 'فضاء الأستاذ',
    studentVer: 'فضاء التلميذ',
    heroTitle: 'أقسامك، دروسك، وامتحاناتك فبلاصة وحدة.',
    heroDesc: 'دخول مباشر وسريع لكل قسم على حدة.',
    featIsolated: 'كل قسم معزول ومخصص لتلاميذه',
    featSync: 'مزامنة مباشرة للدروس والامتحانات',
    featDevices: 'يعمل على الهاتف والحاسوب',
    cloudActive: 'متصل بالسحابة',
    cloudLocal: 'وضع محلي',
    cloudNotice: 'الوضع السحابي غير مفعّل؛ البيانات محفوظة على هذا الجهاز فقط.',
    orLogin: 'تسجيل الدخول',
    fullName: 'الاسم الكامل',
    namePlaceholderTeacher: 'مثال: ذ. يوسف العلوي',
    namePlaceholderStudent: 'مثال: أمين التازي',
    emailOpt: 'البريد الإلكتروني (اختياري)',
    emailTeacherReq: 'البريد الإلكتروني',
    enterTeacher: 'دخول فضاء الأستاذ',
    enterStudent: 'دخول القسم',
    navOverview: 'الرئيسية',
    navExams: 'الامتحانات',
    navExamsStudent: 'الامتحانات',
    navLessons: 'الدروس',
    navExercises: 'التمارين',
    navClasses: 'الأقسام',
    logout: 'خروج',
    overviewTitle: 'لوحة التحكم',
    examsTitle: 'مواعيد الامتحانات',
    lessonsTitle: 'الدروس والملخصات',
    exercisesTitle: 'التمارين والتطبيقات',
    classesTitle: 'إدارة الأقسام',
    allClasses: 'جميع الأقسام',
    searchPlaceholder: 'بحث بالعنوان، المادة، أو الملاحظات...',
    allSubjects: 'جميع المواد',
    addExam: 'إضافة امتحان',
    addLesson: 'إضافة درس',
    addExercise: 'إضافة تمرين',
    addClass: 'إضافة قسم',
    wrongClassCode: 'كود القسم غير صحيح.',
    tabLogin: 'دخول',
    tabRegister: 'حساب أستاذ جديد',
    passwordLabel: 'الكود السري',
    passwordPlaceholder: '4 رموز على الأقل',
    passwordLoginPlaceholder: 'أدخل الكود السري',
    classCodeLabel: 'كود القسم',
    classCodePlaceholder: 'أدخل كود القسم',
    cycleLabel: 'السلك الدراسي',
    classSelectLabel: 'القسم / المجموعة',
    noClassesInCycle: 'لا توجد أقسام في هذا السلك',
    allCycles: 'الكل',
    registerSuccess: 'تم إنشاء الحساب بنجاح.',
    emailExists: 'هذا البريد الإلكتروني مسجل مسبقاً.',
    wrongCredentials: 'البريد الإلكتروني أو الكود السري غير صحيح.',
    welcomeTeacher: 'مرحباً',
    welcomeStudent: 'أهلاً بك',
    inClass: 'في قسم',
    allClassesManage: 'جميع الأقسام',
    studentClassPrefix: 'القسم:',
    allClassesView: 'كل الأقسام',
    selectedClassView: 'قسم محدد',
    statClasses: 'الأقسام',
    statExams: 'الامتحانات',
    statLessons: 'الدروس',
    statExercises: 'التمارين',
    quickActions: 'إجراءات سريعة',
    quickExam: 'إضافة امتحان',
    quickLesson: 'إضافة درس',
    quickExercise: 'إضافة تمرين',
    quickClass: 'إضافة قسم',
    noExams: 'لا توجد امتحانات حالياً',
    noLessons: 'لا توجد دروس حالياً',
    noExercises: 'لا توجد تمارين حالياً',
    pastExam: 'منتهي',
    todayExam: 'اليوم',
    tomorrowExam: 'غداً',
    inDaysExam: 'بعد {days} أيام',
    timeUnspecified: 'غير محدد',
    roomPrefix: 'القاعة:',
    openAttachment: 'فتح المرفق',
    textSummary: 'ملخص نصي',
    dueDatePrefix: 'الأجل:',
    downloadExercise: 'تحميل الملف',
    notebookTask: 'إنجاز في الدفتر',
    unspecifiedRoom: 'بدون قاعة',
    viewClassContent: 'عرض المحتوى',
    editBtn: 'تعديل',
    deleteBtn: 'حذف',
    modalEditTitle: 'تعديل',
    modalCreateTitle: 'إضافة',
    typeClass: 'قسم دراسي',
    typeExam: 'امتحان',
    typeLesson: 'درس',
    typeExercise: 'تمرين',
    targetClass: 'القسم',
    cycleField: 'السلك',
    classNameField: 'اسم القسم أو الفوج',
    classLevelField: 'المستوى / الشعبة',
    roomField: 'القاعة',
    accessCodeField: 'كود القسم',
    subjectField: 'المادة',
    examTypeField: 'نوع الامتحان',
    dateField: 'التاريخ',
    timeField: 'التوقيت',
    notesField: 'ملاحظات',
    lessonTitleField: 'عنوان الدرس',
    lessonDescField: 'ملخص الدرس',
    linkField: 'رابط خارجي (اختياري)',
    exerciseTitleField: 'عنوان التمرين',
    dueDateField: 'آخر أجل',
    instructionsField: 'التعليمات',
    cancelBtn: 'إلغاء',
    savingBtn: 'جاري الحفظ...',
    saveChangesBtn: 'حفظ التعديلات',
    publishBtn: 'حفظ ونشر',
    confirmDeleteTitle: 'تأكيد الحذف',
    confirmDeleteMsg: 'هل تريد حذف «{title}»؟',
    confirmDeleteYes: 'حذف'
  },
  fr: {
    brand: 'Minassat AlQism',
    brandSub: 'Espace de classe',
    teacherVer: 'Espace Professeur',
    studentVer: 'Espace Élève',
    heroTitle: 'Vos classes, cours et examens au même endroit.',
    heroDesc: 'Accès direct et dédié à chaque classe.',
    featIsolated: 'Chaque classe est isolée pour ses élèves',
    featSync: 'Synchronisation instantanée des cours et examens',
    featDevices: 'Compatible mobile et ordinateur',
    cloudActive: 'Cloud actif',
    cloudLocal: 'Mode local',
    cloudNotice: 'Le cloud n’est pas actif ; les données restent sur cet appareil.',
    orLogin: 'Connexion',
    fullName: 'Nom complet',
    namePlaceholderTeacher: 'Ex. : Pr. Youssef Alaoui',
    namePlaceholderStudent: 'Ex. : Amine Tazi',
    emailOpt: 'E-mail (optionnel)',
    emailTeacherReq: 'Adresse e-mail',
    enterTeacher: 'Accéder à l’espace prof',
    enterStudent: 'Accéder à la classe',
    navOverview: 'Accueil',
    navExams: 'Examens',
    navExamsStudent: 'Examens',
    navLessons: 'Cours',
    navExercises: 'Exercices',
    navClasses: 'Classes',
    logout: 'Déconnexion',
    overviewTitle: 'Tableau de bord',
    examsTitle: 'Calendrier des examens',
    lessonsTitle: 'Cours et résumés',
    exercisesTitle: 'Exercices et devoirs',
    classesTitle: 'Gestion des classes',
    allClasses: 'Toutes les classes',
    searchPlaceholder: 'Rechercher par titre, matière ou note...',
    allSubjects: 'Toutes les matières',
    addExam: 'Ajouter un examen',
    addLesson: 'Ajouter un cours',
    addExercise: 'Ajouter un exercice',
    addClass: 'Ajouter une classe',
    wrongClassCode: 'Code de classe incorrect.',
    tabLogin: 'Connexion',
    tabRegister: 'Nouveau compte prof',
    passwordLabel: 'Code secret',
    passwordPlaceholder: '4 caractères minimum',
    passwordLoginPlaceholder: 'Entrez votre code secret',
    classCodeLabel: 'Code de la classe',
    classCodePlaceholder: 'Entrez le code de la classe',
    cycleLabel: 'Cycle / Niveau',
    classSelectLabel: 'Classe / Groupe',
    noClassesInCycle: 'Aucune classe dans ce cycle',
    allCycles: 'Tous',
    registerSuccess: 'Compte créé avec succès.',
    emailExists: 'Cet e-mail est déjà utilisé.',
    wrongCredentials: 'E-mail ou code secret incorrect.',
    welcomeTeacher: 'Bienvenue',
    welcomeStudent: 'Bonjour',
    inClass: 'dans',
    allClassesManage: 'Toutes les classes',
    studentClassPrefix: 'Classe :',
    allClassesView: 'Toutes les classes',
    selectedClassView: 'Classe sélectionnée',
    statClasses: 'Classes',
    statExams: 'Examens',
    statLessons: 'Cours',
    statExercises: 'Exercices',
    quickActions: 'Actions rapides',
    quickExam: 'Ajouter examen',
    quickLesson: 'Ajouter cours',
    quickExercise: 'Ajouter exercice',
    quickClass: 'Ajouter classe',
    noExams: 'Aucun examen programmé',
    noLessons: 'Aucun cours publié',
    noExercises: 'Aucun exercice disponible',
    pastExam: 'Passé',
    todayExam: 'Aujourd’hui',
    tomorrowExam: 'Demain',
    inDaysExam: 'Dans {days} j',
    timeUnspecified: 'Non précisée',
    roomPrefix: 'Salle :',
    openAttachment: 'Ouvrir le lien',
    textSummary: 'Résumé texte',
    dueDatePrefix: 'Échéance :',
    downloadExercise: 'Télécharger',
    notebookTask: 'À faire sur cahier',
    unspecifiedRoom: 'Sans salle',
    viewClassContent: 'Voir le contenu',
    editBtn: 'Modifier',
    deleteBtn: 'Supprimer',
    modalEditTitle: 'Modifier',
    modalCreateTitle: 'Ajouter',
    typeClass: 'Classe',
    typeExam: 'Examen',
    typeLesson: 'Cours',
    typeExercise: 'Exercice',
    targetClass: 'Classe',
    cycleField: 'Cycle',
    classNameField: 'Nom de la classe / groupe',
    classLevelField: 'Niveau / Filière',
    roomField: 'Salle',
    accessCodeField: 'Code d’accès',
    subjectField: 'Matière',
    examTypeField: 'Type d’examen',
    dateField: 'Date',
    timeField: 'Heure',
    notesField: 'Notes',
    lessonTitleField: 'Titre du cours',
    lessonDescField: 'Résumé du cours',
    linkField: 'Lien externe (optionnel)',
    exerciseTitleField: 'Titre de l’exercice',
    dueDateField: 'Date limite',
    instructionsField: 'Consignes',
    cancelBtn: 'Annuler',
    savingBtn: 'Enregistrement...',
    saveChangesBtn: 'Enregistrer',
    publishBtn: 'Publier',
    confirmDeleteTitle: 'Confirmer la suppression',
    confirmDeleteMsg: 'Supprimer « {title} » ?',
    confirmDeleteYes: 'Supprimer'
  },
  en: {
    brand: 'Minassat AlQism',
    brandSub: 'Classroom Portal',
    teacherVer: 'Teacher Space',
    studentVer: 'Student Space',
    heroTitle: 'Your classes, lessons, and exams in one place.',
    heroDesc: 'Fast, direct access for every class.',
    featIsolated: 'Each class is isolated for its students',
    featSync: 'Instant updates for lessons and exams',
    featDevices: 'Works on phone and computer',
    cloudActive: 'Cloud synced',
    cloudLocal: 'Local mode',
    cloudNotice: 'Cloud sync is off; data stays on this device only.',
    orLogin: 'Sign in',
    fullName: 'Full name',
    namePlaceholderTeacher: 'e.g. Prof. Youssef Alaoui',
    namePlaceholderStudent: 'e.g. Amine Tazi',
    emailOpt: 'Email (optional)',
    emailTeacherReq: 'Email address',
    enterTeacher: 'Enter Teacher Space',
    enterStudent: 'Enter Class',
    navOverview: 'Overview',
    navExams: 'Exams',
    navExamsStudent: 'Exams',
    navLessons: 'Lessons',
    navExercises: 'Exercises',
    navClasses: 'Classes',
    logout: 'Sign out',
    overviewTitle: 'Dashboard',
    examsTitle: 'Exam Schedule',
    lessonsTitle: 'Lessons & Notes',
    exercisesTitle: 'Exercises & Tasks',
    classesTitle: 'Manage Classes',
    allClasses: 'All classes',
    searchPlaceholder: 'Search by title, subject, or notes...',
    allSubjects: 'All subjects',
    addExam: 'Add Exam',
    addLesson: 'Add Lesson',
    addExercise: 'Add Exercise',
    addClass: 'Add Class',
    wrongClassCode: 'Invalid class code.',
    tabLogin: 'Sign in',
    tabRegister: 'New Teacher Account',
    passwordLabel: 'Secret code',
    passwordPlaceholder: 'At least 4 characters',
    passwordLoginPlaceholder: 'Enter secret code',
    classCodeLabel: 'Class code',
    classCodePlaceholder: 'Enter class code',
    cycleLabel: 'Education level',
    classSelectLabel: 'Class / Group',
    noClassesInCycle: 'No classes in this level',
    allCycles: 'All',
    registerSuccess: 'Account created successfully.',
    emailExists: 'This email is already registered.',
    wrongCredentials: 'Invalid email or secret code.',
    welcomeTeacher: 'Welcome',
    welcomeStudent: 'Hello',
    inClass: 'in',
    allClassesManage: 'All classes',
    studentClassPrefix: 'Class:',
    allClassesView: 'All classes',
    selectedClassView: 'Selected class',
    statClasses: 'Classes',
    statExams: 'Exams',
    statLessons: 'Lessons',
    statExercises: 'Exercises',
    quickActions: 'Quick actions',
    quickExam: 'Add exam',
    quickLesson: 'Add lesson',
    quickExercise: 'Add exercise',
    quickClass: 'Add class',
    noExams: 'No exams scheduled',
    noLessons: 'No lessons published',
    noExercises: 'No exercises available',
    pastExam: 'Past',
    todayExam: 'Today',
    tomorrowExam: 'Tomorrow',
    inDaysExam: 'In {days} days',
    timeUnspecified: 'Not set',
    roomPrefix: 'Room:',
    openAttachment: 'Open link',
    textSummary: 'Text note',
    dueDatePrefix: 'Due:',
    downloadExercise: 'Open file',
    notebookTask: 'Notebook task',
    unspecifiedRoom: 'No room',
    viewClassContent: 'View content',
    editBtn: 'Edit',
    deleteBtn: 'Delete',
    modalEditTitle: 'Edit',
    modalCreateTitle: 'Add',
    typeClass: 'Class',
    typeExam: 'Exam',
    typeLesson: 'Lesson',
    typeExercise: 'Exercise',
    targetClass: 'Class',
    cycleField: 'Level',
    classNameField: 'Class / Group name',
    classLevelField: 'Track / Level',
    roomField: 'Room',
    accessCodeField: 'Access code',
    subjectField: 'Subject',
    examTypeField: 'Exam type',
    dateField: 'Date',
    timeField: 'Time',
    notesField: 'Notes',
    lessonTitleField: 'Lesson title',
    lessonDescField: 'Lesson summary',
    linkField: 'External link (optional)',
    exerciseTitleField: 'Exercise title',
    dueDateField: 'Due date',
    instructionsField: 'Instructions',
    cancelBtn: 'Cancel',
    savingBtn: 'Saving...',
    saveChangesBtn: 'Save changes',
    publishBtn: 'Save & Publish',
    confirmDeleteTitle: 'Confirm deletion',
    confirmDeleteMsg: 'Delete "{title}"?',
    confirmDeleteYes: 'Delete'
  }
};
// ... existing code ...
const EDUCATION_CYCLES = [
  'الكل',
  'التعليم الابتدائي',
  'التعليم الإعدادي',
  'التعليم الثانوي التأهيلي',
  'التكوين المهني (OFPPT)'
];

const CYCLE_LABELS = {
  الكل: { ar: 'الكل', fr: 'Tous', en: 'All' },
  'التعليم الابتدائي': { ar: 'التعليم الابتدائي', fr: 'Primaire', en: 'Primary' },
  'التعليم الإعدادي': { ar: 'التعليم الإعدادي', fr: 'Collège', en: 'Middle School' },
  'التعليم الثانوي التأهيلي': {
    ar: 'التعليم الثانوي التأهيلي',
    fr: 'Lycée qualifiant',
    en: 'High School'
  },
  'التكوين المهني (OFPPT)': {
    ar: 'التكوين المهني (OFPPT)',
    fr: 'Formation Pro (OFPPT)',
    en: 'Vocational (OFPPT)'
  }
};

const SUBJECT_LABELS = {
  الرياضيات: { ar: 'الرياضيات', fr: 'Mathématiques', en: 'Mathematics' },
  'الفيزياء والكيمياء': {
    ar: 'الفيزياء والكيمياء',
    fr: 'Physique-Chimie',
    en: 'Physics & Chemistry'
  },
  'علوم الحياة والأرض': {
    ar: 'علوم الحياة والأرض',
    fr: 'SVT',
    en: 'Life & Earth Sciences'
  },
  المعلوميات: { ar: 'المعلوميات', fr: 'Informatique', en: 'Computer Science' },
  'اللغة العربية': { ar: 'اللغة العربية', fr: 'Langue arabe', en: 'Arabic' },
  'اللغة الفرنسية': { ar: 'اللغة الفرنسية', fr: 'Langue française', en: 'French' },
  'اللغة الإنجليزية': { ar: 'اللغة الإنجليزية', fr: 'Langue anglaise', en: 'English' },
  الاجتماعيات: { ar: 'الاجتماعيات', fr: 'Histoire-Géographie', en: 'History & Geography' },
  'التربية الإسلامية': {
    ar: 'التربية الإسلامية',
    fr: 'Éducation islamique',
    en: 'Islamic Studies'
  },
  الفلسفة: { ar: 'الفلسفة', fr: 'Philosophie', en: 'Philosophy' },
  'النشاط العلمي': { ar: 'النشاط العلمي', fr: 'Éveil scientifique', en: 'Science' },
  'Algorithme & Programmation': {
    ar: 'الخوارزميات والبرمجة',
    fr: 'Algorithme & Programmation',
    en: 'Algorithms & Programming'
  },
  'Développement Web (HTML/CSS/JS)': {
    ar: 'تطوير الويب',
    fr: 'Développement Web',
    en: 'Web Development'
  },
  'Bases de données (SQL)': {
    ar: 'قواعد البيانات',
    fr: 'Bases de données (SQL)',
    en: 'Databases (SQL)'
  },
  'Comptabilité Générale': {
    ar: 'المحاسبة العامة',
    fr: 'Comptabilité Générale',
    en: 'General Accounting'
  },
  'Management & Économie': {
    ar: 'التدبير والاقتصاد',
    fr: 'Management & Économie',
    en: 'Management & Economics'
  },
  'Bureautique & Soft Skills': {
    ar: 'المكتبيات والمهارات الذاتية',
    fr: 'Bureautique & Soft Skills',
    en: 'Office & Soft Skills'
  },
  'Électricité Industrielle': {
    ar: 'الكهرباء الصناعية',
    fr: 'Électricité Industrielle',
    en: 'Industrial Electricity'
  },
  'Maintenance & Réseaux': {
    ar: 'الصيانة والشبكات',
    fr: 'Maintenance & Réseaux',
    en: 'Maintenance & Networks'
  }
};

const EXAM_TYPE_LABELS = {
  'فرض محروس رقم 1': {
    ar: 'فرض محروس رقم 1',
    fr: 'Contrôle continu 1',
    en: 'Test 1'
  },
  'فرض محروس رقم 2': {
    ar: 'فرض محروس رقم 2',
    fr: 'Contrôle continu 2',
    en: 'Test 2'
  },
  'فرض محروس رقم 3': {
    ar: 'فرض محروس رقم 3',
    fr: 'Contrôle continu 3',
    en: 'Test 3'
  },
  'امتحان محلي / جهوي': {
    ar: 'امتحان محلي / جهوي',
    fr: 'Examen local / régional',
    en: 'Local / Regional Exam'
  },
  'مراقبة مستمرة (CC - OFPPT)': {
    ar: 'مراقبة مستمرة (CC)',
    fr: 'Contrôle Continu (CC)',
    en: 'Continuous Assessment (CC)'
  },
  'امتحان نهاية الوحدة (EFM - OFPPT)': {
    ar: 'امتحان نهاية الوحدة (EFM)',
    fr: 'Examen Fin de Module (EFM)',
    en: 'End of Module Exam (EFM)'
  },
  'امتحان تجريبي': {
    ar: 'امتحان تجريبي',
    fr: 'Examen blanc',
    en: 'Mock Exam'
  },
  'اختبار تطبيقي / شفوي': {
    ar: 'اختبار تطبيقي / شفوي',
    fr: 'Test pratique / oral',
    en: 'Practical / Oral Test'
  }
};
// ... existing code ...
function formatArabicDate(dateStr, localeLang = 'ar') {
  if (!dateStr) return localeLang === 'fr' ? 'Non précisée' : localeLang === 'en' ? 'Not set' : 'غير محدد';
  try {
    const localeMap = {
      ar: 'ar-MA',
      fr: 'fr-FR',
      en: 'en-US'
    };
    return new Date(dateStr + 'T00:00:00').toLocaleDateString(localeMap[localeLang] || 'ar-MA', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  } catch {
    return dateStr;
  }
}
// ... existing code ...
export default function App() {
  const [lang, setLang] = useState('ar');
  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'ar';
  const cycleLang = () =>
    setLang((prev) => (prev === 'ar' ? 'fr' : prev === 'fr' ? 'en' : 'ar'));

  const getCycleText = (cy) => CYCLE_LABELS[cy]?.[lang] || cy;
  const getSubjectText = (sb) => SUBJECT_LABELS[sb]?.[lang] || sb;
  const getExamTypeText = (tp) => EXAM_TYPE_LABELS[tp]?.[lang] || tp;
// ... existing code ...
      setProfile(userProfile);
      setActiveTab('overview');
      setTeacherClassId('ALL');
      showToast(`${t.welcomeTeacher}, ${userProfile.name}`);
      return;
    }
// ... existing code ...
    setProfile(userProfile);
    setActiveTab('exams');
    showToast(`${t.welcomeStudent} ${userProfile.name} ${t.inClass} ${chosenClass.name}`);
  };
// ... existing code ...
        setNextList(editingItem, payload, colName);
        showToast(editingItem ? t.saveChangesBtn : t.publishBtn);
      } else if (editingItem) {
        const updatedRecord = {
          ...editingItem,
          ...payload,
          updatedAt: new Date().toISOString()
        };
        await saveSharedItem(colName, updatedRecord, true);
        showToast(t.saveChangesBtn);
      } else {
        const newRecord = {
          ...payload,
          createdAt: new Date().toISOString()
        };
        await saveSharedItem(colName, newRecord, false);
        showToast(t.publishBtn);
      }
// ... existing code ...
  if (!authReady) {
    return (
      <div
        dir={isRtl ? 'rtl' : 'ltr'}
        className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4"
        style={{ fontFamily: 'Tajawal, sans-serif' }}
      >
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-slate-600 font-medium text-lg">{t.brand}...</p>
      </div>
    );
  }

  if (!profile) {
    return (
      <div
        dir={isRtl ? 'rtl' : 'ltr'}
        className="min-h-screen bg-slate-100/80 flex flex-col justify-center items-center p-4 sm:p-6 relative"
        style={{ fontFamily: 'Tajawal, sans-serif' }}
      >
        <button
          type="button"
          onClick={cycleLang}
          className={`fixed top-4 ${
            isRtl ? 'left-4' : 'right-4'
          } z-50 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm border border-slate-200 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all`}
        >
          <Globe className="w-4 h-4 text-indigo-600" />
          <span>{lang === 'ar' ? 'FR / EN' : lang === 'fr' ? 'EN / عربي' : 'عربي / FR'}</span>
        </button>

        <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 bg-white rounded-3xl shadow-lg shadow-slate-200/60 overflow-hidden border border-slate-200/70">
          <div className="lg:col-span-5 bg-slate-900 text-white p-8 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2.5 bg-white/10 px-3.5 py-2 rounded-2xl mb-7">
                <School className="w-5 h-5 text-emerald-400" />
                <span className="font-extrabold text-base">{t.brand}</span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold leading-snug mb-3">
                {t.heroTitle}
              </h1>
              <p className="text-slate-300 text-sm leading-relaxed mb-7">
                {t.heroDesc}
              </p>

              <div className="space-y-3 text-sm text-slate-200">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{t.featIsolated}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span>{t.featSync}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Layers className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{t.featDevices}</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
              <span>{t.brandSub}</span>
              <span className="inline-flex items-center gap-1 text-emerald-400 font-semibold">
                <Cloud className="w-3.5 h-3.5" />
                {hasFirebaseConfig ? t.cloudActive : t.cloudLocal}
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-center">
            {!hasFirebaseConfig && (
              <div className="mb-4 px-3.5 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-medium">
                {t.cloudNotice}
              </div>
            )}

            <h2 className="text-xl font-extrabold text-slate-900 mb-4">{t.orLogin}</h2>

            <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-2xl mb-4">
              <button
                type="button"
                onClick={() => {
                  setSelectedRole('student');
                  setAuthMode('login');
                  setFormAccessCode('');
                  setFormError('');
                }}
                className={`py-2.5 rounded-xl font-bold text-sm transition-all ${
                  selectedRole === 'student'
                    ? 'bg-white text-emerald-700 shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {t.studentVer}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedRole('teacher');
                  setFormAccessCode('');
                  setFormError('');
                }}
                className={`py-2.5 rounded-xl font-bold text-sm transition-all ${
                  selectedRole === 'teacher'
                    ? 'bg-white text-indigo-700 shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {t.teacherVer}
              </button>
            </div>

            {selectedRole === 'teacher' && (
              <div className="grid grid-cols-2 gap-2 mb-4">
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('login');
                    setFormError('');
                  }}
                  className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                    authMode === 'login'
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {t.tabLogin}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('register');
                    setFormError('');
                  }}
                  className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                    authMode === 'register'
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {t.tabRegister}
                </button>
              </div>
            )}

            <form onSubmit={handleAuthSubmit} className="space-y-3.5">
              {formError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              {(selectedRole === 'student' || authMode === 'register') && (
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">
                    {t.fullName}
                  </label>
                  <input
                    type="text"
                    placeholder={
                      selectedRole === 'teacher'
                        ? t.namePlaceholderTeacher
                        : t.namePlaceholderStudent
                    }
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 bg-slate-50/60"
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">
                  {selectedRole === 'teacher' ? t.emailTeacherReq : t.emailOpt}
                </label>
                <input
                  type="email"
                  required={selectedRole === 'teacher'}
                  placeholder="name@taalim.ma"
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 bg-slate-50/60"
                />
              </div>

              {selectedRole === 'student' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">
                      {t.cycleLabel}
                    </label>
                    <select
                      value={formCycle}
                      onChange={(e) => {
                        const nextCycle = e.target.value;
                        setFormCycle(nextCycle);
                        const filtered =
                          nextCycle === 'الكل'
                            ? classes
                            : classes.filter((c) => c.cycle === nextCycle);
                        if (filtered.length > 0) setFormClassId(filtered[0].id);
                      }}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 bg-slate-50/60 text-sm font-medium"
                    >
                      {EDUCATION_CYCLES.map((cy) => (
                        <option key={cy} value={cy}>
                          {getCycleText(cy)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">
                      {t.classSelectLabel}
                    </label>
                    <select
                      value={formClassId}
                      onChange={(e) => setFormClassId(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 bg-slate-50/60 text-sm font-medium"
                    >
                      {classes.filter((c) => formCycle === 'الكل' || c.cycle === formCycle)
                        .length === 0 ? (
                        <option value="">{t.noClassesInCycle}</option>
                      ) : (
                        classes
                          .filter((c) => formCycle === 'الكل' || c.cycle === formCycle)
                          .map((cls) => (
                            <option key={cls.id} value={cls.id}>
                              {cls.name} — {cls.level}
                            </option>
                          ))
                      )}
                    </select>
                  </div>
                </div>
              )}

              <div>
                <label className="flex items-center gap-1.5 text-sm font-bold text-slate-700 mb-1">
                  <Lock className="w-4 h-4 text-slate-500" />
                  <span>
                    {selectedRole === 'teacher' ? t.passwordLabel : t.classCodeLabel}
                  </span>
                </label>
                <input
                  type="password"
                  required
                  placeholder={
                    selectedRole === 'teacher'
                      ? authMode === 'register'
                        ? t.passwordPlaceholder
                        : t.passwordLoginPlaceholder
                      : t.classCodePlaceholder
                  }
                  value={formAccessCode}
                  onChange={(e) => setFormAccessCode(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 bg-slate-50/60 font-mono tracking-widest"
                />
              </div>

              <button
                type="submit"
                className={`w-full py-3 rounded-2xl text-white font-bold text-base shadow-md transition-all active:scale-[0.99] ${
                  selectedRole === 'teacher'
                    ? 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200/70'
                    : 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-200/70'
                }`}
              >
                {selectedRole === 'teacher'
                  ? authMode === 'register'
                    ? t.tabRegister
                    : t.enterTeacher
                  : t.enterStudent}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }
// ... existing code ...
  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="min-h-screen bg-slate-50 text-slate-800 pb-20 lg:pb-0 flex flex-col lg:flex-row"
      style={{ fontFamily: 'Tajawal, sans-serif' }}
    >
// ... existing code ...
        <div className="border-t border-slate-100 pt-4">
          <div className="bg-slate-50 p-3.5 rounded-2xl mb-3">
            <p className="font-bold text-sm text-slate-900 truncate">{profile.name}</p>
            <p className="text-xs text-slate-500 mt-0.5 truncate">
              {isTeacher ? t.allClassesManage : `${t.studentClassPrefix} ${profile.className}`}
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-rose-600 hover:bg-rose-50 font-bold text-sm transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>{t.logout}</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0">
        <header className="bg-white/90 backdrop-blur-md border-b border-slate-200/80 sticky top-0 z-30 px-4 sm:px-8 py-4">
          <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className={`lg:hidden w-10 h-10 rounded-xl flex items-center justify-center text-white ${
                  isTeacher ? 'bg-indigo-600' : 'bg-emerald-600'
                }`}
              >
                <School className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-extrabold text-lg sm:text-xl text-slate-900">
                  {activeTab === 'overview' && t.overviewTitle}
                  {activeTab === 'exams' && t.examsTitle}
                  {activeTab === 'lessons' && t.lessonsTitle}
                  {activeTab === 'exercises' && t.exercisesTitle}
                  {activeTab === 'classes' && t.classesTitle}
                </h2>
                <div className="flex items-center gap-2 mt-0.5">
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${
                      isTeacher
                        ? 'bg-indigo-100 text-indigo-700'
                        : 'bg-emerald-100 text-emerald-700'
                    }`}
                  >
                    <Layers className="w-3 h-3" />
                    {isTeacher
                      ? teacherClassId === 'ALL'
                        ? t.allClassesView
                        : classes.find((c) => c.id === teacherClassId)?.name || t.selectedClassView
                      : profile.className}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={cycleLang}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
                title="Language / Langue / اللغة"
              >
                <Globe className="w-4 h-4 text-indigo-600" />
                <span>{lang.toUpperCase()}</span>
              </button>
// ... existing code ...
                  <select
                    value={subjectFilter}
                    onChange={(e) => setSubjectFilter(e.target.value)}
                    className={`w-full sm:w-48 ${
                      isRtl ? 'pr-9 pl-3' : 'pl-9 pr-3'
                    } py-2.5 rounded-xl border border-slate-200 bg-slate-50/70 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/30`}
                  >
                    <option value="ALL">{t.allSubjects}</option>
                    {SUBJECTS.map((s) => (
                      <option key={s} value={s}>
                        {getSubjectText(s)}
                      </option>
                    ))}
                  </select>
// ... existing code ...
          {activeTab === 'overview' && isTeacher && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-slate-200/70 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-3">
                    <Layers className="w-5 h-5" />
                  </div>
                  <p className="text-sm text-slate-500 font-medium">{t.statClasses}</p>
                  <p className="text-3xl font-extrabold text-slate-900 mt-1">
                    {classes.length}
                  </p>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200/70 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center mb-3">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <p className="text-sm text-slate-500 font-medium">{t.statExams}</p>
                  <p className="text-3xl font-extrabold text-slate-900 mt-1">
                    {visibleExams.length}
                  </p>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200/70 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <p className="text-sm text-slate-500 font-medium">{t.statLessons}</p>
                  <p className="text-3xl font-extrabold text-slate-900 mt-1">
                    {visibleLessons.length}
                  </p>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200/70 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-3">
                    <FileText className="w-5 h-5" />
                  </div>
                  <p className="text-sm text-slate-500 font-medium">{t.statExercises}</p>
                  <p className="text-3xl font-extrabold text-slate-900 mt-1">
                    {visibleExercises.length}
                  </p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200/70 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-4">{t.quickActions}</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <button
                    onClick={() => openCreateModal('exam')}
                    className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-rose-50/70 hover:bg-rose-100/70 text-rose-700 font-bold text-sm transition-colors"
                  >
                    <Calendar className="w-6 h-6" />
                    <span>{t.quickExam}</span>
                  </button>
                  <button
                    onClick={() => openCreateModal('lesson')}
                    className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-emerald-50/70 hover:bg-emerald-100/70 text-emerald-700 font-bold text-sm transition-colors"
                  >
                    <BookOpen className="w-6 h-6" />
                    <span>{t.quickLesson}</span>
                  </button>
                  <button
                    onClick={() => openCreateModal('exercise')}
                    className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-amber-50/70 hover:bg-amber-100/70 text-amber-700 font-bold text-sm transition-colors"
                  >
                    <FileText className="w-6 h-6" />
                    <span>{t.quickExercise}</span>
                  </button>
                  <button
                    onClick={() => openCreateModal('class')}
                    className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-indigo-50/70 hover:bg-indigo-100/70 text-indigo-700 font-bold text-sm transition-colors"
                  >
                    <Plus className="w-6 h-6" />
                    <span>{t.quickClass}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'exams' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {visibleExams.length === 0 ? (
                <div className="col-span-full bg-white p-12 rounded-3xl border border-slate-200/70 text-center">
                  <Calendar className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <h3 className="font-bold text-slate-700 text-lg">{t.noExams}</h3>
                </div>
              ) : (
                visibleExams.map((exam) => {
                  const days = getDaysRemaining(exam.date);
                  const isPast = days !== null && days < 0;
                  const isUrgent = days !== null && days >= 0 && days <= 3;

                  return (
                    <div
                      key={exam.id}
                      className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2 mb-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700">
                              {getSubjectText(exam.subject)}
                            </span>
                            {isTeacher && (
                              <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-600">
                                {exam.className}
                              </span>
                            )}
                          </div>

                          {days !== null && (
                            <span
                              className={`shrink-0 px-2.5 py-1 rounded-full text-xs font-bold ${
                                isPast
                                  ? 'bg-slate-100 text-slate-500'
                                  : isUrgent
                                  ? 'bg-rose-100 text-rose-700'
                                  : 'bg-emerald-50 text-emerald-700'
                              }`}
                            >
                              {isPast
                                ? t.pastExam
                                : days === 0
                                ? t.todayExam
                                : days === 1
                                ? t.tomorrowExam
                                : t.inDaysExam.replace('{days}', String(days))}
                            </span>
                          )}
                        </div>

                        <h3 className="font-extrabold text-lg text-slate-900 mb-2">
                          {getExamTypeText(exam.type)}
                        </h3>

                        <div className="grid grid-cols-2 gap-2 text-sm text-slate-600 mb-3">
                          <div className="flex items-center gap-1.5">
                            <Calendar className="w-4 h-4 text-slate-400" />
                            <span>{formatArabicDate(exam.date, lang)}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Clock className="w-4 h-4 text-slate-400" />
                            <span>{exam.time || t.timeUnspecified}</span>
                          </div>
                        </div>

                        {exam.room && (
                          <p className="text-xs font-bold text-slate-500 mb-2">
                            {t.roomPrefix} {exam.room}
                          </p>
                        )}
                        {exam.notes && (
                          <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded-xl leading-relaxed">
                            {exam.notes}
                          </p>
                        )}
                      </div>

                      {isTeacher && (
                        <div className="flex items-center justify-end gap-2 mt-4 pt-3 border-t border-slate-100">
                          <button
                            onClick={() => openEditModal('exam', exam)}
                            className="p-2 rounded-xl text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                            title={t.editBtn}
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() =>
                              setConfirmDelete({
                                col: 'exams',
                                id: exam.id,
                                title: `${getExamTypeText(exam.type)} - ${getSubjectText(exam.subject)}`
                              })
                            }
                            className="p-2 rounded-xl text-slate-500 hover:bg-rose-50 hover:text-rose-600 transition-colors"
                            title={t.deleteBtn}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          )}

          {activeTab === 'lessons' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {visibleLessons.length === 0 ? (
                <div className="col-span-full bg-white p-12 rounded-3xl border border-slate-200/70 text-center">
                  <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <h3 className="font-bold text-slate-700 text-lg">{t.noLessons}</h3>
                </div>
              ) : (
                visibleLessons.map((lesson) => (
                  <div
                    key={lesson.id}
                    className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700">
                          {getSubjectText(lesson.subject)}
                        </span>
                        {isTeacher && (
                          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-600">
                            {lesson.className}
                          </span>
                        )}
                      </div>
                      <h3 className="font-extrabold text-lg text-slate-900 mb-2">
                        {lesson.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                        {lesson.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100">
                      {lesson.link ? (
                        <a
                          href={lesson.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-bold text-indigo-600 hover:text-indigo-800"
                        >
                          <ExternalLink className="w-4 h-4" />
                          <span>{t.openAttachment}</span>
                        </a>
                      ) : (
                        <span className="text-xs text-slate-400">{t.textSummary}</span>
                      )}

                      {isTeacher && (
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => openEditModal('lesson', lesson)}
                            className="p-2 rounded-xl text-slate-500 hover:bg-indigo-50 hover:text-indigo-600"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() =>
                              setConfirmDelete({
                                col: 'lessons',
                                id: lesson.id,
                                title: lesson.title
                              })
                            }
                            className="p-2 rounded-xl text-slate-500 hover:bg-rose-50 hover:text-rose-600"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'exercises' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {visibleExercises.length === 0 ? (
                <div className="col-span-full bg-white p-12 rounded-3xl border border-slate-200/70 text-center">
                  <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <h3 className="font-bold text-slate-700 text-lg">{t.noExercises}</h3>
                </div>
              ) : (
                visibleExercises.map((ex) => {
                  const days = getDaysRemaining(ex.dueDate);
                  return (
                    <div
                      key={ex.id}
                      className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2 mb-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700">
                              {getSubjectText(ex.subject)}
                            </span>
                            {isTeacher && (
                              <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-600">
                                {ex.className}
                              </span>
                            )}
                          </div>
                          {ex.dueDate && (
                            <span
                              className={`shrink-0 px-2.5 py-1 rounded-full text-xs font-bold ${
                                days !== null && days < 0
                                  ? 'bg-slate-100 text-slate-500'
                                  : days !== null && days <= 2
                                  ? 'bg-rose-100 text-rose-700'
                                  : 'bg-indigo-50 text-indigo-700'
                              }`}
                            >
                              {t.dueDatePrefix} {formatArabicDate(ex.dueDate, lang)}
                            </span>
                          )}
                        </div>

                        <h3 className="font-extrabold text-lg text-slate-900 mb-2">
                          {ex.title}
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                          {ex.instructions}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100">
                        {ex.link ? (
                          <a
                            href={ex.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-bold text-indigo-600 hover:text-indigo-800"
                          >
                            <ExternalLink className="w-4 h-4" />
                            <span>{t.downloadExercise}</span>
                          </a>
                        ) : (
                          <span className="text-xs text-slate-400">{t.notebookTask}</span>
                        )}

                        {isTeacher && (
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => openEditModal('exercise', ex)}
                              className="p-2 rounded-xl text-slate-500 hover:bg-indigo-50 hover:text-indigo-600"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() =>
                                setConfirmDelete({
                                  col: 'exercises',
                                  id: ex.id,
                                  title: ex.title
                                })
                              }
                              className="p-2 rounded-xl text-slate-500 hover:bg-rose-50 hover:text-rose-600"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {activeTab === 'classes' && isTeacher && (
            <div className="space-y-4">
              <div className="flex justify-end">
                <button
                  onClick={() => openCreateModal('class')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                  <span>{t.addClass}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {classes.map((cls) => (
                  <div
                    key={cls.id}
                    className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600">
                          <Users className="w-5 h-5" />
                        </span>
                        <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
                          {cls.room || t.unspecifiedRoom}
                        </span>
                      </div>
                      <h3 className="font-extrabold text-lg text-slate-900">{cls.name}</h3>
                      <p className="text-sm text-slate-500 mt-1">{cls.level}</p>
                      <div className="flex flex-wrap items-center gap-2 mt-2">
                        {cls.cycle && (
                          <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-50 text-indigo-700">
                            {getCycleText(cls.cycle)}
                          </span>
                        )}
                        {cls.accessCode && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-800 border border-amber-200/70 font-mono">
                            <KeyRound className="w-3 h-3" />
                            <span>{cls.accessCode}</span>
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-5 pt-3 border-t border-slate-100">
                      <button
                        onClick={() => {
                          setTeacherClassId(cls.id);
                          setActiveTab('exams');
                        }}
                        className="text-sm font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
                      >
                        <span>{t.viewClassContent}</span>
                        <ChevronLeft className={`w-4 h-4 ${!isRtl ? 'rotate-180' : ''}`} />
                      </button>
                      <button
                        onClick={() =>
                          setConfirmDelete({
                            col: 'classes',
                            id: cls.id,
                            title: cls.name
                          })
                        }
                        className="p-2 rounded-xl text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                        title={t.deleteBtn}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
// ... existing code ...
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-extrabold text-lg text-slate-900">
                {editingItem ? t.modalEditTitle : t.modalCreateTitle}{' '}
                {modalType === 'class' && `— ${t.typeClass}`}
                {modalType === 'exam' && `— ${t.typeExam}`}
                {modalType === 'lesson' && `— ${t.typeLesson}`}
                {modalType === 'exercise' && `— ${t.typeExercise}`}
              </h3>
              <button
                onClick={() => setModalOpen(false)}
                className="p-2 rounded-xl hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={handleSaveItem}
              className="p-6 space-y-4 overflow-y-auto flex-1"
            >
              {modalType !== 'class' && (
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">
                    {t.targetClass}
                  </label>
                  <select
                    required
                    value={itemForm.classId || ''}
                    onChange={(e) =>
                      setItemForm({ ...itemForm, classId: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 font-medium"
                  >
                    {classes.map((cls) => (
                      <option key={cls.id} value={cls.id}>
                        {cls.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {modalType === 'class' && (
                <>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">
                      {t.cycleField}
                    </label>
                    <select
                      value={itemForm.cycle || 'التعليم الثانوي التأهيلي'}
                      onChange={(e) =>
                        setItemForm({ ...itemForm, cycle: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 font-medium"
                    >
                      {EDUCATION_CYCLES.filter((c) => c !== 'الكل').map((cy) => (
                        <option key={cy} value={cy}>
                          {getCycleText(cy)}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">
                      {t.classNameField}
                    </label>
                    <input
                      required
                      type="text"
                      value={itemForm.name || ''}
                      onChange={(e) =>
                        setItemForm({ ...itemForm, name: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">
                      {t.classLevelField}
                    </label>
                    <input
                      required
                      type="text"
                      value={itemForm.level || ''}
                      onChange={(e) =>
                        setItemForm({ ...itemForm, level: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">
                      {t.roomField}
                    </label>
                    <input
                      type="text"
                      value={itemForm.room || ''}
                      onChange={(e) =>
                        setItemForm({ ...itemForm, room: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">
                      {t.accessCodeField}
                    </label>
                    <input
                      required
                      type="text"
                      value={itemForm.accessCode || ''}
                      onChange={(e) =>
                        setItemForm({
                          ...itemForm,
                          accessCode: e.target.value.toUpperCase()
                        })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 font-mono uppercase tracking-widest"
                    />
                  </div>
                </>
              )}

              {modalType === 'exam' && (
                <>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">
                      {t.subjectField}
                    </label>
                    <select
                      value={itemForm.subject || SUBJECTS[0]}
                      onChange={(e) =>
                        setItemForm({ ...itemForm, subject: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 font-medium"
                    >
                      {SUBJECTS.map((s) => (
                        <option key={s} value={s}>
                          {getSubjectText(s)}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">
                      {t.examTypeField}
                    </label>
                    <select
                      value={itemForm.type || EXAM_TYPES[0]}
                      onChange={(e) =>
                        setItemForm({ ...itemForm, type: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 font-medium"
                    >
                      {EXAM_TYPES.map((tp) => (
                        <option key={tp} value={tp}>
                          {getExamTypeText(tp)}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1">
                        {t.dateField}
                      </label>
                      <input
                        required
                        type="date"
                        value={itemForm.date || ''}
                        onChange={(e) =>
                          setItemForm({ ...itemForm, date: e.target.value })
                        }
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1">
                        {t.timeField}
                      </label>
                      <input
                        type="time"
                        value={itemForm.time || ''}
                        onChange={(e) =>
                          setItemForm({ ...itemForm, time: e.target.value })
                        }
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">
                      {t.roomField}
                    </label>
                    <input
                      type="text"
                      value={itemForm.room || ''}
                      onChange={(e) =>
                        setItemForm({ ...itemForm, room: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">
                      {t.notesField}
                    </label>
                    <textarea
                      rows={3}
                      value={itemForm.notes || ''}
                      onChange={(e) =>
                        setItemForm({ ...itemForm, notes: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                    />
                  </div>
                </>
              )}

              {modalType === 'lesson' && (
                <>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">
                      {t.subjectField}
                    </label>
                    <select
                      value={itemForm.subject || SUBJECTS[0]}
                      onChange={(e) =>
                        setItemForm({ ...itemForm, subject: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 font-medium"
                    >
                      {SUBJECTS.map((s) => (
                        <option key={s} value={s}>
                          {getSubjectText(s)}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">
                      {t.lessonTitleField}
                    </label>
                    <input
                      required
                      type="text"
                      value={itemForm.title || ''}
                      onChange={(e) =>
                        setItemForm({ ...itemForm, title: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">
                      {t.lessonDescField}
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={itemForm.description || ''}
                      onChange={(e) =>
                        setItemForm({ ...itemForm, description: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">
                      {t.linkField}
                    </label>
                    <input
                      type="url"
                      placeholder="https://..."
                      value={itemForm.link || ''}
                      onChange={(e) =>
                        setItemForm({ ...itemForm, link: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                    />
                  </div>
                </>
              )}

              {modalType === 'exercise' && (
                <>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">
                      {t.subjectField}
                    </label>
                    <select
                      value={itemForm.subject || SUBJECTS[0]}
                      onChange={(e) =>
                        setItemForm({ ...itemForm, subject: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 font-medium"
                    >
                      {SUBJECTS.map((s) => (
                        <option key={s} value={s}>
                          {getSubjectText(s)}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">
                      {t.exerciseTitleField}
                    </label>
                    <input
                      required
                      type="text"
                      value={itemForm.title || ''}
                      onChange={(e) =>
                        setItemForm({ ...itemForm, title: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">
                      {t.dueDateField}
                    </label>
                    <input
                      type="date"
                      value={itemForm.dueDate || ''}
                      onChange={(e) =>
                        setItemForm({ ...itemForm, dueDate: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">
                      {t.instructionsField}
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={itemForm.instructions || ''}
                      onChange={(e) =>
                        setItemForm({ ...itemForm, instructions: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">
                      {t.linkField}
                    </label>
                    <input
                      type="url"
                      placeholder="https://..."
                      value={itemForm.link || ''}
                      onChange={(e) =>
                        setItemForm({ ...itemForm, link: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                    />
                  </div>
                </>
              )}

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl text-slate-600 font-bold text-sm hover:bg-slate-100"
                >
                  {t.cancelBtn}
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-sm disabled:opacity-50"
                >
                  {saving ? t.savingBtn : editingItem ? t.saveChangesBtn : t.publishBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {confirmDelete && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-3xl p-6 text-center shadow-2xl">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto mb-4">
              <Trash2 className="w-6 h-6" />
            </div>
            <h3 className="font-extrabold text-lg text-slate-900 mb-2">
              {t.confirmDeleteTitle}
            </h3>
            <p className="text-sm text-slate-500 mb-6">
              {t.confirmDeleteMsg.replace('{title}', confirmDelete.title)}
            </p>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setConfirmDelete(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold text-sm hover:bg-slate-200"
              >
                {t.cancelBtn}
              </button>
              <button
                onClick={executeDelete}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 text-white font-bold text-sm hover:bg-rose-700"
              >
                {t.confirmDeleteYes}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
