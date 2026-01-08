
import React from 'react';

interface KidCharacterProps {
  message: string;
  mood: 'happy' | 'thinking' | 'cheering';
}

const KidCharacter: React.FC<KidCharacterProps> = ({ message, mood }) => {
  const getAvatar = () => {
    switch (mood) {
      case 'happy': return '😊';
      case 'cheering': return '🎉';
      case 'thinking': return '🤔';
      default: return '🤖';
    }
  };

  return (
    <div className="flex flex-col items-center mb-8 animate-bounce">
      <div className="text-8xl mb-4 bg-white rounded-full p-4 shadow-xl border-4 border-yellow-300">
        {getAvatar()}
      </div>
      {message && (
        <div className="relative bg-white p-4 rounded-2xl shadow-lg border-2 border-blue-200 max-w-xs text-center">
          <p className="text-lg font-bold text-blue-600">{message}</p>
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[10px] border-b-white"></div>
        </div>
      )}
    </div>
  );
};

export default KidCharacter;
