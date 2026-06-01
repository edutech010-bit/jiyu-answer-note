'use client';

const COUNTS = [5, 10, 15, 20];

interface Props {
  count: number;
  onCountChange: (count: number) => void;
}

export default function CountSelector({ count, onCountChange }: Props) {
  return (
    <div className="flex gap-3">
      {COUNTS.map((c) => (
        <button
          key={c}
          onClick={() => onCountChange(c)}
          className={`flex-1 py-3 rounded-xl font-bold text-sm border-2 transition-all duration-200 ${
            count === c
              ? 'bg-amber-400 border-amber-400 text-white shadow-md scale-105'
              : 'bg-amber-50 border-amber-200 text-amber-700 hover:border-amber-400 hover:scale-105'
          }`}
        >
          {c}개
        </button>
      ))}
    </div>
  );
}
