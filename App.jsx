import React, { useState, useEffect, useMemo } from 'react';
import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously, onAuthStateChanged } from 'firebase/auth';
import {
  getFirestore,
  collection,
  doc,
  setDoc,
  deleteDoc,
  onSnapshot
} from 'firebase/firestore';
import {
  BookOpen,
  GraduationCap,
  Calendar,
  FileText,
  CheckSquare,
  Plus,
  Trash2,
  Edit3,
  LogOut,
  Copy,
  Check,
  ExternalLink,
  Search,
  Users,
  Cloud,
  HardDrive,
  ArrowRight,
  X
} from 'lucide-react';

// إعدادات Firebase عبر متغيرات البيئة (VITE_FIREBASE_*)
const envFirebaseConfig = {
  apiKey: import.meta.env?.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env?.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env?.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env?.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env?.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env?.VITE_FIREBASE_APP_ID
};

const hasFirebaseConfig = Boolean(
  envFirebaseConfig.apiKey && envFirebaseConfig.projectId
);

let db = null;
let auth = null;
const appId = import.meta.env?.VITE_FIREBASE_APP_ID || 'minassat-alqism-app';

if (hasFirebaseConfig) {
  try {
    const firebaseApp = initializeApp(envFirebaseConfig);
    auth = getAuth(firebaseApp);
    db = getFirestore(firebaseApp);
  } catch (err) {
    console.error('Firebase initialization failed:', err);
  }
}

const STORAGE_PREFIX = 'minassat_alqism_v2_';

function readLocal(key, fallback) {
  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${key}`);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeLocal(key, value) {
  try {
    window.localStorage.setItem(`${STORAGE_PREFIX}${key}`, JSON.stringify(value));
  } catch {
    // تجاهل أخطاء التخزين المحلي
  }
}

async function hashPassword(password, salt = 'minassat-salt') {
  const clean = String(password || '');
  if (window.crypto && window.crypto.subtle) {
    const encoder = new TextEncoder();
    const data = encoder.encode(`${salt}:${clean}`);
    const digest = await window.crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return btoa(unescape(encodeURIComponent(`${salt}:${clean}`)));
}

function sanitizeUrl(rawUrl) {
  const value = String(rawUrl || '').trim();
  if (!value) return '';
  if (/^https?:\/\//i.test(value)) return value;
  if (/^[a-z0-9.-]+\.[a-z]{2,}(\/.*)?$/i.test(value)) {
    return `https://${value}`;
  }
  return '';
}

