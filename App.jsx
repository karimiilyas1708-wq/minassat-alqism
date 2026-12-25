import React, { useState, useEffect, useMemo } from 'react';
import { initializeApp } from 'firebase/app';
import {
  getAuth,
  signInAnonymously,
  signInWithCustomToken,
  onAuthStateChanged
} from 'firebase/auth';
import {
  getFirestore,
  collection,
  doc,
  addDoc,
  deleteDoc,
  setDoc,
  onSnapshot,
  getDocs
} from 'firebase/firestore';
import {
  BookOpen,
  FileText,
  Calendar,
  Users,
  Plus,
  Trash2,
  Edit3,
  LogOut,
  Search,
  Clock,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  LayoutDashboard,
  Layers,
  X,
  Filter,
  ChevronLeft,
  School,
  Globe,
  Lock,
  KeyRound,
  Cloud
} from 'lucide-react';

// ============================================================================
// باش الكونت والبيانات يبقاو خدامين فـ أي جهاز (تليفون / بيسي / متصفح آخر):
// 1. صاوب مشروع فـ Firebase Console (console.firebase.google.com)
// 2. فعّل Firestore Database و Authentication > Anonymous
// 3. حط القيم ديالك هنا أو فـ Environment Variables ديال Vercel (VITE_FIREBASE_*)
// ============================================================================
const MANUAL_FIREBASE_CONFIG = {
  apiKey: import.meta.env?.VITE_FIREBASE_API_KEY || '',
  authDomain: import.meta.env?.VITE_FIREBASE_AUTH_DOMAIN || '',
  projectId: import.meta.env?.VITE_FIREBASE_PROJECT_ID || '',
  storageBucket: import.meta.env?.VITE_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: import.meta.env?.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: import.meta.env?.VITE_FIREBASE_APP_ID || ''
};

const TRANSLATIONS = {
  ar: {
    brand: 'مِنَصَّةُ الْقِسْمِ',
    teacherVer: 'نسخة الأستاذ',
    studentVer: 'نسخة التلميذ',
    heroTitle: 'تدبير ذكي للأقسام، الدروس، ومواعيد الامتحانات.',
    heroDesc:
      'منصة تعليمية مخصصة للأساتذة والتلاميذ بالمغرب. كل قسم معزول ببياناته الخاصة ليصل التلميذ لدروسه وتمارينه وامتحاناته مباشرة ودون تشويش.',
    orLogin: 'تسجيل الدخول إلى المنصة',
    fullName: 'الاسم الكامل',
    emailOpt: 'البريد الإلكتروني (اختياري)',
    enterTeacher: 'الدخول إلى لوحة الأستاذ',
    enterStudent: 'الدخول إلى بوابة قسمي',
    navOverview: 'الرئيسية',
    navExams: 'الامتحانات',
    navExamsStudent: 'مواعيد الامتحانات',
    navLessons: 'الدروس',
    navExercises: 'التمارين',
    navClasses: 'الأقسام',
    logout: 'تسجيل الخروج',
    overviewTitle: 'لوحة التحكم العامة',
    examsTitle: 'مواعيد الامتحانات',
    lessonsTitle: 'الدروس والملخصات',
    exercisesTitle: 'التمارين والتطبيقات',
    classesTitle: 'إدارة الأقسام الدراسية',
    allClasses: 'جميع الأقسام',
    searchPlaceholder: 'ابحث بالعنوان، المادة، أو الملاحظات...',
    allSubjects: 'جميع المواد',
    addExam: 'إضافة امتحان',
    addLesson: 'إضافة درس',
    addExercise: 'إضافة تمرين',
    wrongClassCode: 'كود القسم غير صحيح! لا يمكنك الدخول لقسم آخر.',
    tabLogin: 'تسجيل الدخول',
    tabRegister: 'إنشاء حساب أستاذ',
    passwordLabel: 'الكود السري / كلمة المرور',
    passwordPlaceholder: 'اختر كوداً سرياً خاصاً بك (4 حروف/أرقام على الأقل)',
    classCodeLabel: 'كود القسم السري (يُعطى من طرف الأستاذ)',
    classCodePlaceholder: 'أدخل كود القسم',
    registerSuccess: 'تم إنشاء حسابك وحفظه بنجاح! يمكنك الآن إنشاء أقسامك وتحديد أكوادها.',
    emailExists: 'هذا البريد الإلكتروني مسجل مسبقاً، المرجو تسجيل الدخول.',
    wrongCredentials: 'البريد الإلكتروني أو الكود السري غير صحيح.'
  },
  fr: {
    brand: 'Minassat AlQism',
    teacherVer: 'Espace Enseignant',
    studentVer: 'Espace Élève',
    heroTitle: 'Gestion intelligente des classes, cours et examens.',
    heroDesc:
      'Plateforme éducative dédiée aux professeurs et élèves/stagiaires au Maroc. Chaque classe est isolée pour un accès direct sans distraction.',
    orLogin: 'Connexion à la plateforme',
    fullName: 'Nom complet',
    emailOpt: 'Adresse e-mail (optionnel)',
    enterTeacher: 'Accéder au tableau de bord',
    enterStudent: 'Accéder à ma classe',
    navOverview: 'Accueil',
    navExams: 'Examens',
    navExamsStudent: 'Calendrier Examens',
    navLessons: 'Cours',
    navExercises: 'Exercices',
    navClasses: 'Classes',
    logout: 'Déconnexion',
    overviewTitle: 'Tableau de bord général',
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
    wrongClassCode: 'Code de classe incorrect ! Accès refusé.',
    tabLogin: 'Connexion',
    tabRegister: 'Créer un compte Prof',
    passwordLabel: 'Code secret / Mot de passe',
    passwordPlaceholder: 'Choisissez un code secret (min. 4 caractères)',
    classCodeLabel: 'Code secret de la classe',
    classCodePlaceholder: 'Entrez le code de la classe',
    registerSuccess: 'Compte créé avec succès ! Vous pouvez créer vos classes.',
    emailExists: 'Cet e-mail est déjà utilisé, veuillez vous connecter.',
    wrongCredentials: 'E-mail ou code secret incorrect.'
  }
};

const resolvedFirebaseConfig =
  typeof __firebase_config !== 'undefined' && Boolean(__firebase_config)
    ? JSON.parse(__firebase_config)
    : MANUAL_FIREBASE_CONFIG.apiKey && MANUAL_FIREBASE_CONFIG.projectId
    ? MANUAL_FIREBASE_CONFIG
    : null;

