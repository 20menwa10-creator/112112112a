
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GameType, Language } from '../types';
import { getEncouragement } from '../geminiService';
import { FAMILY_MEMBERS, TRANSLATIONS } from '../constants';
import KidCharacter from './KidCharacter';

interface MathGameProps {
  type: GameType;
  lang: Language;
  onSuccess: (stars: number) => void;
  onBack: () => void;
}

const SOUNDS = {
  correct: 'https://actions.google.com/sounds/v1/cartoon/clime_up_the_ladder.ogg',
  incorrect: 'https://actions.google.com/sounds/v1/cartoon/pop.ogg',
  finish: 'https://actions.google.com/sounds/v1/cartoon/cheers.ogg'
};

const MathGame: React.FC<MathGameProps> = ({ type, lang, onSuccess, onBack }) => {
  const [problem, setProblem] = useState<{ q: any; a: any; options: any[]; isFamily?: boolean } | null>(null);
  const [feedback, setFeedback] = useState<string>('');
  const [mood, setMood] = useState<'happy' | 'thinking' | 'cheering'>('happy');
  const [score, setScore] = useState(0);
  const [questionsAnswered, setQuestionsAnswered] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [selectedOpt, setSelectedOpt] = useState<any>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [isAnswering, setIsAnswering] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const t = TRANSLATIONS[lang];

  const playSound = (soundUrl: string) => {
    if (audioRef.current) {
      audioRef.current.src = soundUrl;
      audioRef.current.play().catch(e => console.log('Audio play failed', e));
    }
  };

  const generateProblem = useCallback(() => {
    let q: any = '', a: any = 0, options: any[] = [];
    let isFamily = false;
    
    switch (type) {
      case GameType.ADDITION:
        const n1 = Math.floor(Math.random() * 10) + 1;
        const n2 = Math.floor(Math.random() * 10) + 1;
        q = `${n1} + ${n2}`;
        a = n1 + n2;
        break;
      case GameType.SUBTRACTION:
        const s1 = Math.floor(Math.random() * 10) + 10;
        const s2 = Math.floor(Math.random() * 10);
        q = `${s1} - ${s2}`;
        a = s1 - s2;
        break;
      case GameType.COMPARISON:
        if (Math.random() > 0.5) {
          isFamily = true;
          const idx1 = Math.floor(Math.random() * FAMILY_MEMBERS.length);
          let idx2 = Math.floor(Math.random() * FAMILY_MEMBERS.length);
          while (idx1 === idx2) idx2 = Math.floor(Math.random() * FAMILY_MEMBERS.length);
          
          const f1 = FAMILY_MEMBERS[idx1];
          const f2 = FAMILY_MEMBERS[idx2];
          
          q = { f1, f2 };
          a = f1.age > f2.age ? '>' : f1.age < f2.age ? '<' : '=';
          options = ['>', '<', '='];
        } else {
          const c1 = Math.floor(Math.random() * 20);
          const c2 = Math.floor(Math.random() * 20);
          q = `${c1} ? ${c2}`;
          a = c1 > c2 ? '>' : c1 < c2 ? '<' : '=';
          options = ['>', '<', '='];
        }
        break;
      case GameType.COUNTING:
        const count = Math.floor(Math.random() * 20) + 1;
        q = 'count';
        a = count;
        break;
      case GameType.SHAPES:
        const shapes = ['🔴', '🟦', '🔺', '⭐', '💎'];
        const shapesAr = ['دائرة', 'مربع', 'مثلث', 'نجمة', 'معين'];
        const shapesEn = ['Circle', 'Square', 'Triangle', 'Star', 'Diamond'];
        const idx = Math.floor(Math.random() * shapes.length);
        q = shapes[idx];
        a = lang === 'ar' ? shapesAr[idx] : shapesEn[idx];
        options = lang === 'ar' ? shapesAr : shapesEn;
        break;
    }

    if (options.length === 0) {
      options = [a];
      while (options.length < 4) {
        let wrong = Math.floor(Math.random() * 30);
        if (!options.includes(wrong)) options.push(wrong);
      }
      options.sort(() => Math.random() - 0.5);
    }
    
    setProblem({ q, a, options, isFamily });
    setFeedback(lang === 'ar' ? 'هيا لنلعب!' : 'Let\'s play!');
    setMood('thinking');
    setSelectedOpt(null);
    setIsCorrect(null);
    setIsAnswering(false);
  }, [type, lang]);

  useEffect(() => {
    generateProblem();
    audioRef.current = new Audio();
  }, [generateProblem]);

  const handleAnswer = async (selected: any) => {
    if (isAnswering) return;
    setIsAnswering(true);
    setSelectedOpt(selected);
    const correct = selected === problem?.a;
    setIsCorrect(correct);

    if (correct) {
      playSound(SOUNDS.correct);
      setMood('cheering');
      setScore(s => s + 1);
    } else {
      playSound(SOUNDS.incorrect);
      setMood('thinking');
    }

    const msg = await getEncouragement(type, correct, lang);
    setFeedback(msg);
    
    setTimeout(() => {
      const nextCount = questionsAnswered + 1;
      setQuestionsAnswered(nextCount);
      if (nextCount >= 5) {
        playSound(SOUNDS.finish);
        setShowResults(true);
      } else {
        generateProblem();
      }
    }, 2000);
  };

  if (showResults) {
    return (
      <div className="flex flex-col items-center justify-center p-6 min-h-screen bg-blue-500 text-white text-center">
        <div className="bg-white p-10 rounded-3xl shadow-2xl text-blue-800 w-full max-w-md scale-up-center">
          <h2 className="text-4xl font-kids mb-6">{(t as any).roundComplete}</h2>
          <div className="text-6xl mb-6">🏆</div>
          <p className="text-2xl mb-2">{(t as any).score}</p>
          <div className="text-7xl font-kids text-yellow-500 mb-8">{score} / 5</div>
          <p className="text-lg text-gray-500 mb-8">{(t as any).keepGoing}</p>
          <button 
            onClick={() => onSuccess(score)}
            className="w-full bg-green-500 text-white font-bold py-4 rounded-2xl text-2xl shadow-lg border-b-8 border-green-700 active:scale-95 transition-all"
          >
            {(t as any).finish}
          </button>
        </div>
        <style>{`
          .scale-up-center { animation: scale-up-center 0.4s cubic-bezier(0.390, 0.575, 0.565, 1.000) both; }
          @keyframes scale-up-center { 0% { transform: scale(0.5); } 100% { transform: scale(1); } }
        `}</style>
      </div>
    );
  }

  if (!problem) return null;

  return (
    <div className="flex flex-col items-center justify-center p-4 min-h-screen bg-sky-100">
      <button 
        onClick={onBack}
        className="absolute top-4 left-4 bg-white p-3 rounded-full shadow-lg text-2xl z-20 active:scale-90 transition-transform"
      >
        🏠
      </button>

      <div className="w-full max-w-lg">
        <div className="flex justify-between mb-8 px-4">
            <div className="bg-yellow-400 text-white font-bold px-4 py-2 rounded-full shadow">
                ⭐ {score} / 5
            </div>
            <div className="bg-blue-500 text-white font-bold px-4 py-2 rounded-full shadow capitalize">
                {type.toLowerCase()} ({questionsAnswered + 1}/5)
            </div>
        </div>

        <KidCharacter message={feedback} mood={mood} />

        <div className="bg-white rounded-3xl p-8 shadow-2xl border-b-8 border-gray-200 text-center mb-8">
          {type === GameType.COUNTING ? (
            <div className="flex flex-wrap justify-center gap-2">
                {Array.from({ length: problem.a }).map((_, i) => (
                    <span key={i} className="text-4xl">🍎</span>
                ))}
            </div>
          ) : problem.isFamily ? (
            <div className="flex flex-col items-center gap-4">
               <div className="flex justify-center items-center gap-6 w-full">
                  <div className="flex flex-col items-center flex-1">
                    <span className="text-6xl mb-2">{problem.q.f1.icon}</span>
                    <span className="font-bold text-blue-600 text-lg whitespace-nowrap">{problem.q.f1.name[lang]}</span>
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm mt-1">{problem.q.f1.age}</span>
                  </div>
                  <span className="text-4xl text-gray-300 font-kids">?</span>
                  <div className="flex flex-col items-center flex-1">
                    <span className="text-6xl mb-2">{problem.q.f2.icon}</span>
                    <span className="font-bold text-blue-600 text-lg whitespace-nowrap">{problem.q.f2.name[lang]}</span>
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm mt-1">{problem.q.f2.age}</span>
                  </div>
               </div>
               <p className="text-gray-500 font-bold mt-2">{(t as any).whoIsOlder}</p>
            </div>
          ) : (
            <h2 className="text-6xl font-kids text-blue-600 mb-4">{problem.q}</h2>
          )}
        </div>

        <div className="grid grid-cols-3 gap-3">
          {problem.options.map((opt, i) => {
            const isSelected = selectedOpt === opt;
            const buttonColor = isSelected 
              ? (isCorrect ? 'bg-green-500 text-white border-green-700' : 'bg-red-500 text-white border-red-700') 
              : 'bg-white text-blue-500 border-yellow-200';

            return (
              <button
                key={i}
                disabled={isAnswering}
                onClick={() => handleAnswer(opt)}
                className={`${buttonColor} hover:bg-yellow-50 active:scale-95 transition-all text-4xl py-6 rounded-3xl shadow-lg border-b-8 font-kids`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default MathGame;
