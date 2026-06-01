import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

export async function POST(request: NextRequest) {
  try {
    const { imageBase64, subject, count } = await request.json();

    if (!imageBase64 || !subject || !count) {
      return NextResponse.json({ error: '필수 항목이 누락되었습니다.' }, { status: 400 });
    }
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({ error: 'OpenAI API 키가 설정되지 않았습니다. .env.local 파일을 확인해주세요.' }, { status: 500 });
    }

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    const prompt = `당신은 한국 중학교 ${subject} 교육 전문가 AI입니다.
업로드된 문제 이미지를 분석하고, 아래 JSON 형식으로만 한국어 응답을 반환해주세요. JSON 외 다른 텍스트는 절대 포함하지 마세요.

{
  "topic": "문제의 구체적인 주제 (예: 이차방정식의 풀이)",
  "analysis": "문제 유형, 출제 의도, 핵심 개념을 2~3문장으로 분석",
  "concepts": ["핵심개념1", "핵심개념2", "핵심개념3", "핵심개념4", "핵심개념5"],
  "conceptSummary": "해당 단원의 전체 핵심 내용을 3~5문장으로 요약",
  "generatedProblems": [
    {
      "question": "문제 내용 (문제 번호 제외)",
      "type": "multiple_choice",
      "options": ["① 보기1", "② 보기2", "③ 보기3", "④ 보기4", "⑤ 보기5"],
      "answer": "③ 보기3",
      "explanation": "왜 이 답이 정답인지 2~3문장 해설"
    }
  ],
  "fillInBlanks": [
    {
      "sentence": "( )은/는 ( )을/를 의미한다.",
      "blanks": ["첫번째빈칸정답", "두번째빈칸정답"],
      "answer": "완성된 전체 문장"
    }
  ]
}

규칙:
- generatedProblems는 정확히 ${count}개 (객관식 5지선다 위주, 필요시 단답형 포함)
- fillInBlanks는 정확히 10개 (단원 핵심 개념 관련 빈칸)
- 모든 문제는 중학교 수준, 업로드 문제와 유사한 유형/난이도
- type이 "short_answer"면 options 필드 생략`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image_url',
              image_url: {
                url: `data:image/jpeg;base64,${imageBase64}`,
                detail: 'high',
              },
            },
            { type: 'text', text: prompt },
          ],
        },
      ],
      response_format: { type: 'json_object' },
      max_tokens: 4096,
    });

    const content = response.choices[0].message.content;
    if (!content) {
      return NextResponse.json({ error: 'AI 응답이 비어있습니다.' }, { status: 500 });
    }

    return NextResponse.json(JSON.parse(content));
  } catch (error) {
    console.error('Generate error:', error);
    if (error instanceof OpenAI.APIError) {
      return NextResponse.json(
        { error: `OpenAI 오류: ${error.message}` },
        { status: error.status ?? 500 }
      );
    }
    return NextResponse.json({ error: '문제 생성 중 오류가 발생했습니다.' }, { status: 500 });
  }
}