const TRANSLATIONS = {
  ar: {
    appName: 'مِنَصَّةُ الْقِسْمِ',
    studentRole: 'تلميذ',
    teacherRole: 'أستاذ',
    loginTab: 'تسجيل الدخول',
    registerTab: 'إنشاء حساب',
    nameLabel: 'الاسم الكامل',
    namePlaceholderStudent: 'أدخل اسمك الكامل',
    namePlaceholderTeacher: 'الأستاذ / الاسم الكامل',
    emailLabel: 'البريد الإلكتروني',
    emailPlaceholder: 'name@example.com',
    levelLabel: 'المستوى',
    selectLevelPlaceholder: 'اختر المستوى',
    classLabel: 'القسم',
    selectClassPlaceholder: 'اختر القسم',
    noClassesForLevel: 'لا توجد أقسام مضافة لهذا المستوى',
    classCodeLabel: 'كود القسم',
    classCodePlaceholder: 'مثال: AEP6',
    passwordLabel: 'الكود السري',
    passwordPlaceholder: '4 أحرف على الأقل',
    passwordLoginPlaceholder: 'أدخل الكود السري',
    enterStudentBtn: 'الدخول إلى القسم',
    enterTeacherLoginBtn: 'دخول',
    enterTeacherRegisterBtn: 'إنشاء الحساب',
    wrongCredentials: 'البريد الإلكتروني أو الكود السري غير صحيح.',
    emailExists: 'هذا البريد الإلكتروني مسجل مسبقاً.',
    wrongClassCode: 'كود القسم غير صحيح.',
    tooManyAttempts: 'محاولات كثيرة. المرجو الانتظار {seconds} ثانية.',
    statClasses: 'الأقسام',
    statExams: 'الامتحانات',
    statLessons: 'الدروس',
    statExercises: 'التمارين',
    navOverview: 'نظرة عامة',
    navClasses: 'الأقسام',
    navExams: 'الامتحانات',
    navLessons: 'الدروس',
    navExercises: 'التمارين',
    logoutBtn: 'خروج',
    cloudBadge: 'سحابي',
    localBadge: 'محلي',
    studentClassPrefix: 'القسم:',
    teacherClassScopeLabel: 'نطاق القسم',
    teacherAllClassesOption: 'كل الأقسام',
    addClassBtn: 'إضافة قسم',
    addExamBtn: 'إضافة امتحان',
    addLessonBtn: 'إضافة درس',
    addExerciseBtn: 'إضافة تمرين',
    editBtn: 'تعديل',
    deleteBtn: 'حذف',
    saveBtn: 'حفظ',
    cancelBtn: 'إلغاء',
    openLinkBtn: 'فتح الرابط',
    emptyClassesTitle: 'لا توجد أقسام بعد',
    emptyClassesDesc: 'أضف قسماً جديداً لتوليد كود خاص به.',
    emptyExamsTitle: 'لا توجد امتحانات',
    emptyExamsDesc: 'لا توجد امتحانات مبرمجة حالياً.',
    emptyLessonsTitle: 'لا توجد دروس',
    emptyLessonsDesc: 'لا توجد دروس منشورة حالياً.',
    emptyExercisesTitle: 'لا توجد تمارين',
    emptyExercisesDesc: 'لا توجد تمارين مضافة حالياً.',
    welcomeTeacher: 'مرحباً',
    welcomeStudent: 'مرحباً',
    inClass: '—',
    savedSuccess: 'تم الحفظ بنجاح',
    deletedSuccess: 'تم الحذف بنجاح',
    codeCopied: 'تم نسخ الكود',
    classCodeCardTitle: 'كود القسم',
    daysLeftPrefix: 'بعد',
    daysLeftSuffix: 'أيام',
    todayLabel: 'اليوم',
    passedLabel: 'منتهٍ',
    examSubjectLabel: 'المادة',
    examTypeLabel: 'النوع',
    examDateLabel: 'التاريخ',
    examTimeLabel: 'التوقيت',
    examRoomLabel: 'القاعة',
    examNotesLabel: 'ملاحظات',
    lessonTitleLabel: 'عنوان الدرس',
    lessonDescLabel: 'الملخص أو المحتوى',
    lessonLinkLabel: 'رابط (اختياري)',
    exerciseTitleLabel: 'عنوان التمرين',
    exerciseDueLabel: 'آخر أجل',
    exerciseInstructionsLabel: 'التعليمات',
    exerciseLinkLabel: 'رابط (اختياري)',
    classNameLabel: 'اسم القسم',
    classLevelLabel: 'المستوى',
    classRoomLabel: 'القاعة',
    classAccessCodeLabel: 'كود القسم',
    searchPlaceholder: 'بحث...'
  },
  fr: {
    appName: 'Plateforme de Classe',
    studentRole: 'Élève',
    teacherRole: 'Enseignant',
    loginTab: 'Connexion',
    registerTab: 'Créer un compte',
    nameLabel: 'Nom complet',
    namePlaceholderStudent: 'Entrez votre nom complet',
    namePlaceholderTeacher: 'Prof. Nom Prénom',
    emailLabel: 'Adresse e-mail',
    emailPlaceholder: 'name@example.com',
    levelLabel: 'Niveau',
    selectLevelPlaceholder: 'Choisissez le niveau',
    classLabel: 'Classe',
    selectClassPlaceholder: 'Choisissez la classe',
    noClassesForLevel: 'Aucune classe disponible pour ce niveau',
    classCodeLabel: 'Code d’accès de la classe',
    classCodePlaceholder: 'Ex: AEP6',
    passwordLabel: 'Mot de passe',
    passwordPlaceholder: '4 caractères minimum',
    passwordLoginPlaceholder: 'Entrez votre mot de passe',
    enterStudentBtn: 'Accéder à ma classe',
    enterTeacherLoginBtn: 'Connexion',
    enterTeacherRegisterBtn: 'Créer le compte',
    wrongCredentials: 'E-mail ou mot de passe incorrect.',
    emailExists: 'Cet e-mail est déjà enregistré.',
    wrongClassCode: 'Code de classe invalide.',
    tooManyAttempts: 'Trop de tentatives. Réessayez dans {seconds} s.',
    statClasses: 'Classes',
    statExams: 'Examens',
    statLessons: 'Leçons',
    statExercises: 'Exercices',
    navOverview: 'Aperçu',
    navClasses: 'Classes',
    navExams: 'Examens',
    navLessons: 'Leçons',
    navExercises: 'Exercices',
    logoutBtn: 'Déconnexion',
    cloudBadge: 'Cloud',
    localBadge: 'Local',
    studentClassPrefix: 'Classe :',
    teacherClassScopeLabel: 'Portée',
    teacherAllClassesOption: 'Toutes les classes',
    addClassBtn: 'Nouvelle classe',
    addExamBtn: 'Nouvel examen',
    addLessonBtn: 'Nouvelle leçon',
    addExerciseBtn: 'Nouvel exercice',
    editBtn: 'Modifier',
    deleteBtn: 'Supprimer',
    saveBtn: 'Enregistrer',
    cancelBtn: 'Annuler',
    openLinkBtn: 'Ouvrir la ressource',
    emptyClassesTitle: 'Aucune classe pour le moment',
    emptyClassesDesc: 'Ajoutez une classe pour générer son code d’accès.',
    emptyExamsTitle: 'Aucun examen',
    emptyExamsDesc: 'Aucun examen programmé pour le moment.',
    emptyLessonsTitle: 'Aucune leçon',
    emptyLessonsDesc: 'Aucune leçon publiée pour le moment.',
    emptyExercisesTitle: 'Aucun exercice',
    emptyExercisesDesc: 'Aucun exercice ajouté pour le moment.',
    welcomeTeacher: 'Bienvenue',
    welcomeStudent: 'Bienvenue',
    inClass: '—',
    savedSuccess: 'Enregistré avec succès',
    deletedSuccess: 'Supprimé avec succès',
    codeCopied: 'Code copié',
    classCodeCardTitle: 'Code de la classe',
    daysLeftPrefix: 'Dans',
    daysLeftSuffix: 'j',
    todayLabel: 'Aujourd’hui',
    passedLabel: 'Passé',
    examSubjectLabel: 'Matière',
    examTypeLabel: 'Type',
    examDateLabel: 'Date',
    examTimeLabel: 'Heure',
    examRoomLabel: 'Salle',
    examNotesLabel: 'Notes',
    lessonTitleLabel: 'Titre de la leçon',
    lessonDescLabel: 'Contenu / Résumé',
    lessonLinkLabel: 'Lien (optionnel)',
    exerciseTitleLabel: 'Titre de l’exercice',
    exerciseDueLabel: 'Date limite',
    exerciseInstructionsLabel: 'Consignes',
    exerciseLinkLabel: 'Lien (optionnel)',
    classNameLabel: 'Nom de la classe',
    classLevelLabel: 'Niveau',
    classRoomLabel: 'Salle',
    classAccessCodeLabel: 'Code d’accès',
    searchPlaceholder: 'Rechercher...'
  },
  en: {
    appName: 'Class Platform',
    studentRole: 'Student',
    teacherRole: 'Teacher',
    loginTab: 'Sign In',
    registerTab: 'Create Account',
    nameLabel: 'Full Name',
    namePlaceholderStudent: 'Enter your full name',
    namePlaceholderTeacher: 'Prof. Full Name',
    emailLabel: 'Email Address',
    emailPlaceholder: 'name@example.com',
    levelLabel: 'Level',
    selectLevelPlaceholder: 'Select level',
    classLabel: 'Class',
    selectClassPlaceholder: 'Select class',
    noClassesForLevel: 'No classes available for this level',
    classCodeLabel: 'Class Access Code',
    classCodePlaceholder: 'e.g. AEP6',
    passwordLabel: 'Password',
    passwordPlaceholder: 'At least 4 characters',
    passwordLoginPlaceholder: 'Enter your password',
    enterStudentBtn: 'Enter Class',
    enterTeacherLoginBtn: 'Sign In',
    enterTeacherRegisterBtn: 'Create Account',
    wrongCredentials: 'Invalid email or password.',
    emailExists: 'This email is already registered.',
    wrongClassCode: 'Invalid class code.',
    tooManyAttempts: 'Too many attempts. Try again in {seconds}s.',
    statClasses: 'Classes',
    statExams: 'Exams',
    statLessons: 'Lessons',
    statExercises: 'Exercises',
    navOverview: 'Overview',
    navClasses: 'Classes',
    navExams: 'Exams',
    navLessons: 'Lessons',
    navExercises: 'Exercises',
    logoutBtn: 'Sign Out',
    cloudBadge: 'Cloud',
    localBadge: 'Local',
    studentClassPrefix: 'Class:',
    teacherClassScopeLabel: 'Class Scope',
    teacherAllClassesOption: 'All Classes',
    addClassBtn: 'Add Class',
    addExamBtn: 'Add Exam',
    addLessonBtn: 'Add Lesson',
    addExerciseBtn: 'Add Exercise',
    editBtn: 'Edit',
    deleteBtn: 'Delete',
    saveBtn: 'Save',
    cancelBtn: 'Cancel',
    openLinkBtn: 'Open Resource',
    emptyClassesTitle: 'No classes yet',
    emptyClassesDesc: 'Create a class to generate an access code.',
    emptyExamsTitle: 'No exams yet',
    emptyExamsDesc: 'No exams scheduled yet.',
    emptyLessonsTitle: 'No lessons yet',
    emptyLessonsDesc: 'No lessons published yet.',
    emptyExercisesTitle: 'No exercises yet',
    emptyExercisesDesc: 'No exercises posted yet.',
    welcomeTeacher: 'Welcome',
    welcomeStudent: 'Welcome',
    inClass: '—',
    savedSuccess: 'Saved successfully',
    deletedSuccess: 'Deleted successfully',
    codeCopied: 'Code copied',
    classCodeCardTitle: 'Class Code',
    daysLeftPrefix: 'In',
    daysLeftSuffix: 'd',
    todayLabel: 'Today',
    passedLabel: 'Past',
    examSubjectLabel: 'Subject',
    examTypeLabel: 'Type',
    examDateLabel: 'Date',
    examTimeLabel: 'Time',
    examRoomLabel: 'Room',
    examNotesLabel: 'Notes',
    lessonTitleLabel: 'Lesson Title',
    lessonDescLabel: 'Content / Summary',
    lessonLinkLabel: 'Link (optional)',
    exerciseTitleLabel: 'Exercise Title',
    exerciseDueLabel: 'Due Date',
    exerciseInstructionsLabel: 'Instructions',
    exerciseLinkLabel: 'Link (optional)',
    classNameLabel: 'Class Name',
    classLevelLabel: 'Level',
    classRoomLabel: 'Room',
    classAccessCodeLabel: 'Access Code',
    searchPlaceholder: 'Search...'
  }
};