const hasFirebaseConfig = Boolean(resolvedFirebaseConfig);
const app = hasFirebaseConfig ? initializeApp(resolvedFirebaseConfig) : null;
const auth = hasFirebaseConfig ? getAuth(app) : null;
const db = hasFirebaseConfig ? getFirestore(app) : null;
const appId = typeof __app_id !== 'undefined' ? __app_id : 'minassat-alqism-app';

const getPublicCol = (colName) =>
  collection(db, 'artifacts', appId, 'public', 'data', colName);
const getPublicDoc = (colName, id) =>
  doc(db, 'artifacts', appId, 'public', 'data', colName, id);

const readLocal = (key, fallback) => {
  try {
    const raw = localStorage.getItem(`${appId}_${key}`);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const writeLocal = (key, value) => {
  try {
    localStorage.setItem(`${appId}_${key}`, JSON.stringify(value));
  } catch {
    // تجاهل أخطاء التخزين إن وجدت
  }
};

const fetchSharedCollection = async (colName, fallbackList) => {
  if (!hasFirebaseConfig || !db) {
    return readLocal(colName, fallbackList);
  }
  try {
    const snap = await getDocs(getPublicCol(colName));
    if (snap.empty) {
      return fallbackList;
    }
    const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    writeLocal(colName, items);
    return items;
  } catch (err) {
    console.warn(`Fallback to local for ${colName}:`, err);
    return readLocal(colName, fallbackList);
  }
};

const saveSharedItem = async (colName, item, isEdit = false) => {
  if (hasFirebaseConfig && db) {
    if (isEdit && item.id) {
      await setDoc(getPublicDoc(colName, item.id), item, { merge: true });
      return item;
    }
    const { id: _ignoredId, ...cleanItem } = item;
    const docRef = await addDoc(getPublicCol(colName), cleanItem);
    return { ...cleanItem, id: docRef.id };
  }
  return item;
};

const deleteSharedItem = async (colName, id) => {
  if (hasFirebaseConfig && db && id) {
    await deleteDoc(getPublicDoc(colName, id));
  }
};

const EDUCATION_CYCLES = [
  'الكل',
  'التعليم الابتدائي',
  'التعليم الإعدادي',
  'التعليم الثانوي التأهيلي',
  'التكوين المهني (OFPPT)'
];

const SEED_CLASSES = [
  { name: '6ème AEP - الفوج 1', level: 'السادس ابتدائي', cycle: 'التعليم الابتدائي', room: 'القاعة 03', accessCode: 'AEP6' },
  { name: '3ème AC - القسم 2', level: 'الثالثة إعدادي (مسلك عام/دولي)', cycle: 'التعليم الإعدادي', room: 'القاعة 06', accessCode: 'AC32' },
  { name: 'TC Scientifique 1', level: 'الجذع المشترك العلمي', cycle: 'التعليم الثانوي التأهيلي', room: 'القاعة 08', accessCode: 'TCS1' },
  { name: '1ère Bac SM-A', level: 'الأولى باكالوريا علوم رياضية', cycle: 'التعليم الثانوي التأهيلي', room: 'القاعة 12', accessCode: 'B1SM' },
  { name: '2ème Bac PC-B', level: 'الثانية باكالوريا علوم فيزيائية', cycle: 'التعليم الثانوي التأهيلي', room: 'القاعة 05', accessCode: 'B2PC' },
  { name: 'DEV101 - OFPPT', level: 'Développement Digital (TS)', cycle: 'التكوين المهني (OFPPT)', room: 'مختبر المعلوميات 01', accessCode: 'DEV1' },
  { name: 'GE102 - OFPPT', level: 'Gestion des Entreprises (TS)', cycle: 'التكوين المهني (OFPPT)', room: 'القاعة 10', accessCode: 'GE12' },
  { name: 'ESA201 - OFPPT', level: 'Électromécanique des Systèmes (T)', cycle: 'التكوين المهني (OFPPT)', room: 'الورشة 02', accessCode: 'ESA2' }
];

const SUBJECTS = [
  'الرياضيات',
  'الفيزياء والكيمياء',
  'علوم الحياة والأرض',
  'المعلوميات',
  'اللغة العربية',
  'اللغة الفرنسية',
  'اللغة الإنجليزية',
  'الاجتماعيات',
  'التربية الإسلامية',
  'الفلسفة',
  'النشاط العلمي',
  'Algorithme & Programmation',
  'Développement Web (HTML/CSS/JS)',
  'Bases de données (SQL)',
  'Comptabilité Générale',
  'Management & Économie',
  'Bureautique & Soft Skills',
  'Électricité Industrielle',
  'Maintenance & Réseaux'
];

const EXAM_TYPES = [
  'فرض محروس رقم 1',
  'فرض محروس رقم 2',
  'فرض محروس رقم 3',
  'امتحان محلي / جهوي',
  'مراقبة مستمرة (CC - OFPPT)',
  'امتحان نهاية الوحدة (EFM - OFPPT)',
  'امتحان تجريبي',
  'اختبار تطبيقي / شفوي'
];

function getDaysRemaining(dateStr) {
  if (!dateStr) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dateStr + 'T00:00:00');
  const diffTime = target.getTime() - today.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

function formatArabicDate(dateStr) {
  if (!dateStr) return 'غير محدد';
  try {
    return new Date(dateStr + 'T00:00:00').toLocaleDateString('ar-MA', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  } catch {
    return dateStr;
  }
}

function addDaysISO(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}

const LOCAL_SEED_CLASSES = SEED_CLASSES.map((c, idx) => ({
  id: `cls-${idx + 1}`,
  ...c,
  createdAt: new Date().toISOString()
}));

const LOCAL_SEED_EXAMS = [
  {
    id: 'exam-1',
    classId: 'cls-1',
    className: LOCAL_SEED_CLASSES[0].name,
    subject: 'الرياضيات',
    type: 'فرض محروس رقم 1',
    date: addDaysISO(4),
    time: '08:30',
    room: 'القاعة 12',
    notes: 'يرجى إحضار الآلة الحاسبة غير المبرمجة ومراجعة درس الدوال العددية.',
    createdAt: new Date().toISOString()
  },
  {
    id: 'exam-2',
    classId: 'cls-1',
    className: LOCAL_SEED_CLASSES[0].name,
    subject: 'الفيزياء والكيمياء',
    type: 'امتحان تطبيقي',
    date: addDaysISO(9),
    time: '14:30',
    room: 'مختبر الفيزياء 1',
    notes: 'تطبيق حول الدارات الكهربائية وقانون أوم.',
    createdAt: new Date().toISOString()
  },
  {
    id: 'exam-3',
    classId: 'cls-2',
    className: LOCAL_SEED_CLASSES[1].name,
    subject: 'علوم الحياة والأرض',
    type: 'فرض محروس رقم 2',
    date: addDaysISO(6),
    time: '10:00',
    room: 'القاعة 05',
    notes: 'يشمل وحدة استهلاك المادة العضوية وتدفق الطاقة.',
    createdAt: new Date().toISOString()
  }
];

const LOCAL_SEED_LESSONS = [
  {
    id: 'lesson-1',
    classId: 'cls-1',
    className: LOCAL_SEED_CLASSES[0].name,
    subject: 'الرياضيات',
    title: 'النهايات والاتصال (Les limites et continuité)',
    description:
      'ملخص شامل لقواعد حساب النهايات، إزالة الأشكال غير المحددة، ومبرهنة القيم الوسيطية مع أمثلة محلولة.',
    link: 'https://www.alloschool.com',
    createdAt: new Date().toISOString()
  },
  {
    id: 'lesson-2',
    classId: 'cls-1',
    className: LOCAL_SEED_CLASSES[0].name,
    subject: 'اللغة الفرنسية',
    title: 'Étude du roman à thèse : Le Dernier Jour d’un Condamné',
    description:
      'Analyse des champs lexicaux, des figures de style et de l’argumentation contre la peine de mort.',
    link: '',
    createdAt: new Date().toISOString()
  },
  {
    id: 'lesson-3',
    classId: 'cls-2',
    className: LOCAL_SEED_CLASSES[1].name,
    subject: 'الفيزياء والكيمياء',
    title: 'الموجات الميكانيكية المتوالية',
    description:
      'تعريف الموجة، سرعة الانتشار، والتأخر الزمني مع سلسلة من التطبيقات المباشرة.',
    link: '',
    createdAt: new Date().toISOString()
  }
];

const LOCAL_SEED_EXERCISES = [
  {
    id: 'ex-1',
    classId: 'cls-1',
    className: LOCAL_SEED_CLASSES[0].name,
    subject: 'الرياضيات',
    title: 'سلسلة تمارين رقم 3 : الدوال اللوغاريتمية',
    instructions:
      'إنجاز التمارين من 1 إلى 5 في دفتر المنزل. التركيز على مجموعة التعريف وحساب النهايات.',
    dueDate: addDaysISO(3),
    link: '',
    createdAt: new Date().toISOString()
  },
  {
    id: 'ex-2',
    classId: 'cls-2',
    className: LOCAL_SEED_CLASSES[1].name,
    subject: 'الرياضيات',
    title: 'تمرين تطبيقي في الأعداد العقدية',
    instructions:
      'حل المعادلات من الدرجة الثانية في المجموعة C وتحديد الشكل المثلثي.',
    dueDate: addDaysISO(5),
    link: '',
    createdAt: new Date().toISOString()
  }
];

export default function App() {
  const [lang, setLang] = useState('ar');
  const t = TRANSLATIONS[lang];
  const toggleLang = () => setLang((prev) => (prev === 'ar' ? 'fr' : 'ar'));

  const [fbUser, setFbUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);

  const [profile, setProfile] = useState(null);
  const [authMode, setAuthMode] = useState('login');
  const [selectedRole, setSelectedRole] = useState('student');

  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formCycle, setFormCycle] = useState('الكل');
  const [formClassId, setFormClassId] = useState('');
  const [formAccessCode, setFormAccessCode] = useState('');
  const [formError, setFormError] = useState('');

  const [classes, setClasses] = useState([]);
  const [exams, setExams] = useState([]);
  const [lessons, setLessons] = useState([]);
  const [exercises, setExercises] = useState([]);
  const [teachers, setTeachers] = useState(() =>
    readLocal('teachers', [
      {
        id: 'teacher-demo-1',
        name: 'ذ. محمد العمراني',
        email: 'prof.elamrani@edu.ma',
        pin: '2026'
      }
    ])
  );

  const [activeTab, setActiveTab] = useState('overview');
  const [teacherClassId, setTeacherClassId] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('ALL');

  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState(null);
  const [editingItem, setEditingItem] = useState(null);
  const [itemForm, setItemForm] = useState({});
  const [saving, setSaving] = useState(false);

  const [confirmDelete, setConfirmDelete] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3200);
  };

  useEffect(() => {
    let isMounted = true;

    const loadAllSharedData = async (isCloudUser = false) => {
      const seededClasses = readLocal('classes', LOCAL_SEED_CLASSES);
      const seededExams = readLocal('exams', LOCAL_SEED_EXAMS);
      const seededLessons = readLocal('lessons', LOCAL_SEED_LESSONS);
      const seededExercises = readLocal('exercises', LOCAL_SEED_EXERCISES);
      const defaultTeachers = [
        {
          id: 'teacher-demo-1',
          name: 'ذ. محمد العمراني',
          email: 'prof.elamrani@edu.ma',
          pin: '2026'
        }
      ];

      if (!readLocal('classes', null)) writeLocal('classes', seededClasses);
      if (!readLocal('exams', null)) writeLocal('exams', seededExams);
      if (!readLocal('lessons', null)) writeLocal('lessons', seededLessons);
      if (!readLocal('exercises', null)) writeLocal('exercises', seededExercises);
      if (!readLocal('teachers', null)) writeLocal('teachers', defaultTeachers);

      const [cloudClasses, cloudExams, cloudLessons, cloudExercises, cloudTeachers] =
        await Promise.all([
          fetchSharedCollection('classes', seededClasses),
          fetchSharedCollection('exams', seededExams),
          fetchSharedCollection('lessons', seededLessons),
          fetchSharedCollection('exercises', seededExercises),
          fetchSharedCollection('teachers', defaultTeachers)
        ]);

      if (!isMounted) return;

      setClasses(cloudClasses);
      setExams(cloudExams);
      setLessons(cloudLessons);
      setExercises(cloudExercises);
      setTeachers(cloudTeachers);

      if (cloudClasses.length > 0) {
        setFormClassId((prev) => prev || cloudClasses[0].id);
      }
      if (!isCloudUser) {
        setFbUser({ uid: 'shared-guest', isLocal: true });
      }
      setAuthReady(true);
    };

    if (!hasFirebaseConfig || !auth) {
      loadAllSharedData(false);
      return () => {
        isMounted = false;
      };
    }

    const initAuth = async () => {
      try {
        if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
          await signInWithCustomToken(auth, __initial_auth_token);
        } else {
          await signInAnonymously(auth);
        }
      } catch (err) {
        console.warn('Firebase auth fallback to shared local mode:', err);
        loadAllSharedData(false);
      }
    };

    initAuth();

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!isMounted) return;
      if (user) {
        setFbUser(user);
        loadAllSharedData(true);
      }
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, []);

  const seedInitialDataIfEmpty = async () => {
    if (!db || !fbUser || fbUser.isLocal) return;
    try {
      const existingClasses = await getDocs(getPublicCol('classes'));
      if (!existingClasses.empty) return;

      const createdClasses = [];
      for (const cls of SEED_CLASSES) {
        const docRef = await addDoc(getPublicCol('classes'), {
          ...cls,
          createdAt: new Date().toISOString()
        });
        createdClasses.push({ id: docRef.id, ...cls });
      }

      if (createdClasses.length > 0) {
        const firstClass = createdClasses[0];
        const secondClass = createdClasses[1] || firstClass;

        await addDoc(getPublicCol('exams'), {
          classId: firstClass.id,
          className: firstClass.name,
          subject: 'الرياضيات',
          type: 'فرض محروس رقم 1',
          date: addDaysISO(4),
          time: '08:30',
          room: 'القاعة 12',
          notes: 'يرجى إحضار الآلة الحاسبة غير المبرمجة ومراجعة درس الدوال العددية.',
          createdAt: new Date().toISOString()
        });

        await addDoc(getPublicCol('lessons'), {
          classId: firstClass.id,
          className: firstClass.name,
          subject: 'الرياضيات',
          title: 'النهايات والاتصال (Les limites et continuité)',
          description:
            'ملخص شامل لقواعد حساب النهايات، إزالة الأشكال غير المحددة، ومبرهنة القيم الوسيطية مع أمثلة محلولة.',
          link: 'https://www.alloschool.com',
          createdAt: new Date().toISOString()
        });

        await addDoc(getPublicCol('exercises'), {
          classId: secondClass.id,
          className: secondClass.name,
          subject: 'علوم الحياة والأرض',
          title: 'سلسلة تمارين تطبيقية',
          instructions: 'إنجاز التمارين في الدفتر قبل الحصة المقبلة.',
          dueDate: addDaysISO(5),
          link: '',
          createdAt: new Date().toISOString()
        });
      }
    } catch (err) {
      console.error('Error seeding initial data:', err);
    }
  };

  useEffect(() => {
    if (!fbUser || !hasFirebaseConfig || !db || fbUser.isLocal) return;

    seedInitialDataIfEmpty();

    const unsubClasses = onSnapshot(getPublicCol('classes'), (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setClasses(list);
      writeLocal('classes', list);
      if (list.length > 0) {
        setFormClassId((prev) => prev || list[0].id);
      }
    });

    const unsubExams = onSnapshot(getPublicCol('exams'), (snap) => {
      const list = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => (a.date || '').localeCompare(b.date || ''));
      setExams(list);
      writeLocal('exams', list);
    });

    const unsubLessons = onSnapshot(getPublicCol('lessons'), (snap) => {
      const list = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
      setLessons(list);
      writeLocal('lessons', list);
    });

    const unsubExercises = onSnapshot(getPublicCol('exercises'), (snap) => {
      const list = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => (a.dueDate || '').localeCompare(b.dueDate || ''));
      setExercises(list);
      writeLocal('exercises', list);
    });

    const unsubTeachers = onSnapshot(getPublicCol('teachers'), (snap) => {
      if (snap.empty) return;
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setTeachers(list);
      writeLocal('teachers', list);
    });

    return () => {
      unsubClasses();
      unsubExams();
      unsubLessons();
      unsubExercises();
      unsubTeachers();
    };
  }, [fbUser]);

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (selectedRole === 'teacher' && authMode === 'register') {
      if (!formName.trim()) {
        setFormError('المرجو إدخال الاسم الكامل.');
        return;
      }
      if (!formEmail.trim()) {
        setFormError('المرجو إدخال البريد الإلكتروني الخاص بك.');
        return;
      }
      if (formAccessCode.trim().length < 4) {
        setFormError('المرجو اختيار كود سري من 4 حروف أو أرقام على الأقل.');
        return;
      }
      const normalizedEmail = formEmail.trim().toLowerCase();
      const exists = teachers.some(
        (tr) => (tr.email || '').toLowerCase() === normalizedEmail
      );
      if (exists) {
        setFormError(t.emailExists);
        return;
      }

      const newTeacher = {
        name: formName.trim(),
        email: normalizedEmail,
        pin: formAccessCode.trim(),
        createdAt: new Date().toISOString()
      };
      const savedTeacher = await saveSharedItem('teachers', newTeacher, false);
      const nextTeachers = [...teachers, savedTeacher];
      setTeachers(nextTeachers);
      writeLocal('teachers', nextTeachers);

      const userProfile = {
        id: savedTeacher.id,
        name: savedTeacher.name,
        email: savedTeacher.email,
        role: 'teacher',
        classId: null,
        className: 'أقسامي'
      };
      setProfile(userProfile);
      setActiveTab('classes');
      setTeacherClassId('ALL');
      showToast(t.registerSuccess);
      return;
    }

    if (selectedRole === 'teacher' && authMode === 'login') {
      const normalizedEmail = formEmail.trim().toLowerCase();
      const matched = teachers.find(
        (tr) =>
          (tr.email || '').toLowerCase() === normalizedEmail &&
          tr.pin === formAccessCode.trim()
      );
      if (!matched) {
        setFormError(t.wrongCredentials);
        return;
      }
      const userProfile = {
        id: matched.id,
        name: matched.name,
        email: matched.email,
        role: 'teacher',
        classId: null,
        className: 'أقسامي'
      };
      setProfile(userProfile);
      setActiveTab('overview');
      setTeacherClassId('ALL');
      showToast(`مرحباً بك أستاذ ${userProfile.name}`);
      return;
    }

    if (!formName.trim()) {
      setFormError('المرجو إدخال الاسم الكامل.');
      return;
    }

    const chosenClass = classes.find((c) => c.id === formClassId);
    if (!chosenClass) {
      setFormError('المرجو اختيار قسمك الدراسي.');
      return;
    }
    const requiredCode = (chosenClass.accessCode || '').trim().toUpperCase();
    if (requiredCode && formAccessCode.trim().toUpperCase() !== requiredCode) {
      setFormError(t.wrongClassCode);
      return;
    }
    const userProfile = {
      name: formName.trim(),
      email: formEmail.trim() || 'student@edu.ma',
      role: 'student',
      classId: chosenClass.id,
      className: chosenClass.name,
      updatedAt: new Date().toISOString()
    };
    if (fbUser && hasFirebaseConfig && db && !fbUser.isLocal) {
      await setDoc(getPublicDoc('users', fbUser.uid), userProfile, { merge: true }).catch(
        () => {}
      );
    }
    setProfile(userProfile);
    setActiveTab('exams');
    showToast(`أهلاً بك يا ${userProfile.name} في قسم ${chosenClass.name}`);
  };

  const handleLogout = () => {
    setProfile(null);
    setSearchQuery('');
    setSubjectFilter('ALL');
    setFormAccessCode('');
    setFormError('');
  };

  const visibleExams = useMemo(() => {
    return exams.filter((item) => {
      if (profile?.role === 'student' && item.classId !== profile.classId) return false;
      if (profile?.role === 'teacher' && teacherClassId !== 'ALL' && item.classId !== teacherClassId)
        return false;
      if (subjectFilter !== 'ALL' && item.subject !== subjectFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          (item.subject || '').toLowerCase().includes(q) ||
          (item.type || '').toLowerCase().includes(q) ||
          (item.notes || '').toLowerCase().includes(q) ||
          (item.className || '').toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [exams, profile, teacherClassId, subjectFilter, searchQuery]);

  const visibleLessons = useMemo(() => {
    return lessons.filter((item) => {
      if (profile?.role === 'student' && item.classId !== profile.classId) return false;
      if (profile?.role === 'teacher' && teacherClassId !== 'ALL' && item.classId !== teacherClassId)
        return false;
      if (subjectFilter !== 'ALL' && item.subject !== subjectFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          (item.title || '').toLowerCase().includes(q) ||
          (item.subject || '').toLowerCase().includes(q) ||
          (item.description || '').toLowerCase().includes(q) ||
          (item.className || '').toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [lessons, profile, teacherClassId, subjectFilter, searchQuery]);

  const visibleExercises = useMemo(() => {
    return exercises.filter((item) => {
      if (profile?.role === 'student' && item.classId !== profile.classId) return false;
      if (profile?.role === 'teacher' && teacherClassId !== 'ALL' && item.classId !== teacherClassId)
        return false;
      if (subjectFilter !== 'ALL' && item.subject !== subjectFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          (item.title || '').toLowerCase().includes(q) ||
          (item.subject || '').toLowerCase().includes(q) ||
          (item.instructions || '').toLowerCase().includes(q) ||
          (item.className || '').toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [exercises, profile, teacherClassId, subjectFilter, searchQuery]);

  const openCreateModal = (type) => {
    setModalType(type);
    setEditingItem(null);
    const defaultClassId =
      teacherClassId !== 'ALL' ? teacherClassId : classes[0]?.id || '';

    if (type === 'class') {
      setItemForm({
        name: '',
        level: '',
        cycle: 'التعليم الثانوي التأهيلي',
        room: '',
        accessCode: Math.random().toString(36).substring(2, 6).toUpperCase()
      });
    } else if (type === 'exam') {
      setItemForm({
        classId: defaultClassId,
        subject: SUBJECTS[0],
        type: EXAM_TYPES[0],
        date: addDaysISO(7),
        time: '08:30',
        room: '',
        notes: ''
      });
    } else if (type === 'lesson') {
      setItemForm({
        classId: defaultClassId,
        subject: SUBJECTS[0],
        title: '',
        description: '',
        link: ''
      });
    } else if (type === 'exercise') {
      setItemForm({
        classId: defaultClassId,
        subject: SUBJECTS[0],
        title: '',
        instructions: '',
        dueDate: addDaysISO(3),
        link: ''
      });
    }
    setModalOpen(true);
  };

  const openEditModal = (type, item) => {
    setModalType(type);
    setEditingItem(item);
    setItemForm({ ...item });
    setModalOpen(true);
  };

  const handleSaveItem = async (e) => {
    e.preventDefault();
    if (!fbUser) return;
    setSaving(true);

    try {
      const colMap = {
        class: 'classes',
        exam: 'exams',
        lesson: 'lessons',
        exercise: 'exercises'
      };
      const colName = colMap[modalType];
      const payload = { ...itemForm };

      if (modalType !== 'class') {
        const clsObj = classes.find((c) => c.id === payload.classId);
        if (!clsObj) {
          showToast('المرجو اختيار القسم أولاً', 'error');
          setSaving(false);
          return;
        }
        payload.className = clsObj.name;
      }

      if (!hasFirebaseConfig || !db || fbUser.isLocal) {
        const updaterMap = {
          class: { list: classes, set: setClasses, key: 'classes' },
          exam: { list: exams, set: setExams, key: 'exams' },
          lesson: { list: lessons, set: setLessons, key: 'lessons' },
          exercise: { list: exercises, set: setExercises, key: 'exercises' }
        };
        const target = updaterMap[modalType];
        const nextList = editingItem
          ? target.list.map((it) =>
              it.id === editingItem.id
                ? { ...it, ...payload, updatedAt: new Date().toISOString() }
                : it
            )
          : [
              {
                id: `${modalType}-${Date.now()}`,
                ...payload,
                createdAt: new Date().toISOString()
              },
              ...target.list
            ];
        target.set(nextList);
        writeLocal(target.key, nextList);
        showToast(editingItem ? 'تم التحديث بنجاح' : 'تمت الإضافة ونشر المحتوى للقسم بنجاح');
      } else if (editingItem) {
        const updatedRecord = {
          ...editingItem,
          ...payload,
          updatedAt: new Date().toISOString()
        };
        await saveSharedItem(colName, updatedRecord, true);
        showToast('تم التحديث بنجاح');
      } else {
        const newRecord = {
          ...payload,
          createdAt: new Date().toISOString()
        };
        await saveSharedItem(colName, newRecord, false);
        showToast('تمت الإضافة ونشر المحتوى للقسم بنجاح');
      }

      setModalOpen(false);
      setEditingItem(null);
    } catch (err) {
      console.error('Save error:', err);
      showToast('حدث خطأ أثناء الحفظ، حاول مرة أخرى', 'error');
    } finally {
      setSaving(false);
    }
  };

  const executeDelete = async () => {
    if (!confirmDelete) return;
    try {
      if (!hasFirebaseConfig || !db || fbUser?.isLocal) {
        const updaterMap = {
          classes: { list: classes, set: setClasses, key: 'classes' },
          exams: { list: exams, set: setExams, key: 'exams' },
          lessons: { list: lessons, set: setLessons, key: 'lessons' },
          exercises: { list: exercises, set: setExercises, key: 'exercises' }
        };
        const target = updaterMap[confirmDelete.col];
        if (target) {
          const nextList = target.list.filter((it) => it.id !== confirmDelete.id);
          target.set(nextList);
          writeLocal(target.key, nextList);
        }
        showToast('تم الحذف بنجاح');
      } else {
        await deleteSharedItem(confirmDelete.col, confirmDelete.id);
        showToast('تم الحذف بنجاح');
      }
    } catch (err) {
      console.error('Delete error:', err);
      showToast('تعذر الحذف', 'error');
    } finally {
      setConfirmDelete(null);
    }
  };

  if (!authReady) {
    return (
      <div
        className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4"
        style={{ fontFamily: 'Tajawal, sans-serif' }}
      >
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-slate-600 font-medium text-lg">
          جاري الاتصال بـ مِنَصَّةِ الْقِسْمِ...
        </p>
      </div>
    );
  }

  if (!profile) {
    return (
      <div
        className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/40 to-emerald-50/40 flex flex-col justify-center items-center p-4 sm:p-6 relative"
        style={{ fontFamily: 'Tajawal, sans-serif' }}
      >
        <button
          type="button"
          onClick={toggleLang}
          className="fixed top-4 left-4 z-50 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-md border border-slate-200 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all"
        >
          <Globe className="w-4 h-4 text-indigo-600" />
          <span>{lang === 'ar' ? 'Français' : 'العربية'}</span>
        </button>

        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 bg-white rounded-3xl shadow-xl shadow-slate-200/70 overflow-hidden border border-slate-100">
          <div className="lg:col-span-5 bg-gradient-to-br from-indigo-700 via-indigo-800 to-slate-900 text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -top-24 -left-24 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-indigo-400/20 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2.5 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-2xl mb-8 border border-white/15">
                <School className="w-6 h-6 text-emerald-300" />
                <span className="font-bold text-lg tracking-wide">{t.brand}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight mb-4">
                {t.heroTitle}
              </h1>
              <p className="text-indigo-100/90 text-base leading-relaxed mb-8">
                {t.heroDesc}
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-300 mt-0.5">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white">عزل تام حسب القسم</h3>
                    <p className="text-sm text-indigo-200">
                      كل تلميذ يرى فقط ما يخص قسمه الدراسي.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-indigo-400/20 text-indigo-200 mt-0.5">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white">تحديث فوري وحفظ سحابي</h3>
                    <p className="text-sm text-indigo-200">
                      أي تمرين أو موعد امتحان يضيفه الأستاذ يظهر للتلاميذ في الحال.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-10 pt-6 border-t border-white/15 flex items-center justify-between text-xs text-indigo-200">
              <span>متوافق مع الهاتف والحاسوب</span>
              <span className="inline-flex items-center gap-1 text-emerald-300 font-semibold">
                <Cloud className="w-3.5 h-3.5" />
                {hasFirebaseConfig ? 'سحابي (أي جهاز)' : 'محلي (نفس المتصفح فقط)'}
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
            {!hasFirebaseConfig && (
              <div className="mb-5 p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs leading-relaxed">
                <strong>تنبيه مهم:</strong> قاعدة البيانات السحابية غير مفعلة بعد، لذلك الحسابات والأقسام كتبقى فـ نفس المتصفح فقط. باش تخدم فـ أي جهاز، فعل <strong>Firebase Firestore</strong> وحط مفاتيح <code>VITE_FIREBASE_*</code> فـ Vercel.
              </div>
            )}

            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-xl font-extrabold text-slate-900">{t.orLogin}</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  اختر صفتك الدراسية للوصول الفوري إلى فضائك الخاص
                </p>
              </div>
              <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-100">
                النسخة النهائية
              </span>
            </div>

            <div className="grid grid-cols-2 p-1.5 bg-slate-100/90 rounded-2xl mb-5 border border-slate-200/60">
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
              <div className="grid grid-cols-2 gap-2 mb-5">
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

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {formError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              {(selectedRole === 'student' || authMode === 'register') && (
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">
                    {t.fullName}
                  </label>
                  <input
                    type="text"
                    placeholder={
                      selectedRole === 'teacher' ? 'مثال: ذ. يوسف العلوي' : 'مثال: أمين التازي'
                    }
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 bg-slate-50/60"
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">
                  {selectedRole === 'teacher'
                    ? 'البريد الإلكتروني (إجباري للأستاذ)'
                    : t.emailOpt}
                </label>
                <input
                  type="email"
                  required={selectedRole === 'teacher'}
                  placeholder="name@taalim.ma"
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 bg-slate-50/60"
                />
              </div>

              {selectedRole === 'student' && (
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1.5">
                      السلك / المستوى الدراسي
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
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 bg-slate-50/60 font-medium"
                    >
                      {EDUCATION_CYCLES.map((cy) => (
                        <option key={cy} value={cy}>
                          {cy}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1.5">
                      اختر قسمك أو مجموعتك (Groupe / Classe)
                    </label>
                    <select
                      value={formClassId}
                      onChange={(e) => setFormClassId(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 bg-slate-50/60 font-medium"
                    >
                      {classes.filter((c) => formCycle === 'الكل' || c.cycle === formCycle).length === 0 ? (
                        <option value="">لا توجد أقسام في هذا السلك حالياً</option>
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
                <label className="flex items-center gap-1.5 text-sm font-bold text-slate-700 mb-1.5">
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
                        : 'أدخل الكود السري الخاص بك'
                      : t.classCodePlaceholder
                  }
                  value={formAccessCode}
                  onChange={(e) => setFormAccessCode(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 bg-slate-50/60 font-mono tracking-widest"
                />
              </div>

              <button
                type="submit"
                className={`w-full py-3.5 rounded-2xl text-white font-bold text-base shadow-lg transition-all active:scale-[0.98] ${
                  selectedRole === 'teacher'
                    ? 'bg-gradient-to-l from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 shadow-indigo-200/80'
                    : 'bg-gradient-to-l from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 shadow-emerald-200/80'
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

  const isTeacher = profile.role === 'teacher';

  const navItems = isTeacher
    ? [
        { id: 'overview', label: t.navOverview, icon: LayoutDashboard },
        { id: 'exams', label: t.navExams, icon: Calendar },
        { id: 'lessons', label: t.navLessons, icon: BookOpen },
        { id: 'exercises', label: t.navExercises, icon: FileText },
        { id: 'classes', label: t.navClasses, icon: Layers }
      ]
    : [
        { id: 'exams', label: t.navExamsStudent, icon: Calendar },
        { id: 'lessons', label: t.navLessons, icon: BookOpen },
        { id: 'exercises', label: t.navExercises, icon: FileText }
      ];

  return (
    <div
      className="min-h-screen bg-slate-50 text-slate-800 pb-20 lg:pb-0 flex flex-col lg:flex-row"
      style={{ fontFamily: 'Tajawal, sans-serif' }}
    >
      {toast && (
        <div
          className={`fixed top-5 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl shadow-lg text-white font-bold text-sm flex items-center gap-2 transition-all ${
            toast.type === 'error' ? 'bg-rose-600' : 'bg-slate-900'
          }`}
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toast.message}</span>
        </div>
      )}

      <aside className="hidden lg:flex lg:flex-col w-72 bg-white border-l border-slate-200/80 min-h-screen sticky top-0 h-screen p-5 justify-between">
        <div>
          <div className="flex items-center gap-3 px-2 mb-8">
            <div
              className={`w-11 h-11 rounded-2xl flex items-center justify-center text-white shadow-md ${
                isTeacher ? 'bg-indigo-600' : 'bg-emerald-600'
              }`}
            >
              <School className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-extrabold text-lg text-slate-900 leading-tight">
                {t.brand}
              </h1>
              <span
                className={`text-xs font-bold ${
                  isTeacher ? 'text-indigo-600' : 'text-emerald-600'
                }`}
              >
                {isTeacher ? t.teacherVer : t.studentVer}
              </span>
            </div>
          </div>

          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-sm transition-all ${
                    active
                      ? isTeacher
                        ? 'bg-indigo-50 text-indigo-700'
                        : 'bg-emerald-50 text-emerald-700'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-slate-100 pt-4">
          <div className="bg-slate-50 p-3.5 rounded-2xl mb-3">
            <p className="font-bold text-sm text-slate-900 truncate">{profile.name}</p>
            <p className="text-xs text-slate-500 mt-0.5 truncate">
              {isTeacher ? 'إدارة جميع الأقسام' : `القسم: ${profile.className}`}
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
                        ? 'عرض جميع الأقسام'
                        : classes.find((c) => c.id === teacherClassId)?.name || 'قسم محدد'
                      : profile.className}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={toggleLang}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
                title="تبديل اللغة / Changer la langue"
              >
                <Globe className="w-4 h-4 text-indigo-600" />
                <span>{lang === 'ar' ? 'FR' : 'عربي'}</span>
              </button>

              {isTeacher && activeTab !== 'classes' && (
                <select
                  value={teacherClassId}
                  onChange={(e) => setTeacherClassId(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                >
                  <option value="ALL">
                    {t.allClasses} ({classes.length})
                  </option>
                  {classes.map((cls) => (
                    <option key={cls.id} value={cls.id}>
                      {cls.name}
                    </option>
                  ))}
                </select>
              )}

              <button
                type="button"
                onClick={handleLogout}
                className="lg:hidden p-2.5 rounded-xl bg-slate-100 text-slate-600 hover:bg-rose-50 hover:text-rose-600"
                title={t.logout}
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </header>

        <div className="max-w-6xl w-full mx-auto px-4 sm:px-8 py-6 space-y-6">
          {['exams', 'lessons', 'exercises'].includes(activeTab) && (
            <div className="bg-white p-4 rounded-2xl border border-slate-200/70 shadow-sm flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder={t.searchPlaceholder}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pr-10 pl-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/70 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                />
              </div>

              <div className="flex items-center gap-2">
                <div className="relative flex-1 sm:flex-initial">
                  <Filter className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    value={subjectFilter}
                    onChange={(e) => setSubjectFilter(e.target.value)}
                    className="w-full sm:w-48 pr-9 pl-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50/70 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                  >
                    <option value="ALL">{t.allSubjects}</option>
                    {SUBJECTS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                {isTeacher && (
                  <button
                    onClick={() =>
                      openCreateModal(
                        activeTab === 'exams'
                          ? 'exam'
                          : activeTab === 'lessons'
                          ? 'lesson'
                          : 'exercise'
                      )
                    }
                    className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-sm transition-all active:scale-95"
                  >
                    <Plus className="w-4 h-4" />
                    <span>
                      {activeTab === 'exams'
                        ? t.addExam
                        : activeTab === 'lessons'
                        ? t.addLesson
                        : t.addExercise}
                    </span>
                  </button>
                )}
              </div>
            </div>
          )}

          {activeTab === 'overview' && isTeacher && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-slate-200/70 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-3">
                    <Layers className="w-5 h-5" />
                  </div>
                  <p className="text-sm text-slate-500 font-medium">مجموع الأقسام</p>
                  <p className="text-3xl font-extrabold text-slate-900 mt-1">
                    {classes.length}
                  </p>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200/70 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center mb-3">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <p className="text-sm text-slate-500 font-medium">امتحانات مبرمجة</p>
                  <p className="text-3xl font-extrabold text-slate-900 mt-1">
                    {visibleExams.length}
                  </p>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200/70 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <p className="text-sm text-slate-500 font-medium">دروس منشورة</p>
                  <p className="text-3xl font-extrabold text-slate-900 mt-1">
                    {visibleLessons.length}
                  </p>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200/70 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-3">
                    <FileText className="w-5 h-5" />
                  </div>
                  <p className="text-sm text-slate-500 font-medium">تمارين مضافة</p>
                  <p className="text-3xl font-extrabold text-slate-900 mt-1">
                    {visibleExercises.length}
                  </p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200/70 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-4">إجراءات سريعة</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <button
                    onClick={() => openCreateModal('exam')}
                    className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-rose-50/70 hover:bg-rose-100/70 text-rose-700 font-bold text-sm transition-colors"
                  >
                    <Calendar className="w-6 h-6" />
                    <span>برمجة امتحان</span>
                  </button>
                  <button
                    onClick={() => openCreateModal('lesson')}
                    className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-emerald-50/70 hover:bg-emerald-100/70 text-emerald-700 font-bold text-sm transition-colors"
                  >
                    <BookOpen className="w-6 h-6" />
                    <span>نشر درس جديد</span>
                  </button>
                  <button
                    onClick={() => openCreateModal('exercise')}
                    className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-amber-50/70 hover:bg-amber-100/70 text-amber-700 font-bold text-sm transition-colors"
                  >
                    <FileText className="w-6 h-6" />
                    <span>إضافة تمرين</span>
                  </button>
                  <button
                    onClick={() => openCreateModal('class')}
                    className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-indigo-50/70 hover:bg-indigo-100/70 text-indigo-700 font-bold text-sm transition-colors"
                  >
                    <Plus className="w-6 h-6" />
                    <span>إنشاء قسم</span>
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
                  <h3 className="font-bold text-slate-700 text-lg">لا توجد امتحانات مبرمجة حالياً</h3>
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
                              {exam.subject}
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
                                ? 'انتهى'
                                : days === 0
                                ? 'اليوم!'
                                : days === 1
                                ? 'غداً'
                                : `بعد ${days} أيام`}
                            </span>
                          )}
                        </div>

                        <h3 className="font-extrabold text-lg text-slate-900 mb-2">
                          {exam.type}
                        </h3>

                        <div className="grid grid-cols-2 gap-2 text-sm text-slate-600 mb-3">
                          <div className="flex items-center gap-1.5">
                            <Calendar className="w-4 h-4 text-slate-400" />
                            <span>{formatArabicDate(exam.date)}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Clock className="w-4 h-4 text-slate-400" />
                            <span>{exam.time || 'غير محدد'}</span>
                          </div>
                        </div>

                        {exam.room && (
                          <p className="text-xs font-bold text-slate-500 mb-2">
                            المكان: {exam.room}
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
                            title="تعديل"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() =>
                              setConfirmDelete({
                                col: 'exams',
                                id: exam.id,
                                title: `${exam.type} - ${exam.subject}`
                              })
                            }
                            className="p-2 rounded-xl text-slate-500 hover:bg-rose-50 hover:text-rose-600 transition-colors"
                            title="حذف"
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
                  <h3 className="font-bold text-slate-700 text-lg">لا توجد دروس منشورة</h3>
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
                          {lesson.subject}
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
                          <span>فتح المرفق / الرابط</span>
                        </a>
                      ) : (
                        <span className="text-xs text-slate-400">ملخص نصي</span>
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
                  <h3 className="font-bold text-slate-700 text-lg">لا توجد تمارين حالياً</h3>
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
                              {ex.subject}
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
                              آخر أجل: {formatArabicDate(ex.dueDate)}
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
                            <span>تحميل التمرين</span>
                          </a>
                        ) : (
                          <span className="text-xs text-slate-400">إنجاز في الدفتر</span>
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
                  <span>إضافة قسم جديد</span>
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
                          {cls.room || 'قاعة غير محددة'}
                        </span>
                      </div>
                      <h3 className="font-extrabold text-lg text-slate-900">{cls.name}</h3>
                      <p className="text-sm text-slate-500 mt-1">{cls.level}</p>
                      <div className="flex flex-wrap items-center gap-2 mt-2">
                        {cls.cycle && (
                          <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-50 text-indigo-700">
                            {cls.cycle}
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
                        <span>عرض محتوى القسم</span>
                        <ChevronLeft className="w-4 h-4" />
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
                        title="حذف القسم"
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

      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 z-40 flex items-center justify-around px-2 py-2 shadow-[0_-4px_20px_rgba(0,0,0,0.04)]">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                active
                  ? isTeacher
                    ? 'text-indigo-600 bg-indigo-50/70'
                    : 'text-emerald-600 bg-emerald-50/70'
                  : 'text-slate-500'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="truncate max-w-[70px]">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-extrabold text-lg text-slate-900">
                {editingItem ? 'تعديل العنصر' : 'إضافة جديدة'}{' '}
                {modalType === 'class' && '- قسم دراسي'}
                {modalType === 'exam' && '- موعد امتحان'}
                {modalType === 'lesson' && '- درس'}
                {modalType === 'exercise' && '- تمرين'}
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
                    القسم المستهدف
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
                      السلك التعليمي / التكويني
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
                          {cy}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">
                      اسم القسم أو الفوج (Classe / Groupe)
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="مثال: 2ème Bac SVT-A أو DEV101 - OFPPT"
                      value={itemForm.name || ''}
                      onChange={(e) =>
                        setItemForm({ ...itemForm, name: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">
                      المستوى / الشعبة
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="مثال: الثانية باكالوريا علوم الحياة والأرض"
                      value={itemForm.level || ''}
                      onChange={(e) =>
                        setItemForm({ ...itemForm, level: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">
                      القاعة
                    </label>
                    <input
                      type="text"
                      placeholder="مثال: القاعة 14"
                      value={itemForm.room || ''}
                      onChange={(e) =>
                        setItemForm({ ...itemForm, room: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">
                      كود الدخول السري للقسم (Access Code)
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="مثال: BAC2"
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
                      المادة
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
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">
                      نوع الامتحان / الفرض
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
                          {tp}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1">
                        التاريخ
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
                        التوقيت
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
                      القاعة / المكان
                    </label>
                    <input
                      type="text"
                      placeholder="مثال: القاعة 08"
                      value={itemForm.room || ''}
                      onChange={(e) =>
                        setItemForm({ ...itemForm, room: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">
                      ملاحظات للتلاميذ
                    </label>
                    <textarea
                      rows={3}
                      placeholder="الدروس المشمولة أو المستلزمات الضرورية..."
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
                      المادة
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
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">
                      عنوان الدرس
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="أدخل عنوان الدرس"
                      value={itemForm.title || ''}
                      onChange={(e) =>
                        setItemForm({ ...itemForm, title: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">
                      محتوى / ملخص الدرس
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="اكتب ملخص الدرس أو النقاط الأساسية..."
                      value={itemForm.description || ''}
                      onChange={(e) =>
                        setItemForm({ ...itemForm, description: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">
                      رابط PDF أو فيديو (اختياري)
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
                      المادة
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
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">
                      عنوان التمرين أو السلسلة
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="مثال: سلسلة تمارين رقم 2"
                      value={itemForm.title || ''}
                      onChange={(e) =>
                        setItemForm({ ...itemForm, title: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">
                      آخر أجل للإنجاز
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
                      نص التمرين / التعليمات
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="اكتب المطلوب من التلاميذ..."
                      value={itemForm.instructions || ''}
                      onChange={(e) =>
                        setItemForm({ ...itemForm, instructions: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">
                      رابط ملف التمرين (اختياري)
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
                  إلغاء
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-sm disabled:opacity-50"
                >
                  {saving ? 'جاري الحفظ...' : editingItem ? 'حفظ التعديلات' : 'نشر وحفظ'}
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
              تأكيد الحذف
            </h3>
            <p className="text-sm text-slate-500 mb-6">
              هل أنت متأكد من رغبتك في حذف «{confirmDelete.title}»؟ لا يمكن
              التراجع عن هذه العملية.
            </p>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setConfirmDelete(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold text-sm hover:bg-slate-200"
              >
                إلغاء
              </button>
              <button
                onClick={executeDelete}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 text-white font-bold text-sm hover:bg-rose-700"
              >
                نعم، احذف
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
