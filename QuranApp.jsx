import React, { useState, useEffect, useRef, useMemo, useContext, createContext } from 'react';

// --- تحميل الخطوط والأنماط ---
const AmiriFontLoader = () => (
  <style>{`
    /* الخط الكوفي لشاشة البداية */
    @import url('https://fonts.googleapis.com/css2?family=El+Messiri:wght@700&display=swap');
    
    /* (تعديل) خط الرقعة للقرآن */
    @import url('https://fonts.googleapis.com/css2?family=Aref+Ruqaa:wght@400;700&display=swap');
    
    /* الخط العادي */
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');
    
    body {
      font-family: 'Inter', sans-serif;
      transition: background-color 0.3s, color 0.3s;
    }
    
    /* --- ثيم Emerald (الأخضر) --- */
    
    /* Light Mode (Default) */
    body:not(.dark) {
      background-color: #f0fdfa; /* emerald-50 */
      color: #064e3b; /* emerald-900 */
    }
    
    /* Dark Mode */
    body.dark {
      background-color: #022c22; /* Darker emerald */
      color: #a7f3d0; /* emerald-200 */
    }
    
    /* (تعديل) استخدام خط الرقعة */
    .font-quran {
      font-family: 'Aref Ruqaa', serif;
    }
    
    .font-kufi {
      font-family: 'El Messiri', sans-serif;
    }
    
    /* --- Card/Surface Colors --- */
    .bg-card {
        background-color: #ffffff;
    }
    .dark .bg-card {
        background-color: #043f30; /* emerald-950 */
    }
    
    .bg-page {
        background-color: #f0fdfa; /* emerald-50 */
    }
    .dark .bg-page {
        background-color: #022c22; /* Darker emerald */
    }
    
    .bg-header {
        background-color: rgba(240, 253, 250, 0.9); /* emerald-50/90 */
    }
    .dark .bg-header {
        background-color: rgba(4, 63, 48, 0.9); /* emerald-950/90 */
    }
    
    .text-title {
        color: #065f46; /* emerald-700 */
    }
    .dark .text-title {
        color: #6ee7b7; /* emerald-300 */
    }
    
    .text-body {
        color: #064e3b; /* emerald-900 */
    }
    .dark .text-body {
        color: #d1fae5; /* emerald-100 */
    }
    
    .text-subtle {
        color: #4b5563; /* gray-600 */
    }
    .dark .text-subtle {
        color: #9ca3af; /* gray-400 */
    }
    
    .text-ayah {
        color: #111827; /* gray-900 */
    }
    .dark .text-ayah {
        color: #f0fdfa; /* emerald-50 */
    }
    
    .text-ayah-playing {
        color: #064e3b; /* emerald-900 */
    }
    .dark .text-ayah-playing {
         color: #a7f3d0; /* emerald-200 */
    }
    
    .bg-ayah-hover:hover {
        background-color: #f9fafb; /* gray-50 */
    }
    .dark .bg-ayah-hover:hover {
        background-color: #011f17; /* Darkest */
    }
    
    .bg-ayah-playing {
        background-color: #ecfdf5; /* emerald-50 */
        box-shadow: 0 1px 2px 0 rgba(0,0,0,0.05);
    }
    .dark .bg-ayah-playing {
        background-color: #065f46; /* emerald-700 */
    }
    
    .border-color {
        border-color: #e5e7eb; /* gray-200 */
    }
    .dark .border-color {
        border-color: #065f46; /* emerald-700 */
    }
    
    .border-color-light {
        border-color: #d1fae5; /* emerald-100 */
    }
    .dark .border-color-light {
        border-color: #065f46; /* emerald-700 */
    }
    
    .shadow-color {
         box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);
    }
    .dark .shadow-color {
         box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.4), 0 2px 4px -2px rgba(0, 0, 0, 0.4);
    }
    
    .tab-active {
        color: #059669; /* emerald-600 */
    }
    .dark .tab-active {
        color: #a7f3d0; /* emerald-200 */
    }
    
    .tab-inactive {
        color: #6b7280; /* gray-500 */
    }
    .dark .tab-inactive {
        color: #9ca3af; /* gray-400 */
    }
    
    /* (تعديل) خلفية السبلاش */
    .splash-bg {
        background-color: #f0fdfa; /* emerald-50 (أخضر فاتح) */
        color: #064e3b; /* emerald-900 (نص داكن) */
    }
    .dark .splash-bg {
        background-color: #022c22; /* Darker emerald */
        color: #a7f3d0; /* emerald-200 */
    }

    /* --- أنيميشن السبلاش --- */
    
    /* (تعديل) استخدام صورة الهلال بدلاً من الرسم */
    .splash-icon-container {
        width: 150px;
        height: 150px;
        margin-top: 1rem;
        animation: fade-in-scale 2s ease-out;
    }
    
    .splash-icon-container img {
        width: 100%;
        height: 100%;
        object-fit: contain;
    }
    
    @keyframes fade-in-scale {
        from { opacity: 0; transform: scale(0.8); }
        to { opacity: 1; transform: scale(1); }
    }
    
    .splash-title {
        animation: fade-in-down 1s ease-out;
    }
    .splash-subtitle {
         animation: fade-in-up 1s 0.5s ease-out both;
    }
    .splash-footer {
         animation: fade-in-up 1s 1s ease-out both;
    }
    
    @keyframes fade-in-down {
        from { opacity: 0; transform: translateY(-10px); }
        to { opacity: 1; transform: translateY(0); }
    }
    @keyframes fade-in-up {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
    }
    
    /* --- (جديد) شريط تمرير المشغل المخصص --- */
    input[type="range"].audio-slider {
      -webkit-appearance: none;
      width: 100%;
      height: 6px;
      background: #d1fae5; /* emerald-100 */
      border-radius: 5px;
      outline: none;
      cursor: pointer;
    }
    .dark input[type="range"].audio-slider {
       background: #065f46; /* emerald-700 */
    }

    /* Chrome thumb */
    input[type="range"].audio-slider::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      width: 16px;
      height: 16px;
      background: #059669; /* emerald-600 */
      border-radius: 50%;
      cursor: pointer;
    }
    .dark input[type="range"].audio-slider::-webkit-slider-thumb {
       background: #a7f3d0; /* emerald-200 */
    }

    /* Firefox thumb */
    input[type="range"].audio-slider::-moz-range-thumb {
      width: 16px;
      height: 16px;
      background: #059669; /* emerald-600 */
      border-radius: 50%;
      cursor: pointer;
      border: none;
    }
    .dark input[type="range"].audio-slider::-moz-range-thumb {
       background: #a7f3d0; /* emerald-200 */
    }

  `}</style>
);

// --- مكون الأيقونات ---
const PlayIcon = ({ className = "w-6 h-6" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8.168v3.664a1 1 0 001.555.832l3.197-1.832a1 1 0 000-1.664l-3.197-1.832z" clipRule="evenodd" />
  </svg>
);
// (جديد) أيقونة إيقاف
const PauseIcon = ({ className = "w-6 h-6" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 001 1h1a1 1 0 001-1V8a1 1 0 00-1-1H8zm5 0a1 1 0 00-1 1v4a1 1 0 001 1h1a1 1 0 001-1V8a1 1 0 00-1-1h-1z" clipRule="evenodd" />
  </svg>
);
const PlayingIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 20 20">
    <path d="M10 3a1 1 0 011 1v12a1 1 0 11-2 0V4a1 1 0 011-1zM5 9a1 1 0 011 1v4a1 1 0 11-2 0v-4a1 1 0 011-1zm10-2a1 1 0 011 1v8a1 1 0 11-2 0V8a1 1 0 011-1z" />
  </svg>
);
const ArrowRightIcon = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
  </svg>
);
const Spinner = ({ className = "w-10 h-10" }) => (
    <div className="flex justify-center items-center p-10">
        <div className={`${className} border-4 border-emerald-600 border-t-transparent rounded-full animate-spin`}></div>
    </div>
);
const BookIcon = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
);
const CompassIcon = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.25 12A8.25 8.25 0 1112 3.75a8.25 8.25 0 018.25 8.25zM12 21a9 9 0 100-18 9 9 0 000 18z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.5 3.375L12 6l-1.5-2.625" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.5 20.625L12 18l1.5 2.625" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.375 10.5L6 12l-2.625 1.5" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.625 13.5L18 12l2.625-1.5" /></svg>
);
const ClockIcon = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
);
const QiblaPointerIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path d="M12 2L6 22l6-5 6 5L12 2z" fill="#059669" stroke="#064e3b" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);
const SearchIcon = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
);
const SparklesIcon = ({ className }) => ( 
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2 2h4m1-15h4m-2-2v4m6 1h4m-2-2v4m-6 4v4m-2 2h4m7-13l-1-1m-5 5l-1-1m6 0l1-1m-5 5l1-1M3 11l1 1m5-5l1 1m-6 0l-1 1m5-5l-1 1" /></svg>
);
const BookOpenIcon = ({ className }) => ( 
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
);
const XIcon = ({ className }) => ( 
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
);
const SettingsIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
);
const HeartIcon = ({ className, solid = false }) => (
  <svg className={className} fill={solid ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 20.364l-7.682-7.682a4.5 4.5 0 010-6.364z" />
  </svg>
);
const ShareIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8m-4-6l-4-4-4 4m4-4v12" /></svg>
);
const BookmarkIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" /></svg>
);
const MoonIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
);
const SunIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M12 12a4 4 0 110-8 4 4 0 010 8z" /></svg>
);
const LibraryIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" /></svg>
);
const WorshipIcon = ({ className }) => ( // (Mosque icon)
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2 21h20M7 21V7l5-5 5 5v14m-8 0h6m-3-4v4" /></svg>
);
const TasbihIcon = ({ className }) => ( // (Counter icon)
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.023A8.003 8.003 0 009 5c-4.418 0-8 3.582-8 8s3.582 8 8 8 8-3.582 8-8c0-1.12-.227-2.18-.636-3.14M15 4.023A8.003 8.003 0 0115 5c4.418 0 8 3.582 8 8s-3.582 8-8 8-8-3.582-8-8c0-1.12.227-2.18.636-3.14M16 8.016a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
);
const ResetIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2.082a8.25 8.25 0 01-15.898 2.343A8.25 8.25 0 0110.5 3.5M4 11h5V6" /></svg>
);

