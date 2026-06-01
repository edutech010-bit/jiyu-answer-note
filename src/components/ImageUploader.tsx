'use client';

import { useRef, useState } from 'react';

interface Props {
  image: string | null;
  onImageChange: (image: string | null) => void;
}

export default function ImageUploader({ image, onImageChange }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('이미지 파일만 업로드 가능합니다.');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => onImageChange(e.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  if (image) {
    return (
      <div className="relative">
        <img
          src={image}
          alt="업로드된 문제"
          className="w-full max-h-72 object-contain rounded-xl border-2 border-gray-200 bg-gray-50"
        />
        <button
          onClick={() => onImageChange(null)}
          className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm shadow-md transition-colors"
        >
          ✕
        </button>
      </div>
    );
  }

  return (
    <>
      <div
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all duration-200 ${
          isDragging
            ? 'border-amber-400 bg-amber-50'
            : 'border-gray-300 hover:border-amber-400 hover:bg-amber-50'
        }`}
      >
        <div className="flex flex-col items-center gap-2 text-gray-400">
          <span className="text-5xl">📷</span>
          <p className="font-medium text-gray-600">문제 사진을 끌어다 놓거나 클릭해서 업로드</p>
          <p className="text-xs">JPG · PNG · WEBP 지원</p>
        </div>
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }}
      />
    </>
  );
}
