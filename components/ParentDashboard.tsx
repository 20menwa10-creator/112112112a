
import React from 'react';
import { Language, UserProfile } from '../types';
import { TRANSLATIONS } from '../constants';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ParentDashboardProps {
  user: UserProfile;
  lang: Language;
  onBack: () => void;
  onLangChange: (l: Language) => void;
}

const ParentDashboard: React.FC<ParentDashboardProps> = ({ user, lang, onBack, onLangChange }) => {
  const t = TRANSLATIONS[lang];

  // Mock data for progress
  const data = [
    { name: 'Addition', score: 85 },
    { name: 'Subtraction', score: 65 },
    { name: 'Shapes', score: 90 },
    { name: 'Counting', score: 100 },
    { name: 'Compare', score: 70 },
  ];

  return (
    <div className="min-h-screen bg-white p-6" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">{t.parentDashboard}</h1>
          <button onClick={onBack} className="bg-blue-100 text-blue-600 px-6 py-2 rounded-full font-bold">
            {t.back}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
            <h3 className="text-blue-600 font-bold mb-1">{t.stars}</h3>
            <p className="text-4xl font-kids text-blue-800">{user.stars}</p>
          </div>
          <div className="bg-green-50 p-6 rounded-2xl border border-green-100">
            <h3 className="text-green-600 font-bold mb-1">Levels Unlocked</h3>
            <p className="text-4xl font-kids text-green-800">{user.unlockedLevels.length}</p>
          </div>
          <div className="bg-purple-50 p-6 rounded-2xl border border-purple-100">
            <h3 className="text-purple-600 font-bold mb-1">Activities</h3>
            <p className="text-4xl font-kids text-purple-800">{user.completedActivities}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8">
          <h2 className="text-xl font-bold mb-6">{t.progress} (%)</h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="score" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
          <h2 className="text-xl font-bold mb-4">{t.settings}</h2>
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm">
              <span>{t.language}</span>
              <div className="flex gap-2">
                <button 
                  onClick={() => onLangChange('en')}
                  className={`px-4 py-1 rounded-full ${lang === 'en' ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}
                >English</button>
                <button 
                   onClick={() => onLangChange('ar')}
                  className={`px-4 py-1 rounded-full ${lang === 'ar' ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}
                >العربية</button>
              </div>
            </div>
            <div className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm opacity-50">
              <span>Music & Sound</span>
              <button className="bg-green-500 text-white px-4 py-1 rounded-full">ON</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ParentDashboard;