// --- (جديد) دالة تنسيق الوقت ---
const formatTime = (seconds) => {
  const sec = Math.floor(seconds % 60);
  const min = Math.floor(seconds / 60);
  return `${min < 10 ? '0' : ''}${min}:${sec < 10 ? '0' : ''}${sec}`;
};


// --- قائمة القراء (ثابتة) ---
const RECITERS_LIST = [
    { id: 'ar.alafasy', name: 'مشاري العفاسي' },
    { id: 'ar.husary', name: 'محمود خليل الحصري' },
    { id: 'ar.sudais', name: 'عبدالرحمن السديس' },
    { id: 'ar.minshawi', name: 'محمد صديق المنشاوي' },
    { id: 'ar.abdulbasitmurattal', name: 'عبد الباسط (مرتل)' },
    // (جديد) إضافة قراء
    { id: 'ar.abdulbasitmajwad', name: 'عبد الباسط (مجود)' },
    { id: 'ar.shuraim', name: 'سعود الشريم' },
    { id: 'ar.ahmedajamy', name: 'أحمد بن علي العجمي' },
    { id: 'ar.husarymujawwad', name: 'الحصري (مجود)' },
    { id: 'ar.saoodshuraym', name: 'سعود الشريم (آخر)' },
];
// طرق حساب المواقيت
const PRAYER_METHODS = [
    { id: 1, name: "جامعة العلوم الإسلامية، كراتشي" },
    { id: 2, name: "الجمعية الإسلامية لأمريكا الشمالية (ISNA)" },
    { id: 3, name: "رابطة العالم الإسلامي" },
    { id: 4, name: "جامعة أم القرى، مكة المكرمة" },
    { id: 5, name: "الهيئة المصرية العامة للمساحة" },
];
// (جديد) قائمة الترجمات
const TRANSLATIONS_LIST = [
    { id: 'none', name: 'إيقاف الترجمة' },
    { id: 'en.sahih', name: 'الإنجليزية (Sahih International)' },
    { id: 'fr.quraish', name: 'الفرنسية (Quraish)' },
    { id: 'es.cortes', name: 'الإسبانية (Cortes)' },
    { id: 'de.aburida', name: 'الألمانية (Abu Rida)' },
];

// ===========================================
// --- (جديد) إدارة الإعدادات (Context) ---
// ===========================================
const SettingsContext = createContext();

const SettingsProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    try { return localStorage.getItem('isDarkMode') === 'true' } catch (e) { return false }
  });
  const [fontSize, setFontSize] = useState(() => {
    try { return parseInt(localStorage.getItem('fontSize'), 10) || 28 } catch (e) { return 28 } // 28px
  });
  const [defaultReciter, setDefaultReciter] = useState(() => {
    try { return localStorage.getItem('defaultReciter') || RECITERS_LIST[0].id } catch (e) { return RECITERS_LIST[0].id }
  });
  const [prayerMethod, setPrayerMethod] = useState(() => {
    try { return parseInt(localStorage.getItem('prayerMethod'), 10) || 2 } catch (e) { return 2 } // ISNA
  });
  // (جديد) حالة الترجمة
  const [translation, setTranslation] = useState(() => {
    try { return localStorage.getItem('translation') || 'none' } catch (e) { return 'none' }
  });
  // (جديد) حالة إذن التنبيهات
  const [notificationPermission, setNotificationPermission] = useState(() => {
    try { return localStorage.getItem('notificationPermission') || 'default' } catch (e) { return 'default' }
  });
  
  // تطبيق الوضع الليلي على <html>
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('isDarkMode', 'true');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('isDarkMode', 'false');
    }
  }, [isDarkMode]);
  
  // حفظ باقي الإعدادات
  const saveSetting = (setter, key, value) => {
    setter(value);
    try { localStorage.setItem(key, value) } catch (e) { console.warn(`Failed to save setting: ${key}`, e) }
  };
  
  const value = {
    isDarkMode, setIsDarkMode,
    fontSize, setFontSize: (val) => saveSetting(setFontSize, 'fontSize', val),
    defaultReciter, setDefaultReciter: (val) => saveSetting(setDefaultReciter, 'defaultReciter', val),
    prayerMethod, setPrayerMethod: (val) => saveSetting(setPrayerMethod, 'prayerMethod', val),
    translation, setTranslation: (val) => saveSetting(setTranslation, 'translation', val), // (جديد)
    notificationPermission, setNotificationPermission: (val) => saveSetting(setNotificationPermission, 'notificationPermission', val), // (جديد)
  };
  
  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
};
const useSettings = () => useContext(SettingsContext);

// ===========================================
// --- (جديد) إدارة المحفوظات (Context) ---
// ===========================================
const BookmarkContext = createContext();

const BookmarkProvider = ({ children }) => {
  const [lastRead, setLastRead] = useState(() => {
    try { return JSON.parse(localStorage.getItem('lastRead')) } catch (e) { return null }
  }); // { surahId, ayahNumber, surahName, ayahInSurah }
  
  const [bookmarks, setBookmarks] = useState(() => {
    try { return JSON.parse(localStorage.getItem('bookmarks')) || [] } catch (e) { return [] }
  }); // [ { ayahGlobalNumber, text, surahName, ayahInSurah } ]

  const saveLastRead = (data) => {
    setLastRead(data);
    try { localStorage.setItem('lastRead', JSON.stringify(data)) } catch(e) {}
  };
  
  const addBookmark = (ayahData) => {
    setBookmarks(prev => {
        const newBookmarks = [ayahData, ...prev];
        try { localStorage.setItem('bookmarks', JSON.stringify(newBookmarks)) } catch(e) {}
        return newBookmarks;
    });
  };
  
  const removeBookmark = (ayahGlobalNumber) => {
    setBookmarks(prev => {
        const newBookmarks = prev.filter(b => b.ayahGlobalNumber !== ayahGlobalNumber);
        try { localStorage.setItem('bookmarks', JSON.stringify(newBookmarks)) } catch(e) {}
        return newBookmarks;
    });
  };
  
  const isBookmarked = (ayahGlobalNumber) => {
    return bookmarks.some(b => b.ayahGlobalNumber === ayahGlobalNumber);
  };
  
  const value = {
    lastRead, saveLastRead,
    bookmarks, addBookmark, removeBookmark, isBookmarked
  };
  
  return (
    <BookmarkContext.Provider value={value}>
      {children}
    </BookmarkContext.Provider>
  );
};
const useBookmarks = () => useContext(BookmarkContext);


// ===========================================
// --- (جديد) مكون أنيميشن السبلاش (استخدام الصورة) ---
// ===========================================
const SplashAnimation = () => (
  <div className="splash-icon-container">
    {/* استخدام الصورة التي رفعها المستخدم */}
    <img src="pngwing.com.png" alt="Quran Icon" />
  </div>
);


// ===========================================
// --- شاشة البداية (Splash Screen) ---
// ===========================================
const SplashScreen = ({ onPrivacyClick }) => (
    <div className="flex flex-col h-screen splash-bg">
        <div className="flex-1 flex flex-col justify-center items-center">
            <h1 className="text-6xl font-kufi mb-4 text-center px-4 splash-title">
                القرآن الكريم
            </h1>
            
            {/* --- (جديد) صورة الهلال والمسجد --- */}
            <SplashAnimation />
            
            <p className="text-xl mt-8 text-center px-4 font-quran splash-subtitle">
              ﴿ إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ ﴾
            </p>
        </div>
        
        {/* --- (جديد) الحقوق والمطور --- */}
        <footer className="p-6 text-center text-xs splash-footer">
            <p className="mb-2">
                &copy; حقوق الطبع والنشر 2025
            </p>
            <p className="text-emerald-700 dark:text-emerald-300 font-semibold mb-2">
                Dev: Ali | Lol
            </p>
            <button onClick={onPrivacyClick} className="underline opacity-70 hover:opacity-100">
                سياسة الخصوصية
            </button>
        </footer>
    </div>
);

