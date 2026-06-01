'use client';

import { useState } from 'react';
import type { GenerateResult } from '@/types';

interface Props {
  result: GenerateResult;
}

export default function ResultDisplay({ result }: Props) {
  const [shownAnswers, setShownAnswers] = useState<Record<number, boolean>>({});
  const [shownFillAnswers, setShownFillAnswers] = useState<Record<number, boolean>>({});

  const toggleAnswer = (i: number) =>
    setShownAnswers((prev) => ({ ...prev, [i]: !prev[i] }));
  const toggleFillAnswer = (i: number) =>
    setShownFillAnswers((prev) => ({ ...prev, [i]: !prev[i] }));

  return (
    <div className="space-y-5">
      {/* 문제 분석 */}
      <section className="bg-white rounded-2xl shadow-md p-6">
        <h2 className="text-base font-bold text-gray-800 mb-4 flex items-center gap-2">
          <span>🕊️</span> 문제 분석
        </h2>
        <div className="space-y-3">
          <div className="bg-blue-50 rounded-xl p-4">
            <p className="text-xs font-semibold text-blue-500 uppercase mb-1">📌 주제</p>
            <p className="text-gray-800 font-medium">{result.topic}</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-4">
            <p className="text-xs font-semibold text-gray-500 uppercase mb-1">📝 분석</p>
            <p className="text-gray-700 text-sm leading-relaxed">{result.analysis}</p>
          </div>
        </div>
      </section>

      {/* 핵심 개념 요약 */}
      <section className="bg-white rounded-2xl shadow-md p-6">
        <h2 className="text-base font-bold text-gray-800 mb-4 flex items-center gap-2">
          <span>🐔</span> 단원 핵심 개념
        </h2>
        <div className="space-y-2 mb-4">
          {result.concepts.map((concept, i) => (
            <div key={i} className="flex items-start gap-3 bg-amber-50 rounded-xl px-4 py-2.5">
              <span className="text-amber-500 font-bold text-sm shrink-0 mt-0.5">{i + 1}.</span>
              <p className="text-gray-700 text-sm leading-relaxed">{concept}</p>
            </div>
          ))}
        </div>
        {result.conceptSummary && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
            <p className="text-xs font-semibold text-amber-600 mb-1">💡 요약</p>
            <p className="text-gray-700 text-sm leading-relaxed">{result.conceptSummary}</p>
          </div>
        )}
      </section>

      {/* 유사 문제 */}
      <section className="bg-white rounded-2xl shadow-md p-6">
        <h2 className="text-base font-bold text-gray-800 mb-4 flex items-center gap-2">
          <span>📝</span> 유사 문제
          <span className="bg-blue-100 text-blue-600 text-xs px-2 py-0.5 rounded-full font-semibold">
            {result.generatedProblems.length}개
          </span>
        </h2>
        <div className="space-y-4">
          {result.generatedProblems.map((problem, i) => (
            <div key={i} className="border border-gray-200 rounded-xl p-4 bg-gray-50">
              <div className="flex items-start gap-2 mb-2">
                <span className="bg-blue-500 text-white text-xs font-bold px-2 py-0.5 rounded-full shrink-0 mt-0.5">
                  {i + 1}번
                </span>
                <p className="text-gray-800 text-sm font-medium leading-relaxed">{problem.question}</p>
              </div>
              {problem.type === 'multiple_choice' && problem.options && (
                <div className="ml-9 space-y-1 mt-2">
                  {problem.options.map((opt, oi) => (
                    <p key={oi} className="text-sm text-gray-600">{opt}</p>
                  ))}
                </div>
              )}
              <div className="ml-9 mt-3">
                <button
                  onClick={() => toggleAnswer(i)}
                  className="text-xs text-blue-500 hover:text-blue-700 underline"
                >
                  {shownAnswers[i] ? '정답 숨기기' : '정답 보기'}
                </button>
                {shownAnswers[i] && (
                  <div className="mt-2 bg-green-50 border border-green-200 rounded-xl p-3">
                    <p className="text-sm font-semibold text-green-700">✅ 정답: {problem.answer}</p>
                    {problem.explanation && (
                      <p className="text-xs text-gray-600 mt-1 leading-relaxed">💬 {problem.explanation}</p>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 빈칸 채우기 */}
      {result.fillInBlanks && result.fillInBlanks.length > 0 && (
        <section className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-base font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span>✏️</span> 핵심 개념 빈칸 채우기
            <span className="bg-purple-100 text-purple-600 text-xs px-2 py-0.5 rounded-full font-semibold">
              {result.fillInBlanks.length}개
            </span>
          </h2>
          <div className="space-y-3">
            {result.fillInBlanks.map((item, i) => (
              <div key={i} className="border border-purple-100 rounded-xl p-4 bg-purple-50">
                <div className="flex items-start gap-2 mb-2">
                  <span className="bg-purple-500 text-white text-xs font-bold px-2 py-0.5 rounded-full shrink-0 mt-0.5">
                    {i + 1}번
                  </span>
                  <p className="text-gray-800 text-sm leading-relaxed">{item.sentence}</p>
                </div>
                <div className="ml-9">
                  <button
                    onClick={() => toggleFillAnswer(i)}
                    className="text-xs text-purple-500 hover:text-purple-700 underline"
                  >
                    {shownFillAnswers[i] ? '정답 숨기기' : '정답 보기'}
                  </button>
                  {shownFillAnswers[i] && (
                    <div className="mt-2 bg-white border border-purple-200 rounded-xl p-3">
                      <p className="text-sm font-semibold text-purple-700">
                        ✅ {Array.isArray(item.blanks) ? item.blanks.join(' / ') : item.answer}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
