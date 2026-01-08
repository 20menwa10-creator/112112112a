
import React, { useState, useEffect } from 'react';
import { UserProfile, Language, GameType } from './types';
import { LEVELS, TRANSLATIONS } from './constants';
import MathGame from './components/MathGame';
import ParentDashboard from './components/ParentDashboard';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [activeGame, setActiveGame] = useState<GameType | null>(null);
  const [isParentMode, setIsParentMode] = useState(false);
  const [lang, setLang] = useState<Language>('ar'); // Default to Arabic as requested
  const [users, setUsers] = useState<UserProfile[]>([
    { id: '1', name: 'فيصل', avatar: '👦', stars: 10, unlockedLevels: ['l1', 'l2', 'l4'], completedActivities: 5 },
    { id: '2', name: 'يزن', avatar: '👦', stars: 5, unlockedLevels: ['l1', 'l4'], completedActivities: 3 },
    { id: '3', name: 'بخيت', avatar: '👦', stars: 0, unlockedLevels: ['l1'], completedActivities: 0 },
    { id: '4', name: 'بيان', avatar: '👧', stars: 0, unlockedLevels: ['l1'], completedActivities: 0 },
  ]);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const handleGameFinish = (stars: number) => {
    if (currentUser) {
      const updatedUser = { 
        ...currentUser, 
        stars: currentUser.stars + stars,
        completedActivities: currentUser.completedActivities + 1 
      };
      setCurrentUser(updatedUser);
      setUsers(users.map(u => u.id === updatedUser.id ? updatedUser : u));
    }
    setActiveGame(null);
  };

  const handleParentEntry = () => {
    const answer = prompt(`${t.parentChallenge} 5 + 7 = ?`);
    if (answer === '12') {
      setIsParentMode(true);
    } else {
      alert(lang === 'ar' ? 'خطأ!' : 'Incorrect!');
    }
  };

  if (activeGame) {
    return (
      <MathGame 
        type={activeGame} 
        lang={lang} 
        onBack={() => setActiveGame(null)} 
        onSuccess={handleGameFinish} 
      />
    );
  }

  if (isParentMode && currentUser) {
    return (
      <ParentDashboard 
        user={currentUser} 
        lang={lang} 
        onBack={() => setIsParentMode(false)}
        onLangChange={setLang}
      />
    );
  }

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-blue-400 flex flex-col items-center justify-center p-6 text-center overflow-auto">
        <h1 className="text-4xl font-kids text-white mb-8 bubble-float">{t.welcome}</h1>
        <div className="bg-white p-8 rounded-3xl shadow-2xl max-w-lg w-full">
          <h2 className="text-2xl font-bold mb-6 text-blue-600">{t.selectProfile}</h2>
          <div className="grid grid-cols-2 gap-4">
            {users.map(user => (
              <button
                key={user.id}
                onClick={() => setCurrentUser(user)}
                className="flex flex-col items-center p-4 rounded-2xl border-2 border-dashed border-blue-200 hover:border-blue-500 hover:bg-blue-50 transition-all group"
              >
                <span className="text-5xl mb-2 group-hover:scale-110 transition-transform">{user.avatar}</span>
                <span className="font-bold text-lg text-gray-700">{user.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sky-50 pb-20 overflow-auto">
      {/* Header */}
      <div className="bg-white p-6 shadow-md flex justify-between items-center sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-2xl">
            {currentUser.avatar}
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500">{lang === 'ar' ? 'مرحباً' : 'Hi'},</p>
            <p className="font-bold text-blue-800">{currentUser.name}</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="bg-yellow-400 text-white px-4 py-1 rounded-full font-bold shadow-sm">
            ⭐ {currentUser.stars}
          </div>
          <button 
            onClick={handleParentEntry}
            className="bg-gray-100 p-2 rounded-full hover:bg-gray-200"
          >
            ⚙️
          </button>
        </div>
      </div>

      {/* Main Map */}
      <div className="max-w-4xl mx-auto p-6">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-kids text-blue-600 mb-2">{t.startLearning}</h2>
          <div className="h-2 w-24 bg-yellow-400 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {LEVELS.map(level => (
            <button
              key={level.id}
              onClick={() => setActiveGame(level.type)}
              className={`relative overflow-hidden group ${level.color} p-6 rounded-3xl shadow-lg border-b-8 border-black border-opacity-10 text-white transition-all transform hover:-translate-y-2 hover:shadow-2xl`}
            >
              <div className="flex items-center gap-6 text-right" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                <span className="text-5xl bg-white bg-opacity-30 p-4 rounded-2xl flex-shrink-0">{level.icon}</span>
                <div>
                  <h3 className="text-xl font-kids mb-1 leading-tight">{level.title[lang]}</h3>
                  <p className="text-sm opacity-90">{level.description[lang]}</p>
                </div>
              </div>
              <div className="absolute -right-4 -bottom-4 text-white opacity-10 text-8xl group-hover:rotate-12 transition-transform">
                {level.icon}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Trophies Section */}
      <div className="max-w-4xl mx-auto p-6 mt-8 bg-white rounded-3xl shadow-inner border-t-4 border-gray-100 mx-4">
        <h3 className="text-xl font-bold mb-6 text-gray-800 flex items-center gap-2">
          🏆 {lang === 'ar' ? 'خزانة الجوائز' : 'Trophy Room'}
        </h3>
        <div className="flex gap-6 overflow-x-auto pb-4 no-scrollbar">
          {[1, 2, 3].map(i => (
            <div key={i} className={`flex-shrink-0 w-20 h-20 rounded-full flex items-center justify-center text-3xl shadow-md border-4 border-gray-100 ${currentUser.stars >= i*20 ? 'bg-yellow-100' : 'bg-gray-100 grayscale opacity-40'}`}>
              {i === 1 ? '🥇' : i === 2 ? '🎈' : '🎨'}
            </div>
          ))}
        </div>
      </div>

      {/* Floating Logout Button */}
      <button 
        onClick={() => setCurrentUser(null)}
        className="fixed bottom-6 right-6 bg-red-500 text-white px-6 py-3 rounded-full font-bold shadow-xl hover:bg-red-600 active:scale-95 transition-all z-20"
      >
        {t.logout}
      </button>
    </div>
  );
};

export default App;