// ===========================================
// --- (جديد) نافذة سياسة الخصوصية (Modal) ---
// ===========================================
const PrivacyPolicyModal = ({ onClose }) => (
    <div className="fixed inset-0 bg-black/60 z-30 flex justify-center items-center p-4 backdrop-blur-sm">
      <div className="bg-card rounded-2xl shadow-xl max-w-2xl w-full max-h-[80vh] overflow-y-auto p-6 md:p-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-2xl font-bold font-quran text-title">سياسة الخصوصية</h3>
          <button onClick={onClose} className="text-subtle hover:text-red-600">
            <XIcon className="w-7 h-7" />
          </button>
        </div>
        <div className="space-y-4 text-right text-body">
          <p>أهلاً بك في تطبيق القرآن الكريم.</p>
          <p>نحن نحترم خصوصيتك. هذا التطبيق لا يجمع أي بيانات شخصية تعريفية منك.</p>
          <h4 className="font-bold text-lg">المعلومات التي نستخدمها</h4>
          <ul className="list-disc list-outside mr-6 space-y-2">
            <li><strong>تحديد الموقع (اختياري):</strong> نطلب إذن تحديد موقعك الجغرافي لغرض وحيد وهو حساب مواقيت الصلاة واتجاه القبلة بدقة. لا يتم تخزين هذا الموقع على خوادمنا ولا تتم مشاركته مع أي طرف ثالث.</li>
            <li><strong>التخزين المحلي:</strong> نقوم بتخزين إعداداتك (مثل الوضع الليلي، حجم الخط، القارئ المفضل) ومحفوظاتك (مثل آخر قراءة والمفضلة) على جهازك المحلي فقط باستخدام (localStorage) لضمان راحتك عند العودة للتطبيق. هذه البيانات لا تترك جهازك.</li>
            <li><strong>التنبيهات (اختياري):</strong> نطلب إذن إرسال إشعارات لغرض وحيد وهو تنبيهك بدخول مواقيت الصلاة.</li>
          </ul>
           <h4 className="font-bold text-lg">الاتصال بالإنترنت</h4>
           <p>يتطلب التطبيق الاتصال بالإنترنت لجلب نصوص القرآن، والتفاسير، والملفات الصوتية، ومواقيت الصلاة من خوادم خارجية موثوقة (API). نحن لا نسجل أي معلومات عن هذا الاتصال.</p>
          <p>باستخدامك للتطبيق، فأنت توافق على هذه السياسة البسيطة والواضحة.</p>
        </div>
      </div>
    </div>
);


// ===========================================
// --- مكون نافذة التفسير (Modal) ---
// ===========================================
const TafsirModal = ({ tafsirData, onClose }) => {
  if (!tafsirData) return null;
  return (
    <div className="fixed inset-0 bg-black/60 z-30 flex justify-center items-center p-4 backdrop-blur-sm">
      <div className="bg-card rounded-2xl shadow-xl max-w-2xl w-full max-h-[80vh] overflow-y-auto p-6 md:p-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-2xl font-bold font-quran text-title">التفسير الميسر</h3>
          <button onClick={onClose} className="text-subtle hover:text-red-600">
            <XIcon className="w-7 h-7" />
          </button>
        </div>
        <div className="space-y-4 text-right">
          <p className="text-xl md:text-2xl font-quran leading-relaxed p-4 bg-page rounded-lg text-body">
            {tafsirData.ayahText}
          </p>
          <p className="text-lg md:text-xl text-subtle leading-relaxed">
            {tafsirData.tafsirText}
          </p>
        </div>
      </div>
    </div>
  );
};

// ===========================================
// --- (جديد) مكون التبويبات الداخلية ---
// ===========================================
const SubTabs = ({ tabs, activeTab, onTabClick }) => (
  <div className="flex justify-center gap-1 mb-6 overflow-x-auto p-1">
    {tabs.map(tab => (
      <button
        key={tab.id}
        onClick={() => onTabClick(tab.id)}
        className={`px-4 py-2 font-semibold rounded-lg shadow-sm transition-colors whitespace-nowrap ${
          activeTab === tab.id
          ? 'bg-emerald-600 text-white' 
          : 'bg-card text-title'
        }`}
      >
        {tab.title}
      </button>
    ))}
  </div>
);


