
import React from 'react';
import { GameType, LevelConfig } from './types';

export const FAMILY_MEMBERS = [
  { name: { ar: 'فيصل', en: 'Faisal' }, age: 6, icon: '👦' },
  { name: { ar: 'يزن', en: 'Yazan' }, age: 5, icon: '👦' },
  { name: { ar: 'بخيت', en: 'Bakhit' }, age: 4, icon: '👦' },
  { name: { ar: 'بيان', en: 'Bayan' }, age: 3, icon: '👧' },
  { name: { ar: 'ماما منوه', en: 'Mama Monwah' }, age: 30, icon: '👩' },
  { name: { ar: 'بابا عبدالسلام', en: 'Baba Abdulsalam' }, age: 34, icon: '👨' },
  { name: { ar: 'سميرة', en: 'Samira' }, age: 39, icon: '👩' },
  { name: { ar: 'ماما عيدة', en: 'Mama Ayda' }, age: 60, icon: '👵' },
  { name: { ar: 'بابا محمد', en: 'Baba Mohammed' }, age: 68, icon: '👴' },
  { name: { ar: 'يحيى', en: 'Yahya' }, age: 25, icon: '👨' },
  { name: { ar: 'زياد', en: 'Ziyad' }, age: 16, icon: '👦' },
  { name: { ar: 'مريم', en: 'Maryam' }, age: 22, icon: '👩' },
  { name: { ar: 'ماما سلمى', en: 'Mama Salma' }, age: 58, icon: '👵' },
  { name: { ar: 'بابا عبدالله', en: 'Baba Abdullah' }, age: 65, icon: '👴' },
];

export const LEVELS: LevelConfig[] = [
  {
    id: 'l1',
    title: { en: 'Counting Fun', ar: 'مرح الأرقام' },
    type: GameType.COUNTING,
    icon: '🔢',
    color: 'bg-yellow-400',
    description: { en: 'Learn numbers 1 to 100', ar: 'تعلم الأرقام حتى ١٠٠' }
  },
  {
    id: 'l2',
    title: { en: 'Super Addition', ar: 'الجمع الخارق' },
    type: GameType.ADDITION,
    icon: '➕',
    color: 'bg-green-400',
    description: { en: 'Add numbers up to 20', ar: 'جمع الأعداد حتى ٢٠' }
  },
  {
    id: 'l3',
    title: { en: 'Subtract Heroes', ar: 'أبطال الطرح' },
    type: GameType.SUBTRACTION,
    icon: '➖',
    color: 'bg-red-400',
    description: { en: 'Subtract within 20', ar: 'طرح الأعداد ضمن ٢٠' }
  },
  {
    id: 'l4',
    title: { en: 'Which is Bigger?', ar: 'أيهما أكبر؟' },
    type: GameType.COMPARISON,
    icon: '⚖️',
    color: 'bg-blue-400',
    description: { en: 'Compare ages and amounts', ar: 'مقارنة الأعمار والكميات' }
  },
  {
    id: 'l5',
    title: { en: 'Shape Shifters', ar: 'مغامرة الأشكال' },
    type: GameType.SHAPES,
    icon: '📐',
    color: 'bg-purple-400',
    description: { en: 'Identify circles, squares and more', ar: 'تعرف على الأشكال الهندسية' }
  }
];

export const TRANSLATIONS = {
  en: {
    welcome: "Welcome to MathQuest!",
    selectProfile: "Who's playing today?",
    parentDashboard: "Parent's Corner",
    startLearning: "Start Learning!",
    settings: "Settings",
    back: "Back",
    correct: "Great Job!",
    wrong: "Try again, you can do it!",
    next: "Next Level",
    stars: "Stars Collected",
    progress: "Your Progress",
    difficulty: "Difficulty Level",
    language: "Language",
    logout: "Switch Profile",
    enterParent: "Enter Parent Pin",
    parentChallenge: "Solve this to enter: ",
    whoIsOlder: "Who is older?",
    roundComplete: "Round Complete!",
    score: "Your Score",
    keepGoing: "Keep going, Hero!",
    finish: "Finish",
  },
  ar: {
    welcome: "مرحباً بكم في مغامرة الرياضيات!",
    selectProfile: "من سيلعب اليوم؟",
    parentDashboard: "لوحة تحكم الأهل",
    startLearning: "ابدأ التعلم!",
    settings: "الإعدادات",
    back: "رجوع",
    correct: "عمل رائع!",
    wrong: "حاول مجدداً، أنت تستطيع!",
    next: "المستوى التالي",
    stars: "النجوم المجموعة",
    progress: "تقدمك",
    difficulty: "مستوى الصعوبة",
    language: "اللغة",
    logout: "تبديل الملف الشخصي",
    enterParent: "أدخل رمز الأمان",
    parentChallenge: "حل المسألة للدخول: ",
    whoIsOlder: "من الأكبر سناً؟",
    roundComplete: "اكتملت الجولة!",
    score: "نتيجتك",
    keepGoing: "استمر يا بطل!",
    finish: "إنهاء",
  }
};