const LEVELS_BY_LANG = {
  ar: [
    'السنة الأولى إعدادي',
    'السنة الثانية إعدادي',
    'السنة الثالثة إعدادي',
    'الجذع المشترك',
    'السنة الأولى بكالوريا',
    'السنة الثانية بكالوريا',
    'التكوين المهني (OFPPT)'
  ],
  fr: [
    '1ère Année Collège',
    '2ème Année Collège',
    '3ème Année Collège',
    'Tronc Commun',
    '1ère Année Baccalauréat',
    '2ème Année Baccalauréat',
    'Formation Professionnelle (OFPPT)'
  ],
  en: [
    'Middle School Year 1',
    'Middle School Year 2',
    'Middle School Year 3',
    'Common Core',
    'High School Year 1',
    'High School Year 2',
    'Vocational Training (OFPPT)'
  ]
};

export default function App() {
  const [lang, setLang] = useState(() => readLocal('lang', 'ar'));
  const isRTL = lang === 'ar';
  const t = TRANSLATIONS[lang] || TRANSLATIONS.ar;

  const [cloudUser, setCloudUser] = useState(null);
  const [profile, setProfile] = useState(() => readLocal('session_profile', null));

  const [selectedRole, setSelectedRole] = useState('student');
  const [authMode, setAuthMode] = useState('login');
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formLevel, setFormLevel] = useState('');
  const [formClassId, setFormClassId] = useState('');
  const [formAccessCode, setFormAccessCode] = useState('');
  const [formError, setFormError] = useState('');
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockUntil, setLockUntil] = useState(0);

  const [teachers, setTeachers] = useState(() => readLocal('teachers', []));
  const [classes, setClasses] = useState(() => readLocal('classes', []));
  const [exams, setExams] = useState(() => readLocal('exams', []));
  const [lessons, setLessons] = useState(() => readLocal('lessons', []));
  const [exercises, setExercises] = useState(() => readLocal('exercises', []));

  const [activeTab, setActiveTab] = useState('overview');
  const [selectedClassFilter, setSelectedClassFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedCode, setCopiedCode] = useState('');
  const [toastMessage, setToastMessage] = useState('');

  const [modalType, setModalType] = useState(null);
  const [editingItem, setEditingItem] = useState(null);
  const [draft, setDraft] = useState({});

  const showToast = (msg) => {
    setToastMessage(msg);
    window.clearTimeout(window.__minassatToastTimer);
    window.__minassatToastTimer = window.setTimeout(() => {
      setToastMessage('');
    }, 2600);
  };

  useEffect(() => {
    writeLocal('lang', lang);
  }, [lang]);

  useEffect(() => {
    if (!hasFirebaseConfig || !auth) return;
    let active = true;
    signInAnonymously(auth).catch((err) => {
      console.error('Anonymous sign-in error:', err);
    });
    const unsub = onAuthStateChanged(auth, (user) => {
      if (active) setCloudUser(user || null);
    });
    return () => {
      active = false;
      unsub();
    };
  }, []);

  useEffect(() => {
    if (!hasFirebaseConfig || !db || !cloudUser) return;

    const bindCollection = (colName, setter, localKey) => {
      const colRef = collection(db, 'artifacts', appId, 'public', 'data', colName);
      return onSnapshot(
        colRef,
        (snap) => {
          const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
          setter(items);
          writeLocal(localKey, items);
        },
        (err) => {
          console.error(`Firestore sync error (${colName}):`, err);
        }
      );
    };

    const unsubTeachers = bindCollection('teachers', setTeachers, 'teachers');
    const unsubClasses = bindCollection('classes', setClasses, 'classes');
    const unsubExams = bindCollection('exams', setExams, 'exams');
    const unsubLessons = bindCollection('lessons', setLessons, 'lessons');
    const unsubExercises = bindCollection('exercises', setExercises, 'exercises');

    return () => {
      unsubTeachers();
      unsubClasses();
      unsubExams();
      unsubLessons();
      unsubExercises();
    };
  }, [cloudUser]);

  const persistItem = async (colName, localKey, setter, item, isEdit = false) => {
    setter((prev) => {
      const next = isEdit
        ? prev.map((row) => (row.id === item.id ? item : row))
        : [item, ...prev];
      writeLocal(localKey, next);
      return next;
    });

    if (hasFirebaseConfig && db && cloudUser) {
      try {
        const ref = doc(db, 'artifacts', appId, 'public', 'data', colName, item.id);
        await setDoc(ref, item, { merge: true });
      } catch (err) {
        console.error(`Failed saving ${colName}:`, err);
      }
    }
  };

  const removeItem = async (colName, localKey, setter, id) => {
    setter((prev) => {
      const next = prev.filter((row) => row.id !== id);
      writeLocal(localKey, next);
      return next;
    });

    if (hasFirebaseConfig && db && cloudUser) {
      try {
        const ref = doc(db, 'artifacts', appId, 'public', 'data', colName, id);
        await deleteDoc(ref);
      } catch (err) {
        console.error(`Failed deleting ${colName}:`, err);
      }
    }
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    const now = Date.now();
    if (lockUntil > now) {
      const remaining = Math.ceil((lockUntil - now) / 1000);
      setFormError(t.tooManyAttempts.replace('{seconds}', String(remaining)));
      return;
    }

    const cleanName = String(formName || '').trim();
    const cleanEmail = String(formEmail || '').trim().toLowerCase();
    const cleanCode = String(formAccessCode || '').trim();

    if (selectedRole === 'student') {
      const normalizedCode = cleanCode.toUpperCase();
      const matchedByCode = classes.find(
        (c) => String(c.accessCode || '').trim().toUpperCase() === normalizedCode
      );
      const chosenClass =
        (formClassId ? classes.find((c) => c.id === formClassId) : null) || matchedByCode;

      if (!chosenClass) {
        const nextAttempts = failedAttempts + 1;
        setFailedAttempts(nextAttempts);
        if (nextAttempts >= 6) {
          setLockUntil(Date.now() + 20000);
          setFailedAttempts(0);
          setFormError(t.tooManyAttempts.replace('{seconds}', '20'));
        } else {
          setFormError(t.wrongClassCode);
        }
        return;
      }

      if (
        normalizedCode &&
        String(chosenClass.accessCode || '').trim().toUpperCase() !== normalizedCode
      ) {
        setFormError(t.wrongClassCode);
        return;
      }

      const studentName =
        cleanName || (lang === 'fr' ? 'Élève' : lang === 'en' ? 'Student' : 'تلميذ');
      const userProfile = {
        role: 'student',
        name: studentName,
        email: cleanEmail,
        classId: chosenClass.id,
        className: chosenClass.name,
        classCode: chosenClass.accessCode
      };
      setProfile(userProfile);
      writeLocal('session_profile', userProfile);
      setActiveTab('exams');
      setFailedAttempts(0);
      showToast(`${t.welcomeStudent} ${userProfile.name} ${t.inClass} ${chosenClass.name}`);
      return;
    }

    if (!cleanEmail || cleanCode.length < 4) {
      setFormError(t.wrongCredentials);
      return;
    }

    const existingTeacher = teachers.find(
      (item) => String(item.email || '').trim().toLowerCase() === cleanEmail
    );

    if (authMode === 'register') {
      if (existingTeacher) {
        setFormError(t.emailExists);
        return;
      }
      const passwordHash = await hashPassword(cleanCode);
      const newTeacher = {
        id: `tch_${Date.now()}`,
        name: cleanName || cleanEmail.split('@')[0],
        email: cleanEmail,
        passwordHash,
        createdAt: new Date().toISOString()
      };
      await persistItem('teachers', 'teachers', setTeachers, newTeacher, false);
      const userProfile = {
        role: 'teacher',
        id: newTeacher.id,
        name: newTeacher.name,
        email: newTeacher.email
      };
      setProfile(userProfile);
      writeLocal('session_profile', userProfile);
      setActiveTab('overview');
      setFailedAttempts(0);
      showToast(`${t.welcomeTeacher} ${userProfile.name}`);
      return;
    }

    const enteredHash = await hashPassword(cleanCode);
    const isValid =
      existingTeacher &&
      (existingTeacher.passwordHash === enteredHash ||
        existingTeacher.password === cleanCode);

    if (!isValid) {
      const nextAttempts = failedAttempts + 1;
      setFailedAttempts(nextAttempts);
      if (nextAttempts >= 5) {
        setLockUntil(Date.now() + 20000);
        setFailedAttempts(0);
        setFormError(t.tooManyAttempts.replace('{seconds}', '20'));
      } else {
        setFormError(t.wrongCredentials);
      }
      return;
    }

    const userProfile = {
      role: 'teacher',
      id: existingTeacher.id,
      name: existingTeacher.name,
      email: existingTeacher.email
    };
    setProfile(userProfile);
    writeLocal('session_profile', userProfile);
    setActiveTab('overview');
    setFailedAttempts(0);
    showToast(`${t.welcomeTeacher} ${userProfile.name}`);
  };

  const handleLogout = () => {
    setProfile(null);
    writeLocal('session_profile', null);
    setSelectedClassFilter('all');
    setSearchQuery('');
    setFormAccessCode('');
    setFormError('');
  };

  const activeClassScopeId = useMemo(() => {
    if (!profile) return 'all';
    if (profile.role === 'student') return profile.classId || '';
    return selectedClassFilter;
  }, [profile, selectedClassFilter]);

  const visibleClasses = useMemo(() => {
    if (!profile) return [];
    if (profile.role === 'student') {
      return classes.filter((c) => c.id === profile.classId);
    }
    if (selectedClassFilter === 'all') return classes;
    return classes.filter((c) => c.id === selectedClassFilter);
  }, [profile, classes, selectedClassFilter]);

  const filterByClassAndSearch = (items, extraTextGetter) => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (activeClassScopeId && activeClassScopeId !== 'all') {
        if (item.classId !== activeClassScopeId) return false;
      }
      if (!q) return true;
      const classObj = classes.find((c) => c.id === item.classId);
      const haystack = `${classObj?.name || ''} ${extraTextGetter(item)}`.toLowerCase();
      return haystack.includes(q);
    });
  };

  const filteredExams = useMemo(
    () =>
      filterByClassAndSearch(
        exams,
        (ex) => `${ex.subject || ''} ${ex.type || ''} ${ex.room || ''} ${ex.notes || ''}`
      ),
    [exams, activeClassScopeId, searchQuery, classes]
  );

  const filteredLessons = useMemo(
    () =>
      filterByClassAndSearch(
        lessons,
        (ls) => `${ls.title || ''} ${ls.description || ''}`
      ),
    [lessons, activeClassScopeId, searchQuery, classes]
  );

  const filteredExercises = useMemo(
    () =>
      filterByClassAndSearch(
        exercises,
        (exr) => `${exr.title || ''} ${exr.instructions || ''}`
      ),
    [exercises, activeClassScopeId, searchQuery, classes]
  );

  const getClassName = (classId) => {
    const found = classes.find((c) => c.id === classId);
    return found ? found.name : '—';
  };

  const getDaysBadge = (dateStr) => {
    if (!dateStr) return null;
    const target = new Date(`${dateStr}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diffDays = Math.round((target - today) / (1000 * 60 * 60 * 24));
    if (Number.isNaN(diffDays)) return null;
    if (diffDays === 0) {
      return {
        label: t.todayLabel,
        cls: 'bg-amber-100 text-amber-800 border-amber-200'
      };
    }
    if (diffDays > 0) {
      return {
        label: `${t.daysLeftPrefix} ${diffDays} ${t.daysLeftSuffix}`,
        cls: 'bg-teal-100 text-teal-800 border-teal-200'
      };
    }
    return {
      label: t.passedLabel,
      cls: 'bg-slate-100 text-slate-600 border-slate-200'
    };
  };

  const copyToClipboard = (code) => {
    if (!code) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopiedCode(code);
    showToast(t.codeCopied);
    window.setTimeout(() => setCopiedCode(''), 1800);
  };

  const openModal = (type, item = null) => {
    const defaultClassId =
      activeClassScopeId && activeClassScopeId !== 'all'
        ? activeClassScopeId
        : classes[0]?.id || '';

    setModalType(type);
    setEditingItem(item);

    if (type === 'class') {
      setDraft({
        id: item?.id || `cls_${Date.now()}`,
        name: item?.name || '',
        level: item?.level || (LEVELS_BY_LANG[lang]?.[0] || ''),
        room: item?.room || '',
        accessCode:
          item?.accessCode ||
          `CLS${Math.floor(100 + Math.random() * 900)}`
      });
    } else if (type === 'exam') {
      setDraft({
        id: item?.id || `exm_${Date.now()}`,
        classId: item?.classId || defaultClassId,
        subject: item?.subject || '',
        type: item?.type || '',
        date: item?.date || new Date().toISOString().slice(0, 10),
        time: item?.time || '09:00',
        room: item?.room || '',
        notes: item?.notes || ''
      });
    } else if (type === 'lesson') {
      setDraft({
        id: item?.id || `lsn_${Date.now()}`,
        classId: item?.classId || defaultClassId,
        title: item?.title || '',
        description: item?.description || '',
        link: item?.link || ''
      });
    } else if (type === 'exercise') {
      setDraft({
        id: item?.id || `exr_${Date.now()}`,
        classId: item?.classId || defaultClassId,
        title: item?.title || '',
        dueDate: item?.dueDate || new Date().toISOString().slice(0, 10),
        instructions: item?.instructions || '',
        link: item?.link || ''
      });
    }
  };

  const closeModal = () => {
    setModalType(null);
    setEditingItem(null);
    setDraft({});
  };

  const handleSaveModal = async (e) => {
    e.preventDefault();
    const isEdit = Boolean(editingItem);

    if (modalType === 'class') {
      const payload = {
        id: draft.id,
        name: String(draft.name || '').trim(),
        level: String(draft.level || '').trim(),
        room: String(draft.room || '').trim(),
        accessCode: String(draft.accessCode || '')
          .trim()
          .toUpperCase()
      };
      if (!payload.name || !payload.accessCode) return;
      await persistItem('classes', 'classes', setClasses, payload, isEdit);
    } else if (modalType === 'exam') {
      const payload = {
        id: draft.id,
        classId: draft.classId || classes[0]?.id || '',
        subject: String(draft.subject || '').trim(),
        type: String(draft.type || '').trim(),
        date: draft.date || '',
        time: draft.time || '',
        room: String(draft.room || '').trim(),
        notes: String(draft.notes || '').trim()
      };
      if (!payload.subject || !payload.classId) return;
      await persistItem('exams', 'exams', setExams, payload, isEdit);
    } else if (modalType === 'lesson') {
      const payload = {
        id: draft.id,
        classId: draft.classId || classes[0]?.id || '',
        title: String(draft.title || '').trim(),
        description: String(draft.description || '').trim(),
        link: sanitizeUrl(draft.link)
      };
      if (!payload.title || !payload.classId) return;
      await persistItem('lessons', 'lessons', setLessons, payload, isEdit);
    } else if (modalType === 'exercise') {
      const payload = {
        id: draft.id,
        classId: draft.classId || classes[0]?.id || '',
        title: String(draft.title || '').trim(),
        dueDate: draft.dueDate || '',
        instructions: String(draft.instructions || '').trim(),
        link: sanitizeUrl(draft.link)
      };
      if (!payload.title || !payload.classId) return;
      await persistItem('exercises', 'exercises', setExercises, payload, isEdit);
    }

    showToast(t.savedSuccess);
    closeModal();
  };

  const availableLevels = LEVELS_BY_LANG[lang] || LEVELS_BY_LANG.ar;
  const classesForSelectedLevel = formLevel
    ? classes.filter((c) => c.level === formLevel)
    : [];

  if (!profile) {
    return (
      <div
        dir={isRTL ? 'rtl' : 'ltr'}
        className="min-h-screen bg-gradient-to-br from-stone-100 via-teal-50/40 to-amber-50/40 text-slate-900 flex flex-col justify-center items-center p-4"
      >
        <div className="w-full max-w-md bg-white/95 backdrop-blur rounded-3xl shadow-xl shadow-slate-900/5 border border-stone-200/80 p-6 sm:p-8">
          <div className="flex items-center justify-between gap-2 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-teal-700 to-emerald-600 text-white flex items-center justify-center shadow-md shadow-teal-700/20">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                {t.appName}
              </h1>
            </div>

            <div className="inline-flex rounded-xl bg-stone-100 p-1 border border-stone-200/70">
              {(['ar', 'fr', 'en'] || []).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => {
                    setLang(code);
                    setFormLevel('');
                    setFormClassId('');
                    setFormError('');
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-extrabold uppercase transition cursor-pointer ${
                    lang === code
                      ? 'bg-teal-700 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-stone-100 border border-stone-200/70 mb-5">
            <button
              type="button"
              onClick={() => {
                setSelectedRole('student');
                setAuthMode('login');
                setFormError('');
              }}
              className={`py-2.5 px-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition cursor-pointer ${
                selectedRole === 'student'
                  ? 'bg-white text-teal-800 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>{t.studentRole}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setSelectedRole('teacher');
                setFormError('');
              }}
              className={`py-2.5 px-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition cursor-pointer ${
                selectedRole === 'teacher'
                  ? 'bg-white text-amber-800 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>{t.teacherRole}</span>
            </button>
          </div>

          {selectedRole === 'teacher' && (
            <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-amber-50/70 border border-amber-200/60 mb-5">
              <button
                type="button"
                onClick={() => {
                  setAuthMode('login');
                  setFormError('');
                }}
                className={`py-2 rounded-lg text-xs font-extrabold transition cursor-pointer ${
                  authMode === 'login'
                    ? 'bg-amber-700 text-white shadow-xs'
                    : 'text-amber-900/75 hover:text-amber-950'
                }`}
              >
                {t.loginTab}
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode('register');
                  setFormError('');
                }}
                className={`py-2 rounded-lg text-xs font-extrabold transition cursor-pointer ${
                  authMode === 'register'
                    ? 'bg-amber-700 text-white shadow-xs'
                    : 'text-amber-900/75 hover:text-amber-950'
                }`}
              >
                {t.registerTab}
              </button>
            </div>
          )}

          <form onSubmit={handleAuthSubmit} className="space-y-4">
            {(selectedRole === 'student' || authMode === 'register') && (
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  {t.nameLabel}
                </label>
                <input
                  type="text"
                  required={authMode === 'register' || selectedRole === 'student'}
                  placeholder={
                    selectedRole === 'student'
                      ? t.namePlaceholderStudent
                      : t.namePlaceholderTeacher
                  }
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-stone-50/60 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-600"
                />
              </div>
            )}

            {selectedRole === 'teacher' && (
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  {t.emailLabel}
                </label>
                <input
                  type="email"
                  required
                  placeholder={t.emailPlaceholder}
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-stone-50/60 text-sm focus:outline-none focus:ring-2 focus:ring-amber-600/30 focus:border-amber-600"
                />
              </div>
            )}

            {selectedRole === 'student' && (
              <>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    {t.levelLabel}
                  </label>
                  <select
                    required
                    value={formLevel}
                    onChange={(e) => {
                      setFormLevel(e.target.value);
                      setFormClassId('');
                      setFormError('');
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-stone-50/60 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-600"
                  >
                    <option value="">{t.selectLevelPlaceholder}</option>
                    {availableLevels.map((lvl) => (
                      <option key={lvl} value={lvl}>
                        {lvl}
                      </option>
                    ))}
                  </select>
                </div>

                {formLevel && (
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      {t.classLabel}
                    </label>
                    {classesForSelectedLevel.length > 0 ? (
                      <select
                        required
                        value={formClassId}
                        onChange={(e) => {
                          setFormClassId(e.target.value);
                          setFormError('');
                        }}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-stone-50/60 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-600"
                      >
                        <option value="">{t.selectClassPlaceholder}</option>
                        {classesForSelectedLevel.map((cls) => (
                          <option key={cls.id} value={cls.id}>
                            {cls.name}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <div className="px-3.5 py-2.5 rounded-xl border border-dashed border-stone-300 bg-stone-50 text-xs font-semibold text-slate-500">
                        {t.noClassesForLevel}
                      </div>
                    )}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    {t.classCodeLabel}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={t.classCodePlaceholder}
                    value={formAccessCode}
                    onChange={(e) => setFormAccessCode(e.target.value.toUpperCase())}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-stone-50/60 text-sm font-mono uppercase tracking-widest focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-600"
                  />
                </div>
              </>
            )}

            {selectedRole === 'teacher' && (
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  {t.passwordLabel}
                </label>
                <input
                  type="password"
                  required
                  placeholder={
                    authMode === 'register'
                      ? t.passwordPlaceholder
                      : t.passwordLoginPlaceholder
                  }
                  value={formAccessCode}
                  onChange={(e) => setFormAccessCode(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-stone-50/60 text-sm font-mono tracking-widest focus:outline-none focus:ring-2 focus:ring-amber-600/30 focus:border-amber-600"
                />
              </div>
            )}

            {formError && (
              <div className="rounded-xl bg-rose-50 border border-rose-200 text-rose-700 px-3.5 py-2.5 text-xs font-bold">
                {formError}
              </div>
            )}

            <button
              type="submit"
              className={`w-full py-3 px-4 rounded-xl text-white font-extrabold text-sm shadow-md transition flex items-center justify-center gap-2 cursor-pointer ${
                selectedRole === 'student'
                  ? 'bg-gradient-to-r from-teal-700 to-emerald-600 hover:from-teal-800 hover:to-emerald-700 shadow-teal-700/20'
                  : 'bg-gradient-to-r from-amber-700 to-orange-600 hover:from-amber-800 hover:to-orange-700 shadow-amber-700/20'
              }`}
            >
              <span>
                {selectedRole === 'student'
                  ? t.enterStudentBtn
                  : authMode === 'register'
                  ? t.enterTeacherRegisterBtn
                  : t.enterTeacherLoginBtn}
              </span>
              <ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
            </button>
          </form>
        </div>
      </div>
    );
  }

  const isTeacher = profile.role === 'teacher';
  const navItems = [
    ...(isTeacher ? [{ id: 'overview', label: t.navOverview, icon: Users }] : []),
    ...(isTeacher ? [{ id: 'classes', label: t.navClasses, icon: GraduationCap }] : []),
    { id: 'exams', label: t.navExams, icon: Calendar },
    { id: 'lessons', label: t.navLessons, icon: FileText },
    { id: 'exercises', label: t.navExercises, icon: CheckSquare }
  ];

  return (
    <div
      dir={isRTL ? 'rtl' : 'ltr'}
      className="min-h-screen bg-stone-50 text-slate-900 flex flex-col"
    >
      <header className="bg-white border-b border-stone-200/80 sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-teal-700 to-emerald-600 text-white flex items-center justify-center shadow-sm">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-base sm:text-lg text-slate-900">
                  {t.appName}
                </span>
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold ${
                    hasFirebaseConfig
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-stone-100 text-slate-600 border border-stone-200'
                  }`}
                >
                  {hasFirebaseConfig ? (
                    <Cloud className="w-3 h-3" />
                  ) : (
                    <HardDrive className="w-3 h-3" />
                  )}
                  {hasFirebaseConfig ? t.cloudBadge : t.localBadge}
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium">
                {profile.name}
                {!isTeacher && profile.className
                  ? ` · ${t.studentClassPrefix} ${profile.className}`
                  : ''}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isTeacher && classes.length > 0 && (
              <select
                value={selectedClassFilter}
                onChange={(e) => setSelectedClassFilter(e.target.value)}
                aria-label={t.teacherClassScopeLabel}
                className="px-3 py-2 rounded-xl border border-stone-200 bg-stone-50 text-xs sm:text-sm font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
              >
                <option value="all">{t.teacherAllClassesOption}</option>
                {classes.map((cls) => (
                  <option key={cls.id} value={cls.id}>
                    {cls.name}
                  </option>
                ))}
              </select>
            )}

            <div className="inline-flex rounded-xl bg-stone-100 p-1 border border-stone-200/70">
              {(['ar', 'fr', 'en'] || []).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`px-2 py-1 rounded-lg text-[11px] font-extrabold uppercase transition cursor-pointer ${
                    lang === code
                      ? 'bg-teal-700 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-rose-200 bg-rose-50/70 text-rose-700 hover:bg-rose-100 text-xs font-bold transition cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{t.logoutBtn}</span>
            </button>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 pb-2.5 flex items-center gap-2 overflow-x-auto">
          {navItems.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition cursor-pointer ${
                  active
                    ? 'bg-teal-700 text-white shadow-xs'
                    : 'bg-stone-100 text-slate-600 hover:bg-stone-200/70 hover:text-slate-900'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 space-y-6">
        {toastMessage && (
          <div className="fixed bottom-5 inset-x-0 mx-auto w-fit z-50 bg-slate-900 text-white px-4 py-2.5 rounded-2xl shadow-lg text-xs sm:text-sm font-bold">
            {toastMessage}
          </div>
        )}

        {isTeacher && activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-white rounded-2xl border border-stone-200/80 p-4 shadow-2xs">
                <p className="text-xs font-bold text-slate-500">{t.statClasses}</p>
                <p className="text-2xl font-extrabold text-teal-800 mt-1">
                  {visibleClasses.length}
                </p>
              </div>
              <div className="bg-white rounded-2xl border border-stone-200/80 p-4 shadow-2xs">
                <p className="text-xs font-bold text-slate-500">{t.statExams}</p>
                <p className="text-2xl font-extrabold text-amber-800 mt-1">
                  {filteredExams.length}
                </p>
              </div>
              <div className="bg-white rounded-2xl border border-stone-200/80 p-4 shadow-2xs">
                <p className="text-xs font-bold text-slate-500">{t.statLessons}</p>
                <p className="text-2xl font-extrabold text-emerald-800 mt-1">
                  {filteredLessons.length}
                </p>
              </div>
              <div className="bg-white rounded-2xl border border-stone-200/80 p-4 shadow-2xs">
                <p className="text-xs font-bold text-slate-500">{t.statExercises}</p>
                <p className="text-2xl font-extrabold text-slate-800 mt-1">
                  {filteredExercises.length}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openModal('class')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs sm:text-sm font-bold shadow-xs cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{t.addClassBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => openModal('exam')}
                disabled={classes.length === 0}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-700 hover:bg-amber-800 disabled:opacity-40 text-white text-xs sm:text-sm font-bold shadow-xs cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{t.addExamBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => openModal('lesson')}
                disabled={classes.length === 0}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-40 text-white text-xs sm:text-sm font-bold shadow-xs cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{t.addLessonBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => openModal('exercise')}
                disabled={classes.length === 0}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-900 disabled:opacity-40 text-white text-xs sm:text-sm font-bold shadow-xs cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{t.addExerciseBtn}</span>
              </button>
            </div>
          </div>
        )}

        {isTeacher && activeTab === 'classes' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-extrabold text-slate-900">{t.navClasses}</h2>
              <button
                type="button"
                onClick={() => openModal('class')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs sm:text-sm font-bold cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{t.addClassBtn}</span>
              </button>
            </div>

            {visibleClasses.length === 0 ? (
              <div className="bg-white rounded-2xl border border-stone-200 p-8 text-center">
                <p className="font-extrabold text-slate-800">{t.emptyClassesTitle}</p>
                <p className="text-xs text-slate-500 mt-1">{t.emptyClassesDesc}</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {visibleClasses.map((cls) => (
                  <div
                    key={cls.id}
                    className="bg-white rounded-2xl border border-stone-200/80 p-5 shadow-2xs flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-extrabold text-base text-slate-900">
                            {cls.name}
                          </h3>
                          <p className="text-xs font-medium text-slate-500 mt-0.5">
                            {cls.level}
                          </p>
                        </div>
                        {cls.room && (
                          <span className="px-2.5 py-1 rounded-lg bg-stone-100 text-slate-700 text-xs font-bold">
                            {cls.room}
                          </span>
                        )}
                      </div>

                      <div className="mt-4 p-3 rounded-xl bg-teal-50/70 border border-teal-200/60 flex items-center justify-between">
                        <div>
                          <p className="text-[11px] font-bold text-teal-800">
                            {t.classCodeCardTitle}
                          </p>
                          <p className="text-sm font-mono font-extrabold text-teal-950 tracking-wider mt-0.5">
                            {cls.accessCode}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => copyToClipboard(cls.accessCode)}
                          className="p-2 rounded-lg bg-white border border-teal-200 text-teal-800 hover:bg-teal-100/60 transition cursor-pointer"
                          title={t.codeCopied}
                        >
                          {copiedCode === cls.accessCode ? (
                            <Check className="w-4 h-4" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-2 border-t border-stone-100">
                      <button
                        type="button"
                        onClick={() => openModal('class', cls)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-slate-700 text-xs font-bold cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>{t.editBtn}</span>
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await removeItem('classes', 'classes', setClasses, cls.id);
                          showToast(t.deletedSuccess);
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>{t.deleteBtn}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab !== 'overview' && activeTab !== 'classes' && (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative flex-1 min-w-[210px] max-w-md">
              <Search
                className={`w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 ${
                  isRTL ? 'right-3.5' : 'left-3.5'
                }`}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className={`w-full py-2 rounded-xl border border-stone-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-600/20 ${
                  isRTL ? 'pr-10 pl-3.5' : 'pl-10 pr-3.5'
                }`}
              />
            </div>

            {isTeacher && (
              <button
                type="button"
                disabled={classes.length === 0}
                onClick={() =>
                  openModal(
                    activeTab === 'exams'
                      ? 'exam'
                      : activeTab === 'lessons'
                      ? 'lesson'
                      : 'exercise'
                  )
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 disabled:opacity-40 text-white text-xs sm:text-sm font-bold cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>
                  {activeTab === 'exams'
                    ? t.addExamBtn
                    : activeTab === 'lessons'
                    ? t.addLessonBtn
                    : t.addExerciseBtn}
                </span>
              </button>
            )}
          </div>
        )}

        {activeTab === 'exams' && (
          <div className="space-y-4">
            {filteredExams.length === 0 ? (
              <div className="bg-white rounded-2xl border border-stone-200 p-8 text-center">
                <p className="font-extrabold text-slate-800">{t.emptyExamsTitle}</p>
                <p className="text-xs text-slate-500 mt-1">{t.emptyExamsDesc}</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredExams.map((exam) => {
                  const badge = getDaysBadge(exam.date);
                  return (
                    <div
                      key={exam.id}
                      className="bg-white rounded-2xl border border-stone-200/80 p-5 shadow-2xs flex flex-col justify-between gap-3"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-extrabold text-teal-800 bg-teal-50 px-2.5 py-1 rounded-lg">
                            {getClassName(exam.classId)}
                          </span>
                          {badge && (
                            <span
                              className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${badge.cls}`}
                            >
                              {badge.label}
                            </span>
                          )}
                        </div>
                        <h3 className="font-extrabold text-base text-slate-900">
                          {exam.subject}
                        </h3>
                        <p className="text-xs text-slate-600 font-medium">
                          {[exam.type, exam.date, exam.time, exam.room]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                        {exam.notes && (
                          <p className="text-xs text-slate-500 pt-1">{exam.notes}</p>
                        )}
                      </div>

                      {isTeacher && (
                        <div className="flex items-center justify-end gap-2 pt-2 border-t border-stone-100">
                          <button
                            type="button"
                            onClick={() => openModal('exam', exam)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-slate-700 text-xs font-bold cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>{t.editBtn}</span>
                          </button>
                          <button
                            type="button"
                            onClick={async () => {
                              await removeItem('exams', 'exams', setExams, exam.id);
                              showToast(t.deletedSuccess);
                            }}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>{t.deleteBtn}</span>
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === 'lessons' && (
          <div className="space-y-4">
            {filteredLessons.length === 0 ? (
              <div className="bg-white rounded-2xl border border-stone-200 p-8 text-center">
                <p className="font-extrabold text-slate-800">{t.emptyLessonsTitle}</p>
                <p className="text-xs text-slate-500 mt-1">{t.emptyLessonsDesc}</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredLessons.map((lesson) => (
                  <div
                    key={lesson.id}
                    className="bg-white rounded-2xl border border-stone-200/80 p-5 shadow-2xs flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2">
                      <span className="inline-block text-xs font-extrabold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg">
                        {getClassName(lesson.classId)}
                      </span>
                      <h3 className="font-extrabold text-base text-slate-900">
                        {lesson.title}
                      </h3>
                      {lesson.description && (
                        <p className="text-xs sm:text-sm text-slate-600 whitespace-pre-line">
                          {lesson.description}
                        </p>
                      )}
                      {lesson.link && (
                        <a
                          href={lesson.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 hover:underline pt-1"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>{t.openLinkBtn}</span>
                        </a>
                      )}
                    </div>

                    {isTeacher && (
                      <div className="flex items-center justify-end gap-2 pt-2 border-t border-stone-100">
                        <button
                          type="button"
                          onClick={() => openModal('lesson', lesson)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-slate-700 text-xs font-bold cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>{t.editBtn}</span>
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            await removeItem('lessons', 'lessons', setLessons, lesson.id);
                            showToast(t.deletedSuccess);
                          }}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>{t.deleteBtn}</span>
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'exercises' && (
          <div className="space-y-4">
            {filteredExercises.length === 0 ? (
              <div className="bg-white rounded-2xl border border-stone-200 p-8 text-center">
                <p className="font-extrabold text-slate-800">{t.emptyExercisesTitle}</p>
                <p className="text-xs text-slate-500 mt-1">{t.emptyExercisesDesc}</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredExercises.map((exr) => (
                  <div
                    key={exr.id}
                    className="bg-white rounded-2xl border border-stone-200/80 p-5 shadow-2xs flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold text-slate-800 bg-stone-100 px-2.5 py-1 rounded-lg">
                          {getClassName(exr.classId)}
                        </span>
                        {exr.dueDate && (
                          <span className="text-xs font-bold text-amber-800 bg-amber-50 px-2.5 py-1 rounded-lg">
                            {exr.dueDate}
                          </span>
                        )}
                      </div>
                      <h3 className="font-extrabold text-base text-slate-900">
                        {exr.title}
                      </h3>
                      {exr.instructions && (
                        <p className="text-xs sm:text-sm text-slate-600 whitespace-pre-line">
                          {exr.instructions}
                        </p>
                      )}
                      {exr.link && (
                        <a
                          href={exr.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 hover:underline pt-1"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>{t.openLinkBtn}</span>
                        </a>
                      )}
                    </div>

                    {isTeacher && (
                      <div className="flex items-center justify-end gap-2 pt-2 border-t border-stone-100">
                        <button
                          type="button"
                          onClick={() => openModal('exercise', exr)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-slate-700 text-xs font-bold cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>{t.editBtn}</span>
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            await removeItem(
                              'exercises',
                              'exercises',
                              setExercises,
                              exr.id
                            );
                            showToast(t.deletedSuccess);
                          }}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>{t.deleteBtn}</span>
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {modalType && (
        <div className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white rounded-3xl border border-stone-200 shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-base text-slate-900">
                {modalType === 'class'
                  ? t.addClassBtn
                  : modalType === 'exam'
                  ? t.addExamBtn
                  : modalType === 'lesson'
                  ? t.addLessonBtn
                  : t.addExerciseBtn}
              </h3>
              <button
                type="button"
                onClick={closeModal}
                className="p-1.5 rounded-xl text-slate-500 hover:bg-stone-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveModal} className="space-y-3">
              {modalType === 'class' && (
                <>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t.classNameLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={draft.name || ''}
                      onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t.classLevelLabel}
                    </label>
                    <select
                      value={draft.level || ''}
                      onChange={(e) => setDraft({ ...draft, level: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm bg-white"
                    >
                      {availableLevels.map((lvl) => (
                        <option key={lvl} value={lvl}>
                          {lvl}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        {t.classRoomLabel}
                      </label>
                      <input
                        type="text"
                        value={draft.room || ''}
                        onChange={(e) => setDraft({ ...draft, room: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        {t.classAccessCodeLabel}
                      </label>
                      <input
                        type="text"
                        required
                        value={draft.accessCode || ''}
                        onChange={(e) =>
                          setDraft({ ...draft, accessCode: e.target.value.toUpperCase() })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm font-mono uppercase"
                      />
                    </div>
                  </div>
                </>
              )}

              {modalType !== 'class' && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.classLabel}
                  </label>
                  <select
                    required
                    value={draft.classId || ''}
                    onChange={(e) => setDraft({ ...draft, classId: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm bg-white"
                  >
                    {classes.map((cls) => (
                      <option key={cls.id} value={cls.id}>
                        {cls.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {modalType === 'exam' && (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        {t.examSubjectLabel}
                      </label>
                      <input
                        type="text"
                        required
                        value={draft.subject || ''}
                        onChange={(e) => setDraft({ ...draft, subject: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        {t.examTypeLabel}
                      </label>
                      <input
                        type="text"
                        value={draft.type || ''}
                        onChange={(e) => setDraft({ ...draft, type: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        {t.examDateLabel}
                      </label>
                      <input
                        type="date"
                        value={draft.date || ''}
                        onChange={(e) => setDraft({ ...draft, date: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        {t.examTimeLabel}
                      </label>
                      <input
                        type="time"
                        value={draft.time || ''}
                        onChange={(e) => setDraft({ ...draft, time: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        {t.examRoomLabel}
                      </label>
                      <input
                        type="text"
                        value={draft.room || ''}
                        onChange={(e) => setDraft({ ...draft, room: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t.examNotesLabel}
                    </label>
                    <textarea
                      rows={2}
                      value={draft.notes || ''}
                      onChange={(e) => setDraft({ ...draft, notes: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm"
                    />
                  </div>
                </>
              )}

              {modalType === 'lesson' && (
                <>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t.lessonTitleLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={draft.title || ''}
                      onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t.lessonDescLabel}
                    </label>
                    <textarea
                      rows={3}
                      value={draft.description || ''}
                      onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t.lessonLinkLabel}
                    </label>
                    <input
                      type="url"
                      value={draft.link || ''}
                      onChange={(e) => setDraft({ ...draft, link: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm"
                    />
                  </div>
                </>
              )}

              {modalType === 'exercise' && (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        {t.exerciseTitleLabel}
                      </label>
                      <input
                        type="text"
                        required
                        value={draft.title || ''}
                        onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        {t.exerciseDueLabel}
                      </label>
                      <input
                        type="date"
                        value={draft.dueDate || ''}
                        onChange={(e) => setDraft({ ...draft, dueDate: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t.exerciseInstructionsLabel}
                    </label>
                    <textarea
                      rows={3}
                      value={draft.instructions || ''}
                      onChange={(e) =>
                        setDraft({ ...draft, instructions: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t.exerciseLinkLabel}
                    </label>
                    <input
                      type="url"
                      value={draft.link || ''}
                      onChange={(e) => setDraft({ ...draft, link: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm"
                    />
                  </div>
                </>
              )}

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2 rounded-xl border border-stone-200 text-xs font-bold text-slate-700 hover:bg-stone-50 cursor-pointer"
                >
                  {t.cancelBtn}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold cursor-pointer"
                >
                  {t.saveBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