// ===========================================
// --- مكون صفحة قائمة السور (الفهرس) ---
// ===========================================
const SurahListPage = ({ surahs, isLoading, onSurahSelect, onLastReadClick }) => {
  const [filter, setFilter] = useState('');
  const { lastRead } = useBookmarks();
  
  const filteredSurahs = useMemo(() => {
    if (!filter) return surahs;
    return surahs.filter(surah => 
      surah.name.includes(filter) || 
      surah.englishName.toLowerCase().includes(filter.toLowerCase())
    );
  }, [surahs, filter]);

  return (
    <div className="container max-w-5xl mx-auto p-4 sm:p-6 md:p-8">
      <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-title font-kufi">
              القرآن الكريم
          </h1>
          <p className="text-lg text-emerald-600 mt-2">
              فهرس السور
          </p>
      </header>
      
      {/* --- (جديد) زر آخر قراءة --- */}
      {lastRead && (
        <button
          onClick={onLastReadClick}
          className="w-full p-4 mb-6 bg-emerald-600 text-white rounded-lg shadow-lg hover:bg-emerald-700 transition-all text-right flex justify-between items-center"
        >
          <div>
            <span className="text-sm opacity-80">العودة إلى آخر قراءة:</span>
            <p className="font-bold text-lg">{lastRead.surahName} - آية {lastRead.ayahInSurah}</p>
          </div>
          <ArrowRightIcon className="w-6 h-6 transform rotate-180" />
        </button>
      )}
      
      <div className="mb-6">
        <input
          type="text"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="ابحث عن سورة (مثل: الفاتحة أو Al-Fatiha)"
          className="w-full p-4 border-color bg-card text-body rounded-lg shadow-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
        />
      </div>

      {isLoading ? (
        <Spinner />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSurahs.map(surah => (
            <button
              key={surah.number}
              onClick={() => onSurahSelect(surah.number)}
              className="flex items-center justify-between p-5 bg-card shadow-color rounded-lg hover:shadow-lg hover:bg-emerald-50 dark:hover:bg-opacity-10 transition-all duration-300 text-right"
            >
              <div className="flex items-center">
                <span className="flex items-center justify-center w-12 h-12 ml-4 bg-page text-title font-bold rounded-full">
                  {surah.number}
                </span>
                <div>
                  <h3 className="text-xl font-bold font-quran text-body">{surah.name}</h3>
                  <p className="text-sm text-subtle">{surah.englishName}</p>
                </div>
              </div>
              <div className="text-left">
                <p className="text-sm text-subtle">{surah.revelationType === 'Meccan' ? 'مكية' : 'مدنية'}</p>
                <p className="text-sm text-subtle">{surah.numberOfAyahs} آيات</p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

// ===========================================
// --- (جديد) مكون المشغل المخصص ---
// ===========================================
const CustomAudioPlayer = ({ onEnded }) => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // دالة لتشغيل آية جديدة
  const playAudio = (src) => {
    if (audioRef.current) {
      audioRef.current.src = src;
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(e => {
        console.error("Audio play failed:", e);
        setIsPlaying(false);
      });
    }
  };

  // دالة إيقاف
  const pauseAudio = () => {
    audioRef.current?.pause();
    setIsPlaying(false);
  };
  
  // دالة تبديل التشغيل
  const togglePlayPause = () => {
    if (isPlaying) {
      pauseAudio();
    } else {
      audioRef.current?.play().then(() => setIsPlaying(true));
    }
  };

  // معالجة تحديثات الوقت
  const handleTimeUpdate = () => {
    setCurrentTime(audioRef.current.currentTime);
  };
  
  // معالجة تحميل بيانات الصوت
  const handleLoadedMetadata = () => {
    setDuration(audioRef.current.duration);
  };
  
  // معالجة تحريك شريط التمرير
  const handleSeek = (e) => {
    const time = parseFloat(e.target.value);
    audioRef.current.currentTime = time;
    setCurrentTime(time);
  };
  
  // معالجة انتهاء المقطع
  const handleInternalEnded = () => {
    setIsPlaying(false);
    setCurrentTime(0); // أو duration
    if (onEnded) {
        onEnded(); // استدعاء الدالة الخارجية للتشغيل التلقائي
    }
  };

  // كشف هذا المكون للعنصر الأب (SurahViewPage)
  // لا يمكن استخدام useImperativeHandle هنا بسهولة بدون forwardRef
  // بدلاً من ذلك، سنجعل SurahViewPage يتحكم بالمصدر (src)
  // سنقوم بتعديل هذا...
  
  // **إعادة تصميم:** SurahViewPage سيحتفظ بـ audioRef
  // هذا المكون سيعرض الواجهة فقط
  
  // سنعود للتصميم البسيط: SurahViewPage هو من يتحكم بـ audioRef
  // سنترك الكود كما كان ونضيف المشغل المخصص في SurahViewPage
  
  return null; // هذا المكون لن يُستخدم، سيتم الدمج في SurahViewPage
};


// ===========================================
// --- مكون صفحة عرض السورة ---
// ===========================================
const SurahViewPage = ({ surahId, surahsList, quranTextData, onBack }) => {
  const { fontSize, defaultReciter, translation } = useSettings(); // (جديد) translation
  const { saveLastRead, addBookmark, removeBookmark, isBookmarked } = useBookmarks();
  
  const [surahData, setSurahData] = useState(null); 
  const [surahMeta, setSurahMeta] = useState(null); 
  const [tafsirData, setTafsirData] = useState(null);
  const [translationData, setTranslationData] = useState(null); // (جديد)
  
  const [isSurahLoading, setIsSurahLoading] = useState(true);
  const [selectedReciter, setSelectedReciter] = useState(defaultReciter); 
  const [currentPlayingAyah, setCurrentPlayingAyah] = useState(null);
  const [currentTafsir, setCurrentTafsir] = useState(null);
  const [copySuccess, setCopySuccess] = useState(''); 

  const audioRef = useRef(null); 
  const nextAyahIndexRef = useRef(0);
  const pageTopRef = useRef(null);
  const ayahRefs = useRef([]); 

  // (جديد) حالات المشغل المخصص
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [audioCurrentTime, setAudioCurrentTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);

  // ... (useEffect لجلب البيانات)
  useEffect(() => {
    if (quranTextData && surahsList && surahId) {
      setIsSurahLoading(true);
      const foundSurahText = quranTextData.surahs.find(s => s.number === surahId);
      const foundSurahMeta = surahsList.find(s => s.number === surahId);
      setSurahData(foundSurahText);
      setSurahMeta(foundSurahMeta);
      
      // جلب التفسير
      const tafsirPromise = fetch(`https://api.alquran.cloud/v1/surah/${surahId}/ar.muyassar`)
        .then(res => res.json())
        .then(data => { setTafsirData(data.data); })
        .catch(err => console.error("Failed to fetch tafsir:", err));
        
      // (جديد) جلب الترجمة
      const translationPromise = (translation !== 'none') 
        ? fetch(`https://api.alquran.cloud/v1/surah/${surahId}/${translation}`)
            .then(res => res.json())
            .then(data => { setTranslationData(data.data); })
            .catch(err => console.error("Failed to fetch translation:", err))
        : Promise.resolve();

      // انتظار كلاهما
      Promise.all([tafsirPromise, translationPromise]).finally(() => {
          setIsSurahLoading(false);
          setCurrentPlayingAyah(null);
          setIsAudioPlaying(false);
          nextAyahIndexRef.current = 0;
          pageTopRef.current?.scrollIntoView();
          ayahRefs.current = []; 
      });
    }
  }, [surahId, surahsList, quranTextData, translation]); // (جديد) إضافة translation

  // دالة تشغيل الآية
  const playAyah = (globalAyahNumber, indexInSurahArray) => {
    const audioUrl = `https://cdn.alquran.cloud/media/audio/ayah/${selectedReciter}/${globalAyahNumber}`;
    if (audioRef.current) {
      audioRef.current.src = audioUrl;
      audioRef.current.play().catch(e => console.error("Audio play failed:", e));
      setCurrentPlayingAyah(globalAyahNumber);
      setIsAudioPlaying(true); // (جديد)
      nextAyahIndexRef.current = indexInSurahArray + 1;

      ayahRefs.current[indexInSurahArray]?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
      
      // حفظ آخر قراءة
      const ayah = surahData.ayahs[indexInSurahArray];
      saveLastRead({
          surahId: surahData.number,
          ayahNumber: ayah.number,
          surahName: surahMeta.name,
          ayahInSurah: ayah.numberInSurah
      });
    }
  };

  // --- (جديد) دوال المشغل المخصص ---
  
  // دالة التشغيل التلقائي
  const handleAudioEnded = () => {
    setIsAudioPlaying(false); // (جديد)
    const nextIndex = nextAyahIndexRef.current;
    if (surahData && nextIndex < surahData.ayahs.length) {
      const nextAyah = surahData.ayahs[nextIndex];
      playAyah(nextAyah.number, nextIndex);
    } else {
      setCurrentPlayingAyah(null);
      nextAyahIndexRef.current = 0;
    }
  };
  
  // (جديد) تحديث الوقت
  const handleTimeUpdate = () => {
    if (audioRef.current) {
        setAudioCurrentTime(audioRef.current.currentTime);
    }
  };
  
  // (جديد) تحميل بيانات الصوت
  const handleLoadedMetadata = () => {
    if (audioRef.current) {
        setAudioDuration(audioRef.current.duration);
    }
  };
  
  // (جديد) تحريك شريط التمرير
  const handleSeek = (e) => {
    const time = parseFloat(e.target.value);
    if (audioRef.current) {
        audioRef.current.currentTime = time;
        setAudioCurrentTime(time);
    }
  };
  
  // (جديد) تبديل التشغيل/الإيقاف
  const togglePlayPause = () => {
    if (!audioRef.current) return;
    
    if (isAudioPlaying) {
        audioRef.current.pause();
        setIsAudioPlaying(false);
    } else {
        if (audioRef.current.src) {
            audioRef.current.play().catch(e => console.error("Audio play failed", e));
            setIsAudioPlaying(true);
        } else if (surahData?.ayahs?.length > 0) {
            // إذا لم يتم تشغيل شيء، ابدأ بالأولى
            playAyah(surahData.ayahs[0].number, 0);
        }
    }
  };

  // دالة فتح نافذة التفسير
  const openTafsir = (ayahIndex) => {
    if (!tafsirData || !surahData) return;
    const ayahText = surahData.ayahs[ayahIndex].text;
    const tafsirText = tafsirData.ayahs[ayahIndex].text;
    setCurrentTafsir({ ayahText, tafsirText });
  };
  
  // دالة تبديل المفضلة
  const toggleBookmark = (ayah, ayahIndex) => {
    const ayahData = {
        ayahGlobalNumber: ayah.number,
        text: ayah.text,
        surahName: surahMeta.name,
        ayahInSurah: ayah.numberInSurah
    };
    if (isBookmarked(ayah.number)) {
        removeBookmark(ayah.number);
    } else {
        addBookmark(ayahData);
    }
  };
  
  // دالة المشاركة/النسخ
  const handleShare = (ayah) => {
    const textToShare = `${ayah.text} ( ${surahMeta.name} - ${ayah.numberInSurah} )`;
    if (navigator.share) {
      navigator.share({
        title: `آية من ${surahMeta.name}`,
        text: textToShare,
      }).catch(err => console.error('Share failed', err));
    } else {
      // Fallback to clipboard
      try {
        const ta = document.createElement('textarea');
        ta.value = textToShare;
        ta.style.position = 'fixed'; 
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        
        setCopySuccess(`تم نسخ الآية ${ayah.numberInSurah}`);
        setTimeout(() => setCopySuccess(''), 2000);
      } catch (err) {
        console.error('Clipboard copy failed', err);
      }
    }
  };


  return (
    <>
      <TafsirModal tafsirData={currentTafsir} onClose={() => setCurrentTafsir(null)} />
      
      {copySuccess && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 bg-emerald-600 text-white px-4 py-2 rounded-lg shadow-lg z-50">
          {copySuccess}
        </div>
      )}
    
      {/* (جديد) مشغل الصوت (مخفي للتحكم) */}
      <audio 
        ref={audioRef} 
        onEnded={handleAudioEnded}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
      />
      
      <div className="container max-w-5xl mx-auto p-4 sm:p-6 md:p-8" ref={pageTopRef}>
        <header className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6 sticky top-0 bg-header backdrop-blur-sm p-4 z-10 rounded-b-lg shadow-sm">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-emerald-600 dark:text-emerald-300 hover:opacity-80 transition-colors w-full md:w-auto justify-center md:justify-start"
          >
            <ArrowRightIcon className="w-5 h-5 transform rotate-180" />
            <span>الرجوع للفهرس</span>
          </button>
          <div className="w-full md:w-auto md:max-w-xs">
            <select 
                id="reciter-select" 
                value={selectedReciter}
                onChange={(e) => setSelectedReciter(e.target.value)}
                className="w-full p-2 border-color bg-card text-body rounded-lg shadow-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
            >
                {RECITERS_LIST.map(reciter => <option key={reciter.id} value={reciter.id}>{reciter.name}</option>)}
            </select>
          </div>
        </header>

        {/* --- (جديد) واجهة المشغل المخصص --- */}
        <div className="bg-card shadow-lg rounded-xl p-4 mb-6 flex items-center gap-4">
            <button
                onClick={togglePlayPause}
                className="flex-shrink-0 w-12 h-12 rounded-full text-emerald-600 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-800 transition-colors"
            >
                {isAudioPlaying ? <PauseIcon className="w-8 h-8 mx-auto" /> : <PlayIcon className="w-8 h-8 mx-auto" />}
            </button>
            <div className="flex-1 flex flex-col justify-center">
                <input
                    type="range"
                    min="0"
                    max={audioDuration || 0}
                    value={audioCurrentTime || 0}
                    onChange={handleSeek}
                    className="audio-slider w-full"
                />
                <div className="flex justify-between text-xs text-subtle mt-1 px-1">
                    <span>{formatTime(audioCurrentTime)}</span>
                    <span>{formatTime(audioDuration)}</span>
                </div>
            </div>
        </div>

        <main className="bg-card shadow-xl rounded-2xl p-6 md:p-10 min-h-[400px]">
            {isSurahLoading ? (
                <Spinner />
            ) : surahData && surahMeta ? (
                <>
                    <h2 className="text-3xl font-bold font-quran text-center text-title mb-6 border-b-2 border-color-light pb-4">
                        {surahMeta.name}
                    </h2>
                    {surahData.number !== 9 && surahData.number !== 1 && (
                        <p className="text-3xl font-quran text-center p-4 mb-4 text-body">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>
                    )}
                    <div className="space-y-6">
                        {surahData.ayahs.map((ayah, index) => {
                            const isPlaying = ayah.number === currentPlayingAyah;
                            const isFav = isBookmarked(ayah.number); 
                            const translationText = translationData?.ayahs[index]?.text; // (جديد)
                            
                            return (
                                <div 
                                    key={ayah.number}
                                    ref={el => ayahRefs.current[index] = el}
                                    className={`p-4 rounded-lg transition-all ${ isPlaying ? 'bg-ayah-playing' : 'bg-ayah-hover' }`}
                                >
                                    <div className="flex flex-col md:flex-row items-start md:items-center gap-3">
                                        {/* --- أزرار التحكم --- */}
                                        <div className="flex gap-2 flex-shrink-0">
                                            <button
                                                onClick={() => playAyah(ayah.number, index)}
                                                title={`تشغيل الآية ${ayah.numberInSurah}`}
                                                className={`flex-shrink-0 w-10 h-10 rounded-full transition-colors ${ isPlaying ? 'text-white bg-emerald-600' : 'text-emerald-600 hover:bg-emerald-100 dark:hover:bg-emerald-800' }`}
                                            >
                                                {isPlaying ? <PlayingIcon className="w-6 h-6 mx-auto" /> : <PlayIcon className="w-6 h-6 mx-auto" />}
                                            </button>
                                            <button
                                                onClick={() => openTafsir(index)}
                                                title="عرض التفسير"
                                                className="flex-shrink-0 w-10 h-10 rounded-full transition-colors text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-800"
                                            >
                                                <BookOpenIcon className="w-6 h-6 mx-auto" />
                                            </button>
                                            <button
                                                onClick={() => toggleBookmark(ayah, index)}
                                                title={isFav ? "إزالة من المفضلة" : "إضافة للمفضلة"}
                                                className={`flex-shrink-0 w-10 h-10 rounded-full transition-colors ${ isFav ? 'text-red-500 bg-red-100 dark:bg-red-900' : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700' }`}
                                            >
                                                <HeartIcon className="w-6 h-6 mx-auto" solid={isFav} />
                                            </button>
                                            <button
                                                onClick={() => handleShare(ayah)}
                                                title="مشاركة الآية"
                                                className="flex-shrink-0 w-10 h-10 rounded-full transition-colors text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700"
                                            >
                                                <ShareIcon className="w-6 h-6 mx-auto" />
                                            </button>
                                        </div>
                                        
                                        {/* --- نص الآية --- */}
                                        <p className={`flex-1 text-right leading-relaxed md:leading-loose font-quran ${ isPlaying ? 'text-ayah-playing' : 'text-ayah' }`}
                                           style={{ fontSize: `${fontSize}px` }}
                                        >
                                            {ayah.text}
                                            <span className={`text-xl text-emerald-600 dark:text-emerald-400 font-sans mx-2 ${ isPlaying ? 'font-bold' : '' }`}>
                                                ({ayah.numberInSurah})
                                            </span>
                                        </p>
                                    </div>
                                    
                                    {/* (جديد) عرض الترجمة */}
                                    {translationText && (
                                        <p className="text-right text-base text-subtle mt-3 p-3 bg-page rounded-md">
                                            {translationText}
                                        </p>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </>
            ) : (
                <p className="text-center text-subtle text-xl pt-16">حدث خطأ أثناء تحميل السورة.</p>
            )}
        </main>
      </div>
    </>
  );
};

// ===========================================
// --- مكون صفحة القرآن (الموجّه الداخلي) ---
// ===========================================
const HomePage = ({ surahsList, quranTextData, isLoadingList }) => {
  const [view, setView] = useState('list'); 
  const [currentSurahId, setCurrentSurahId] = useState(null);
  const { lastRead } = useBookmarks();

  const handleSurahSelect = (surahId) => {
    setCurrentSurahId(surahId);
    setView('surah');
  };
  
  const handleLastReadClick = () => {
    if (lastRead) {
        handleSurahSelect(lastRead.surahId);
    }
  };

  const handleBackToList = () => {
    setView('list');
    setCurrentSurahId(null);
  };

  if (view === 'list') {
    return <SurahListPage 
      surahs={surahsList} 
      isLoading={isLoadingList} 
      onSurahSelect={handleSurahSelect} 
      onLastReadClick={handleLastReadClick}
    />;
  }
  
  if (view === 'surah') {
    return <SurahViewPage 
      surahId={currentSurahId} 
      surahsList={surahsList}
      quranTextData={quranTextData}
      onBack={handleBackToList} 
    />;
  }
  return null;
};

// ===========================================
// --- (جديد) مكون صفحة المكتبة (بحث ومحفوظات) ---
// ===========================================
const LibraryPage = ({ quranTextData, surahsList }) => {
    const [activeTab, setActiveTab] = useState('bookmarks'); // 'bookmarks', 'search'
    
    return (
        <div className="container max-w-5xl mx-auto p-4 sm:p-6 md:p-8">
            <h2 className="text-3xl font-bold font-quran text-center text-title mb-6">
                المكتبة
            </h2>
            <SubTabs
                tabs={[{id: 'bookmarks', title: 'المحفوظات'}, {id: 'search', title: 'البحث'}]}
                activeTab={activeTab}
                onTabClick={setActiveTab}
            />
            
            {activeTab === 'bookmarks' && <BookmarksPage />}
            {activeTab === 'search' && <SearchPage quranTextData={quranTextData} surahsList={surahsList} />}
        </div>
    );
};

// ===========================================
// --- (جديد) مكون صفحة المحفوظات ---
// ===========================================
const BookmarksPage = () => {
    const { bookmarks, lastRead } = useBookmarks();
    
    return (
        <div className="space-y-6">
            {/* آخر قراءة */}
            {lastRead && (
                <div className="bg-card shadow-color rounded-xl p-5">
                   <h3 className="text-xl font-bold text-title mb-3">آخر قراءة</h3>
                   <div className="p-4 bg-page rounded-lg">
                       <p className="text-lg font-quran text-body">{lastRead.surahName} - آية {lastRead.ayahInSurah}</p>
                       <p className="text-sm text-subtle">(للانتقال، اضغط على الزر في صفحة الفهرس)</p>
                   </div>
                </div>
            )}
            
            {/* الآيات المفضلة */}
            <div className="bg-card shadow-color rounded-xl p-5">
                <h3 className="text-xl font-bold text-title mb-3">الآيات المفضلة</h3>
                {bookmarks.length === 0 ? (
                    <p className="text-center text-subtle p-6">لم تقم بإضافة أي آيات للمفضلة. (اضغط على أيقونة القلب بجانب الآية)</p>
                ) : (
                    <div className="space-y-4">
                        {bookmarks.map(ayah => (
                            <div key={ayah.ayahGlobalNumber} className="bg-page rounded-lg p-4">
                                <p className="text-right text-xl leading-relaxed font-quran text-body mb-2">
                                    {ayah.text}
                                </p>
                                <p className="text-left text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                                    {ayah.surahName} - آية {ayah.ayahInSurah}
                                </p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

// ===========================================
// --- مكون صفحة البحث (من المكتبة) ---
// ===========================================
const SearchPage = ({ quranTextData, surahsList }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  const allAyahs = useMemo(() => {
    if (!quranTextData || !surahsList) return [];
    return quranTextData.surahs.flatMap(surah => 
      surah.ayahs.map(ayah => {
        const surahMeta = surahsList.find(s => s.number === surah.number);
        return { ...ayah, surahName: surahMeta ? surahMeta.name : '' };
      })
    );
  }, [quranTextData, surahsList]);

  const handleSearch = () => {
    if (!searchTerm.trim()) { setResults([]); return; }
    setIsSearching(true);
    setTimeout(() => {
      const found = allAyahs.filter(ayah => ayah.text.includes(searchTerm));
      setResults(found);
      setIsSearching(false);
    }, 50);
  };

  return (
    <div>
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="ابحث عن كلمة أو آية..."
          className="w-full p-4 border-color bg-card text-body rounded-lg shadow-sm focus:ring-2 focus:ring-emerald-500"
        />
        <button
          onClick={handleSearch}
          className="px-5 py-3 bg-emerald-600 text-white font-semibold rounded-lg shadow-md hover:bg-emerald-700 transition-colors"
        >
          <SearchIcon className="w-6 h-6" />
        </button>
      </div>

      {isSearching && <Spinner />}

      <div className="space-y-4">
        {!isSearching && results.length === 0 && searchTerm && (
          <p className="text-center text-subtle text-lg pt-10">لم يتم العثور على نتائج.</p>
        )}
        
        {results.map(ayah => (
          <div key={ayah.number} className="bg-card rounded-xl shadow-color p-5">
            <p className="text-right text-xl md:text-2xl leading-relaxed font-quran text-ayah mb-3">
              {ayah.text}
            </p>
            <p className="text-left text-sm font-semibold text-emerald-600 dark:text-emerald-400">
              {ayah.surahName} - آية {ayah.numberInSurah}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

// ===========================================
// --- مكون صفحة القبلة ---
// ===========================================
const QiblaPage = () => {
  const [location, setLocation] = useState(null);
  const [qiblaAngle, setQiblaAngle] = useState(0);
  const [heading, setHeading] = useState(null); 
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const kaabaLat = 21.4225; const kaabaLon = 39.8262;
  const toRadians = (deg) => deg * (Math.PI / 180);
  const toDegrees = (rad) => rad * (180 / Math.PI);
  const calculateQibla = (lat, lon) => {
    const lat1 = toRadians(lat); const lon1 = toRadians(lon);
    const lat2 = toRadians(kaabaLat); const lon2 = toRadians(kaabaLon);
    const dLon = lon2 - lon1;
    const y = Math.sin(dLon) * Math.cos(lat2);
    const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLon);
    let angle = toDegrees(Math.atan2(y, x));
    angle = (angle + 360) % 360;
    setQiblaAngle(angle);
  };

  const handleRequestLocation = () => {
    if (!navigator.geolocation) {
      setError('تحديد الموقع غير مدعوم في هذا المتصفح.');
      return;
    }
    setIsLoading(true);
    setError(null);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setLocation({ latitude, longitude });
        calculateQibla(latitude, longitude);
        setIsLoading(false);
        startCompass();
      },
      (err) => {
        setError('لم نتمكن من تحديد موقعك. يرجى تفعيل خدمة الموقع والموافقة على الطلب.');
        setIsLoading(false);
      }
    );
  };

  const startCompass = () => {
    if (window.DeviceOrientationEvent) {
      if (typeof DeviceOrientationEvent.requestPermission === 'function') {
        DeviceOrientationEvent.requestPermission()
          .then(permissionState => {
            if (permissionState === 'granted') {
              window.addEventListener('deviceorientation', handleOrientation);
            } else {
              setError('يجب السماح بالوصول لحساسات الجهاز لعمل البوصلة.');
            }
          })
          .catch(console.error);
      } else {
        window.addEventListener('deviceorientation', handleOrientation);
      }
    } else {
      setError('جهازك لا يدعم حساس البوصلة.');
    }
  };
  
  const handleOrientation = (event) => {
    const alpha = event.alpha || event.webkitCompassHeading;
    if (alpha) { setHeading(alpha); }
  };

  useEffect(() => {
    return () => { window.removeEventListener('deviceorientation', handleOrientation); };
  }, []);
  
  const pointerRotation = heading !== null ? (qiblaAngle - heading) : 0;

  return (
    <div className="container max-w-5xl mx-auto p-4 sm:p-6 md:p-8 text-center">
      <h2 className="text-3xl font-bold font-quran text-center text-title mb-6">
        اتجاه القبلة
      </h2>
      <div className="bg-card p-6 rounded-2xl shadow-xl min-h-[450px] flex flex-col justify-center items-center">
        {!location && !isLoading && (
          <>
            <p className="text-lg mb-6 text-body">اضغط لتحديد الموقع وبدء البوصلة.</p>
            <button
              onClick={handleRequestLocation}
              className="px-6 py-3 bg-emerald-600 text-white font-semibold rounded-lg shadow-md hover:bg-emerald-700 transition-colors"
            >
              تحديد الموقع
            </button>
          </>
        )}
        {isLoading && <Spinner />}
        {error && <p className="text-red-600 text-lg px-4">{error}</p>}
        {location && !isLoading && (
          <div className="flex flex-col items-center">
            {heading !== null ? (
              <h3 className="text-2xl font-semibold mb-4 text-body">
                قم بتدوير الهاتف حتى يتجه السهم للأمام
              </h3>
            ) : (
              <h3 className="text-xl font-semibold mb-4 text-subtle">
                يتم الآن تفعيل حساس البوصلة...
              </h3>
            )}
            
            <div className="relative w-64 h-64 flex justify-center items-center my-4">
              <CompassIcon className="w-full h-full text-gray-300 dark:text-gray-700" />
              <QiblaPointerIcon 
                className="w-48 h-48 absolute transition-transform duration-300"
                style={{ transform: `rotate(${pointerRotation}deg)` }}
              />
            </div>
            <p className="mt-4 text-sm text-subtle">
              {heading !== null ? `اتجاه الشمال: ${heading.toFixed(0)}°` : 'تأكد من تفعيل حساسات الحركة في متصفحك.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

// ===========================================
// --- (جديد) مكون صفحة العبادات (مواقيت، أذكار، سبحة) ---
// ===========================================
const WorshipPage = () => {
    const [activeTab, setActiveTab] = useState('prayer'); // 'prayer', 'azkar', 'tasbih'
    
    return (
        <div className="container max-w-5xl mx-auto p-4 sm:p-6 md:p-8">
            <h2 className="text-3xl font-bold font-quran text-center text-title mb-6">
                العبادات
            </h2>
            <SubTabs
                tabs={[
                    {id: 'prayer', title: 'المواقيت'},
                    {id: 'azkar', title: 'الأذكار'},
                    {id: 'tasbih', title: 'السبحة'},
                ]}
                activeTab={activeTab}
                onTabClick={setActiveTab}
            />
            
            {activeTab === 'prayer' && <PrayerTimesPage />}
            {activeTab === 'azkar' && <AzkarPage />}
            {activeTab === 'tasbih' && <TasbihPage />}
        </div>
    );
};


// ===========================================
// --- مكون صفحة مواقيت الصلاة (من العبادات) ---
// ===========================================
const PrayerTimesPage = () => {
  const { prayerMethod, notificationPermission } = useSettings(); // (جديد)
  const [location, setLocation] = useState(null);
  const [prayerTimes, setPrayerTimes] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [date, setDate] = useState(new Date());
  const [firedNotifications, setFiredNotifications] = useState({}); // (جديد)

  const prayerNames = {
    Fajr: "الفجر", Sunrise: "الشروق", Dhuhr: "الظهر", Asr: "العصر", Maghrib: "المغرب", Isha: "العشاء",
  };
  
  const fetchPrayerTimes = (lat, lon) => {
    setIsLoading(true);
    setError(null);
    const timestamp = Math.floor(date.getTime() / 1000);
    fetch(`https://api.aladhan.com/v1/timings/${timestamp}?latitude=${lat}&longitude=${lon}&method=${prayerMethod}`)
      .then(res => res.json())
      .then(data => {
        if (data.code === 200) { 
            setPrayerTimes(data.data.timings); 
            setFiredNotifications({}); // (جديد) إعادة تعيين التنبيهات لليوم الجديد
        } 
        else { setError('لم نتمكن من جلب مواقيت الصلاة.'); }
        setIsLoading(false);
      })
      .catch(() => {
        setError('حدث خطأ أثناء الاتصال بالخادم.');
        setIsLoading(false);
      });
  };
  
  // جلب المواقيت عند تغيير طريقة الحساب (إذا كان الموقع محدداً)
  useEffect(() => {
    if (location) {
        fetchPrayerTimes(location.latitude, location.longitude);
    }
  }, [prayerMethod, date, location]); // (تعديل) إضافة location
  
  // (جديد) التأثير الخاص بمدقق التنبيهات
  useEffect(() => {
    if (notificationPermission !== 'granted' || !prayerTimes) {
        return; // لا تفعل شيئاً إذا لم يكن هناك إذن أو مواقيت
    }

    const checkTime = () => {
        const now = new Date();
        const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
        
        for (const [prayerName, prayerTime] of Object.entries(prayerTimes)) {
            if (prayerTime === currentTime && !firedNotifications[prayerName] && prayerNames[prayerName]) {
                // (جديد) إطلاق التنبيه
                new Notification('تنبيه الصلاة', {
                    body: `حان الآن وقت صلاة ${prayerNames[prayerName]}`,
                    icon: 'pngwing.com.png', // استخدام نفس أيقونة السبلاش
                    badge: 'pngwing.com.png'
                });
                // (جديد) تسجيل أنه تم إطلاقه
                setFiredNotifications(prev => ({ ...prev, [prayerName]: true }));
            }
        }
    };
    
    // (جديد) تشغيل المدقق كل دقيقة
    const interval = setInterval(checkTime, 60000); // كل 60 ثانية
    
    // (جديد) تنظيف المؤقت عند إغلاق المكون
    return () => clearInterval(interval);

  }, [prayerTimes, notificationPermission, firedNotifications, prayerNames]); // (تعديل)

  const handleRequestLocation = () => {
    if (!navigator.geolocation) {
      setError('تحديد الموقع غير مدعوم في هذا المتصفح.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setPrayerTimes(null);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setLocation({ latitude, longitude });
        fetchPrayerTimes(latitude, longitude); // الجلب الأول
      },
      (err) => {
        setError('لم نتمكن من تحديد موقعك. يرجى تفعيل خدمة الموقع والموافقة على الطلب.');
        setIsLoading(false);
      }
    );
  };

  return (
    <div className="text-center">
      <div className="bg-card p-6 rounded-2xl shadow-xl min-h-[400px]">
        {!location && !isLoading && (
          <div className="flex flex-col justify-center items-center pt-16">
            <p className="text-lg mb-6 text-body">اضغط لتحديد مواقيت الصلاة حسب موقعك.</p>
            <button
              onClick={handleRequestLocation}
              className="px-6 py-3 bg-emerald-600 text-white font-semibold rounded-lg shadow-md hover:bg-emerald-700 transition-colors"
            >
              تحديد الموقع
            </button>
          </div>
        )}
        {isLoading && <Spinner />}
        {error && <p className="text-red-600 text-lg text-center pt-16">{error}</p>}
        {prayerTimes && (
          <div>
            <h3 className="text-2xl font-semibold mb-4 text-body">
              {date.toLocaleDateString('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </h3>
            <div className="space-y-4">
              {Object.keys(prayerNames).map(key => (
                <div key={key} className="flex justify-between items-center p-4 bg-page rounded-lg shadow-sm">
                  <span className="text-xl font-semibold text-title">{prayerNames[key]}</span>
                  <span className="text-2xl font-bold text-body font-sans tracking-wider">
                    {new Date(`1970-01-01T${prayerTimes[key]}:00`).toLocaleTimeString('ar-EG', { hour: 'numeric', minute: 'numeric', hour12: true })}
                  </span>
                </div>
              ))}
            </div>
            <button
              onClick={handleRequestLocation}
              className="mt-6 px-6 py-2 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition-colors"
            >
              تحديث الموقع
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// ===========================================
// --- مكون صفحة الأذكار (من العبادات) ---
// ===========================================
const AZKAR_DATA = {
  sabah: [
    { id: 1, text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.", count: 1 },
    { id: 2, text: "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ.", count: 1 },
    { id: 3, text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ وَرِضَا نَفْسِهِ وَزِنَةَ عَرْشِهِ وَمِدَادَ كَلِمَاتِهِ.", count: 3 },
    { id: 4, text: "آيَةُ الْكُرْسِيِّ: ﴿اللّهُ لاَ إِلَـهَ إِلاَّ هُوَ الْحَيُّ الْقَيُّومُ...﴾.", count: 1 },
  ],
  masa: [
    { id: 1, text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.", count: 1 },
    { id: 2, text: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ.", count: 1 },
    { id: 3, text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.", count: 3 },
    { id: 4, text: "آيَةُ الْكُرْسِيِّ: ﴿اللّهُ لاَ إِلَـهَ إِلاَّ هُوَ الْحَيُّ الْقَيُّومُ...﴾.", count: 1 },
  ],
  // (جديد) أذكار الصلاة (تم تعديلها)
  salah: [
    { id: 1, text: "أَسْتَغْفِرُ اللَّهَ", count: 3 },
    { id: 2, text: "اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ.", count: 1 },
    { id: 3, text: "سُبْحَانَ اللَّهِ", count: 33 },
    { id: 4, text: "الْحَمْدُ لِلَّهِ", count: 33 },
    { id: 5, text: "اللَّهُ أَكْبَرُ", count: 33 },
    { id: 6, text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ (تمام المائة)", count: 1 },
  ],
  // (جديد) أذكار النوم
  sleep: [
    { id: 1, text: "بِاسْمِكَ رَبِّ وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، إِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ.", count: 1 },
    { id: 2, text: "يَجْمَعُ كَفَّيْهِ ثُمَّ يَنْفُثُ فِيهِمَا فَيَقْرَأُ: ﴿ قُلْ هُوَ اللَّهُ أَحَدٌ ﴾، ﴿ قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ﴾، ﴿ قُلْ أَعُوذُ بِرَبِّ النَّاسِ ﴾ ثُمَّ يَمْسَحُ بِهِمَا مَا اسْتَطَاعَ مِنْ جَسَدِهِ (ثلاث مرات).", count: 1 },
    { id: 3, text: "آيَةُ الْكُرْسِيِّ: ﴿اللّهُ لاَ إِلَـهَ إِلاَّ هُوَ الْحَيُّ الْقَيُّومُ...﴾.", count: 1 },
    { id: 4, text: "سُبْحَانَ اللَّهِ (33)، الْحَمْدُ لِلَّهِ (33)، اللَّهُ أَكْبَرُ (34)", count: 1 },
  ]
};

const AzkarPage = () => {
  // (جديد) تغيير الحالة الافتراضية
  const [activeAzkar, setActiveAzkar] = useState('sabah');
  const [counters, setCounters] = useState({});

  const handleZikrClick = (id) => {
    setCounters(prev => {
      const currentCount = prev[id] || 0;
      const targetCount = getZikrList().find(z => z.id === id).count;
      
      // (تعديل) منطق العداد
      if (currentCount < targetCount) {
        return { ...prev, [id]: currentCount + 1 };
      }
      return prev;
    });
  };

  const getZikrList = () => {
    return AZKAR_DATA[activeAzkar] || [];
  };

  return (
    <div>
      <SubTabs
        tabs={[
            {id: 'sabah', title: 'الصباح'}, 
            {id: 'masa', title: 'المساء'},
            {id: 'salah', title: 'بعد الصلاة'},
            {id: 'sleep', title: 'النوم'},
        ]}
        activeTab={activeAzkar}
        onTabClick={(id) => { setActiveAzkar(id); setCounters({}); }}
      />
      <div className="space-y-4">
        {getZikrList().map(zikr => {
          const count = counters[zikr.id] || 0;
          const isDone = count >= zikr.count;
          return (
            <div key={zikr.id} className={`bg-card rounded-xl shadow-color p-5 transition-all ${isDone ? 'opacity-50' : ''}`}>
              <p className="text-right text-xl md:text-2xl leading-relaxed font-quran text-ayah mb-4">
                {zikr.text}
              </p>
              <button
                onClick={() => handleZikrClick(zikr.id)}
                disabled={isDone}
                className={`w-full p-3 rounded-lg font-bold transition-colors ${
                  isDone 
                  ? 'bg-gray-200 text-gray-500 dark:bg-gray-700 dark:text-gray-400' 
                  : 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200 dark:bg-emerald-800 dark:text-emerald-100 dark:hover:bg-emerald-700'
                }`}
              >
                {/* (تعديل) إظهار التقدم */}
                {isDone ? 'تم' : `( ${count} / ${zikr.count} )`}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ===========================================
// --- (جديد) مكون صفحة السبحة (من العبادات) ---
// ===========================================

// (جديد) خيارات السبحة
const TASBIH_OPTIONS = [
  { id: 'subhan', text: 'سبحان الله' },
  { id: 'alhamdulillah', text: 'الحمد لله' },
  { id: 'allahuakbar', text: 'الله أكبر' },
  { id: 'lailaha', text: 'لا إله إلا الله' },
  { id: 'astaghfirullah', text: 'أستغفر الله' },
  { id: 'custom', text: 'عداد حر' },
];

const TasbihPage = () => {
  const [activeTasbih, setActiveTasbih] = useState(TASBIH_OPTIONS[0].id);
  // (جديد) حفظ العد لكل ذكر
  const [counts, setCounts] = useState(
      TASBIH_OPTIONS.reduce((acc, opt) => ({ ...acc, [opt.id]: 0 }), {})
  );
  
  const handleTasbihClick = () => {
      setCounts(prevCounts => ({
          ...prevCounts,
          [activeTasbih]: prevCounts[activeTasbih] + 1
      }));
  };
  
  const handleResetCurrent = () => {
      setCounts(prevCounts => ({
          ...prevCounts,
          [activeTasbih]: 0
      }));
  };
  
  const handleDropdownChange = (e) => {
      setActiveTasbih(e.target.value);
  };
  
  return (
    <div className="bg-card p-6 rounded-2xl shadow-xl min-h-[450px] flex flex-col items-center">
        
        {/* (جديد) قائمة اختيار الذكر */}
        <div className="w-full mb-6">
            <label htmlFor="tasbih-select" className="block text-center text-sm font-medium text-subtle mb-2">
                اختر الذكر
            </label>
            <select 
                id="tasbih-select" 
                value={activeTasbih}
                onChange={handleDropdownChange}
                className="w-full p-3 border-color bg-page text-body rounded-lg shadow-sm focus:ring-2 focus:ring-emerald-500"
            >
                {TASBIH_OPTIONS.map(opt => (
                    <option key={opt.id} value={opt.id}>
                        {opt.text}
                    </option>
                ))}
            </select>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center">
            {/* (جديد) العداد الرئيسي للذكر النشط */}
            <p className="text-8xl font-bold font-sans text-body mb-8" style={{ minHeight: '100px' }}>
                {counts[activeTasbih]}
            </p>
            
            {/* (جديد) زر السبحة المطور */}
            <button
                onClick={handleTasbihClick}
                className="w-48 h-48 bg-emerald-600 text-white rounded-full shadow-lg transition-transform active:scale-95 active:bg-emerald-700 flex justify-center items-center text-4xl font-bold"
            >
                {/* النص يظهر داخل الزر إذا كان قصيراً */}
                {TASBIH_OPTIONS.find(o => o.id === activeTasbih).text.length < 10 ?
                    TASBIH_OPTIONS.find(o => o.id === activeTasbih).text : 'سبح'}
            </button>
        </div>
        
        {/* (جديد) زر تصفير العداد الحالي فقط */}
        <button
            onClick={handleResetCurrent}
            className="mt-6 p-3 text-red-500 hover:bg-red-100 dark:hover:bg-red-900 rounded-full"
            title="تصفير العداد الحالي"
        >
            <ResetIcon className="w-8 h-8" />
        </button>
        
        {/* (جديد) عرض الإجمالي (اختياري) */}
        <div className="text-xs text-subtle mt-4">
            الإجمالي: {Object.values(counts).reduce((a, b) => a + b, 0)}
        </div>
    </div>
  );
};


// ===========================================
// --- (جديد) مكون صفحة الإعدادات ---
// ===========================================
const SettingsPage = () => {
  const { 
    isDarkMode, setIsDarkMode,
    fontSize, setFontSize,
    defaultReciter, setDefaultReciter,
    prayerMethod, setPrayerMethod,
    translation, setTranslation, // (جديد)
    notificationPermission, setNotificationPermission // (جديد)
  } = useSettings();
  
  // (جديد) دالة طلب إذن التنبيهات
  const handleNotificationPermission = () => {
    if (!('Notification' in window)) {
        alert('هذا المتصفح لا يدعم التنبيهات.');
        return;
    }
    Notification.requestPermission().then(permission => {
        setNotificationPermission(permission); // 'granted', 'denied', 'default'
    });
  };
  
  return (
    <div className="container max-w-5xl mx-auto p-4 sm:p-6 md:p-8">
      <h2 className="text-3xl font-bold font-quran text-center text-title mb-6">
        الإعدادات
      </h2>
      <div className="bg-card p-6 rounded-2xl shadow-xl space-y-8">
        
        {/* الوضع الليلي */}
        <div className="flex justify-between items-center">
          <label htmlFor="dark-mode-toggle" className="text-lg font.semibold text-body">
            الوضع الليلي
          </label>
          <button
            id="dark-mode-toggle"
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`p-2 rounded-full transition-colors ${isDarkMode ? 'bg-emerald-600 text-white' : 'bg-gray-200 text-gray-700'}`}
          >
            {isDarkMode ? <MoonIcon className="w-6 h-6" /> : <SunIcon className="w-6 h-6" />}
          </button>
        </div>

        {/* (جديد) تفعيل التنبيهات */}
        <div className="space-y-3">
            <label htmlFor="notification-setting" className="text-lg font.semibold text-body">
                تنبيهات مواقيت الصلاة
            </label>
            {notificationPermission === 'default' && (
                <button
                    onClick={handleNotificationPermission}
                    className="w-full p-3 bg-emerald-600 text-white font-semibold rounded-lg shadow-md hover:bg-emerald-700 transition-colors"
                >
                    تفعيل التنبيهات
                </button>
            )}
            {notificationPermission === 'granted' && (
                <p className="p-3 bg-emerald-100 text-emerald-800 rounded-lg text-center font-semibold">
                    التنبيهات مفعلة
                </p>
            )}
            {notificationPermission === 'denied' && (
                <p className="p-3 bg-red-100 text-red-800 rounded-lg text-center font-semibold">
                    تم رفض الإذن (يجب تغييره من إعدادات المتصفح)
                </p>
            )}
        </div>

        {/* حجم الخط */}
        <div className="space-y-3">
          <label htmlFor="font-size-slider" className="text-lg font.semibold text-body flex justify-between">
            <span>حجم خط الآيات</span>
            <span className="font-sans font-bold">{fontSize}px</span>
          </label>
          <input
            id="font-size-slider"
            type="range"
            min="20"
            max="48"
            step="2"
            value={fontSize}
            onChange={(e) => setFontSize(parseInt(e.target.value, 10))}
            className="w-full audio-slider"
          />
        </div>
        
        {/* القارئ الافتراضي */}
        <div className="space-y-3">
          <label htmlFor="reciter-setting" className="text-lg font.semibold text-body">
            القارئ الافتراضي
          </label>
          <select 
            id="reciter-setting" 
            value={defaultReciter}
            onChange={(e) => setDefaultReciter(e.target.value)}
            className="w-full p-3 border-color bg-page text-body rounded-lg shadow-sm focus:ring-2 focus:ring-emerald-500"
          >
            {RECITERS_LIST.map(reciter => <option key={reciter.id} value={reciter.id}>{reciter.name}</option>)}
          </select>
        </div>
        
        {/* (جديد) اختيار الترجمة */}
        <div className="space-y-3">
          <label htmlFor="translation-setting" className="text-lg font.semibold text-body">
            الترجمة (أسفل الآية)
          </label>
          <select 
            id="translation-setting" 
            value={translation}
            onChange={(e) => setTranslation(e.target.value)}
            className="w-full p-3 border-color bg-page text-body rounded-lg shadow-sm focus:ring-2 focus:ring-emerald-500"
          >
            {TRANSLATIONS_LIST.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
          </select>
        </div>
        
        {/* طريقة حساب المواقيت */}
        <div className="space-y-3">
          <label htmlFor="method-setting" className="text-lg font.semibold text-body">
            طريقة حساب المواقيت
          </label>
          <select 
            id="method-setting" 
            value={prayerMethod}
            onChange={(e) => setPrayerMethod(parseInt(e.target.value, 10))}
            className="w-full p-3 border-color bg-page text-body rounded-lg shadow-sm focus:ring-2 focus:ring-emerald-500"
          >
            {PRAYER_METHODS.map(method => <option key={method.id} value={method.id}>{method.name}</option>)}
          </select>
        </div>
        
      </div>
    </div>
  );
};


// ===========================================
// --- المكون الرئيسي (App) ---
// ===========================================
const App = () => {
  const [quranTextData, setQuranTextData] = useState(null); // النص الكامل
  const [surahsList, setSurahsList] = useState([]); // الفهرس
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('home');
  const [showPrivacy, setShowPrivacy] = useState(false); // (جديد)

  // جلب البيانات عند بدء التشغيل
  useEffect(() => {
    // جلب الفهرس
    const fetchSurahsList = fetch('https://api.alquran.cloud/v1/surah')
      .then(res => res.json())
      .then(data => setSurahsList(data.data));

    // جلب النص الكامل وتخزينه
    const fetchFullQuran = () => {
      try {
        const storedQuran = localStorage.getItem('quranTextData');
        if (storedQuran) {
          setQuranTextData(JSON.parse(storedQuran));
          return Promise.resolve();
        }
      } catch (e) {}
      
      // إذا لم يكن مخزناً، قم بجلبه
      return fetch('https://api.alquran.cloud/v1/quran/quran-uthmani')
        .then(res => res.json())
        .then(data => {
          setQuranTextData(data.data);
          try { localStorage.setItem('quranTextData', JSON.stringify(data.data)); } catch (e) {}
        });
    };

    Promise.all([fetchSurahsList, fetchFullQuran()])
      .catch(err => console.error("Error fetching initial data:", err))
      .finally(() => {
          setTimeout(() => setIsLoading(false), 2500); // إظهار السبلاش لثواني
      });
  }, []);

  // المكون الذي يعرض الصفحة النشطة
  const renderActivePage = () => {
    if (isLoading || !quranTextData || surahsList.length === 0) {
      return null; // (شاشة البداية هي التي تظهر)
    }
    
    switch (activeTab) {
      case 'home':
        return <HomePage surahsList={surahsList} quranTextData={quranTextData} isLoadingList={isLoading} />;
      case 'library':
        return <LibraryPage quranTextData={quranTextData} surahsList={surahsList} />;
      case 'qibla':
        return <QiblaPage />;
      case 'worship':
        return <WorshipPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <HomePage surahsList={surahsList} quranTextData={quranTextData} isLoadingList={isLoading} />;
    }
  };

  if (isLoading) {
    return <SplashScreen onPrivacyClick={() => setShowPrivacy(true)} />;
  }

  return (
    <div className="pb-24"> 
      {/* (جديد) نافذة سياسة الخصوصية */}
      {showPrivacy && <PrivacyPolicyModal onClose={() => setShowPrivacy(false)} />}
    
      {renderActivePage()}

      {/* شريط التنقل السفلي */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card shadow-lg border-t border-color z-20">
        <div className="container max-w-5xl mx-auto flex justify-around items-center h-20">
          
          <TabButton 
            icon={<BookIcon className="w-7 h-7" />} 
            label="القرآن" 
            isActive={activeTab === 'home'} 
            onClick={() => setActiveTab('home')} 
          />
          <TabButton 
            icon={<LibraryIcon className="w-7 h-7" />} 
            label="المكتبة" 
            isActive={activeTab === 'library'} 
            onClick={() => setActiveTab('library')} 
          />
          <TabButton 
            icon={<CompassIcon className="w-7 h-7" />} 
            label="القبلة" 
            isActive={activeTab === 'qibla'} 
            onClick={() => setActiveTab('qibla')} 
          />
          <TabButton 
            icon={<WorshipIcon className="w-7 h-7" />} 
            label="العبادات" 
            isActive={activeTab === 'worship'} 
            onClick={() => setActiveTab('worship')} 
          />
          <TabButton 
            icon={<SettingsIcon className="w-7 h-7" />} 
            label="الإعدادات" 
            isActive={activeTab === 'settings'} 
            onClick={() => setActiveTab('settings')} 
          />
          
        </div>
      </nav>
    </div>
  );
};

// مكون زر التبويب
const TabButton = ({ icon, label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex flex-col items-center justify-center w-full h-full transition-colors ${isActive ? 'tab-active' : 'tab-inactive'}`}
  >
    {icon}
    <span className="text-xs font-semibold mt-1">{label}</span>
  </button>
);


// ===========================================
// --- المزودات الرئيسية ---
// ===========================================
export default function MainApp() {
  return (
    <SettingsProvider>
      <BookmarkProvider>
        <AmiriFontLoader />
        <App />
      </BookmarkProvider>
    </SettingsProvider>
  );
}

     
