'use client';

import { useState } from 'react';
import SubjectSelector from '@/components/SubjectSelector';
import ImageUploader from '@/components/ImageUploader';
import CountSelector from '@/components/CountSelector';
import ResultDisplay from '@/components/ResultDisplay';
import type { GenerateResult, Subject } from '@/types';

export default function Home() {
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [problemCount, setProblemCount] = useState<number>(5);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<GenerateResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!selectedSubject || !uploadedImage) {
      setError('과목과 문제 사진을 선택해주세요! 🕊️');
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const base64 = uploadedImage.split(',')[1];

      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: base64, subject: selectedSubject, count: problemCount }),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || '문제 생성에 실패했습니다.');
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : '오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-100">
      {/* 헤더 */}
      <header className="bg-white shadow-sm border-b-4 border-amber-400">
        <div className="max-w-3xl mx-auto px-4 py-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-1">
            <span className="text-4xl">🕊️</span>
            <h1 className="text-3xl font-bold text-gray-800">지유의 오답노트</h1>
            <span className="text-4xl">🐔</span>
          </div>
          <p className="text-gray-400 text-sm mt-1">AI가 만들어주는 맞춤형 오답 문제집</p>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 py-8 space-y-5">
        {/* 과목 선택 */}
        <section className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-base font-semibold text-gray-700 mb-4 flex items-center gap-2">
            <span>🕊️</span> 과목 선택
          </h2>
          <SubjectSelector selected={selectedSubject} onSelect={setSelectedSubject} />
        </section>

        {/* 이미지 업로드 */}
        <section className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-base font-semibold text-gray-700 mb-4 flex items-center gap-2">
            <span>📸</span> 문제 사진 업로드
          </h2>
          <ImageUploader image={uploadedImage} onImageChange={setUploadedImage} />
        </section>

        {/* 문제 개수 & 생성 버튼 */}
        <section className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-base font-semibold text-gray-700 mb-4 flex items-center gap-2">
            <span>🐔</span> 생성할 문제 개수
          </h2>
          <CountSelector count={problemCount} onCountChange={setProblemCount} />

          {error && (
            <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm text-center">
              {error}
            </div>
          )}

          <button
            onClick={handleGenerate}
            disabled={isLoading || !selectedSubject || !uploadedImage}
            className="mt-5 w-full py-4 bg-amber-400 hover:bg-amber-500 active:bg-amber-600 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed text-white font-bold text-lg rounded-2xl shadow-md transition-all duration-200 flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <span className="animate-spin inline-block">🔄</span>
                AI가 문제를 만들고 있어요...
              </>
            ) : (
              <>
                <span>✨</span>
                문제 생성하기
              </>
            )}
          </button>
        </section>

        {/* 결과 */}
        {result && <ResultDisplay result={result} />}
      </div>

      {/* 푸터 */}
      <footer className="text-center py-8 text-gray-400 text-xs">
        <span>🕊️ 지유의 오답노트 — AI 학습 도우미 🐔</span>
      </footer>
    </main>
  );
}
