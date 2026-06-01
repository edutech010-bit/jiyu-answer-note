'use client';

import type { Subject } from '@/types';

const SUBJECTS: {
  name: Subject;
  emoji: string;
  idle: string;
  active: string;
}[] = [
  { name: '국어', emoji: '📖', idle: 'bg-blue-50 border-blue-200 text-blue-700 hover:border-blue-400', active: 'bg-blue-500 border-blue-500 text-white shadow-md' },
  { name: '영어', emoji: '🌍', idle: 'bg-green-50 border-green-200 text-green-700 hover:border-green-400', active: 'bg-green-500 border-green-500 text-white shadow-md' },
  { name: '수학', emoji: '🔢', idle: 'bg-purple-50 border-purple-200 text-purple-700 hover:border-purple-400', active: 'bg-purple-500 border-purple-500 text-white shadow-md' },
  { name: '과학', emoji: '🔬', idle: 'bg-teal-50 border-teal-200 text-teal-700 hover:border-teal-400', active: 'bg-teal-500 border-teal-500 text-white shadow-md' },
  { name: '역사', emoji: '🏛️', idle: 'bg-orange-50 border-orange-200 text-orange-700 hover:border-orange-400', active: 'bg-orange-500 border-orange-500 text-white shadow-md' },
];

interface Props {
  selected: Subject | null;
  onSelect: (subject: Subject) => void;
}

export default function SubjectSelector({ selected, onSelect }: Props) {
  return (
    <div className="grid grid-cols-5 gap-3">
      {SUBJECTS.map((s) => (
        <button
          key={s.name}
          onClick={() => onSelect(s.name)}
          className={`py-3 px-1 rounded-xl border-2 font-semibold text-sm transition-all duration-200 flex flex-col items-center gap-1 hover:scale-105 ${
            selected === s.name ? s.active : s.idle
          }`}
        >
          <span className="text-2xl">{s.emoji}</span>
          <span>{s.name}</span>
        </button>
      ))}
    </div>
  );
}
