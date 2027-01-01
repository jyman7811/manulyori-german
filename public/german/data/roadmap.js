window.DEUTSCH_ROADMAP = {
  startDate: "2026-12-27",
  targetEndDate: "2027-03-26",
  totalDays: 90,
  dailyHoursTarget: 8,
  blocks: [
    {
      id: "vocab",
      name: "Block 1 · 어휘 & 복습",
      targetMinutes: 120,
      color: "#2f68c9",
      desc: "전날 어휘 복습(45분) + 신규 50~60단어 암기(75분)"
    },
    {
      id: "grammar",
      name: "Block 2 · 핵심 문법",
      targetMinutes: 120,
      color: "#7d4fc0",
      desc: "핵심 문법 정복(45분) + 연습문제 & 문장 변환 드릴(75분)"
    },
    {
      id: "input",
      name: "Block 3 · 독해 & 쉐도잉",
      targetMinutes: 120,
      color: "#2a8f60",
      desc: "지문·뉴스 정독(60분) + 원어민 음성 듣기 & 따라 읽기(60분)"
    },
    {
      id: "output",
      name: "Block 4 · 작문 & 회화",
      targetMinutes: 120,
      color: "#c98a12",
      desc: "작문 제출·첨삭(50분) + 롤플레이·독백(40분) + 오답 정리(30분)"
    }
  ],
  phases: [
    { id: "A1", name: "Phase 1 · A1 완전 정복", days: "Day 1–14", vocabGoal: 650, color: "#3b82f6" },
    { id: "A2", name: "Phase 2 · A2 완전 정복", days: "Day 15–28", vocabGoal: 1280, color: "#10b981" },
    { id: "B1", name: "Phase 3 · B1 완전 정복", days: "Day 29–49", vocabGoal: 2420, color: "#f59e0b" },
    { id: "B2", name: "Phase 4 · B2 완성 & 원서", days: "Day 50–90", vocabGoal: 4370, color: "#ef4444" }
  ],
  days: [
    // ---- Phase 1 · A1 (Day 1–14 · 2주 · 총 650단어) ----
    { day: 1, phase: "A1", title: "동사 현재형 인칭 변화 & V2 어순(평서문·문장 괄호)", vocabTarget: 55, resources: ["DW Nicos Weg A1 (1–3화)"] },
    { day: 2, phase: "A1", title: "1·4·3격 관사 변화표 & 인칭대명사 완전 정복", vocabTarget: 55, resources: ["DW Nicos Weg A1 (4–6화)"] },
    { day: 3, phase: "A1", title: "화법조동사 6개 (Modalverben) & 문장 괄호 집중 훈련", vocabTarget: 55, resources: ["DW Nicos Weg A1 (7–8화)"] },
    { day: 4, phase: "A1", title: "소유관사 (Possessivartikel) & 명령형 (Imperativ)", vocabTarget: 55, resources: ["DW Nicos Weg A1 (9–10화)"] },
    { day: 5, phase: "A1", title: "분리·비분리동사 & 부정어(nicht vs kein) 위치 공식", vocabTarget: 55, resources: ["DW Nicos Weg A1 (11–12화)"] },
    { day: 6, phase: "A1", title: "필수 시간·장소 전치사 (am/im/um · 3격/4격 전치사)", vocabTarget: 55, resources: ["DW Nicos Weg A1 (13–14화)"] },
    { day: 7, phase: "A1", title: "[Week 1 복습 & A1 중간 점검] 누적 330단어 & 전반부 문법 총복습", vocabTarget: 0, resources: ["Week 1 누적 어휘 총복습"] },

    { day: 8, phase: "A1", title: "현재완료 Perfekt 1 — 문장 괄호 & haben vs sein 구분", vocabTarget: 55, resources: ["Verbformen.de Perfekt 입문"] },
    { day: 9, phase: "A1", title: "현재완료 Perfekt 2 — 과거분사(P.II) 5대 패턴 & 불규칙 핵심", vocabTarget: 55, resources: ["Verbformen.de 불규칙 P.II 드릴"] },
    { day: 10, phase: "A1", title: "haben/sein 과거형(hatte/war) & W-의문사 · 반박 doch", vocabTarget: 55, resources: ["Easy German Super Easy"] },
    { day: 11, phase: "A1", title: "0번 자리 등위접속사(ADUSO) & 상태·시간 표현 확장", vocabTarget: 55, resources: ["Easy German Super Easy"] },
    { day: 12, phase: "A1", title: "실전 회화 문법 — es gibt(+4격) · 현지 시각 & 서수 날짜", vocabTarget: 50, resources: ["DW Nicos Weg A1 마무리"] },
    { day: 13, phase: "A1", title: "3격 회화 동사 · 정중 요청 & 일상 롤플레이 3종 쉐도잉", vocabTarget: 50, resources: ["DW Nicos Weg A1 완주"] },
    { day: 14, phase: "A1", title: "[Week 2 복습 & A1 졸업 테스트] 650단어 총결산 & 30문항 모의고사", vocabTarget: 0, resources: ["A1 650단어 총복습"] },

    // ---- Phase 2 · A2 (Day 15–28 · 2주 · +630단어 / 누적 1,280) ----
    { day: 15, phase: "A2", title: "부문장 1 — weil / dass (접속사 + 동사 맨 끝)", vocabTarget: 55, resources: ["DW Nicos Weg A2 (1–3화)"] },
    { day: 16, phase: "A2", title: "부문장 2 — wenn / ob / 간접의문문 & 부문장+주절 도치", vocabTarget: 55, resources: ["DW Nicos Weg A2 (4–6화)"] },
    { day: 17, phase: "A2", title: "재귀동사 (Reflexive Verben) 4격 vs 3격 집중 정복", vocabTarget: 55, resources: ["DW Nicos Weg A2 (7–9화)"] },
    { day: 18, phase: "A2", title: "2방향 전치사 (Wechselpräpositionen — Wo? 3격 vs Wohin? 4격)", vocabTarget: 55, resources: ["위치·이동 동사 짝(stehen/stellen)"] },
    { day: 19, phase: "A2", title: "형용사 어미변화 1 — 정관사 뒤(약변화) & 부정관사 뒤(혼합변화)", vocabTarget: 55, resources: ["형용사 어미변화 집중 드릴"] },
    { day: 20, phase: "A2", title: "형용사 어미변화 2 — 무관사(강변화) & 실전 묘사 훈련", vocabTarget: 55, resources: ["DW Nicos Weg A2 (10–12화)"] },
    { day: 21, phase: "A2", title: "[Week 3 복습 & A2 중간 점검] 누적 어휘 복습 & 부문장·형용사 드릴", vocabTarget: 0, resources: ["Week 3 누적 어휘 총복습"] },

    { day: 22, phase: "A2", title: "비교급·최상급 (Komparativ/Superlativ, als vs wie)", vocabTarget: 50, resources: ["Easy German A2"] },
    { day: 23, phase: "A2", title: "지시대명사(dieser/welcher) & 부정대명사(man/jemand/etwas)", vocabTarget: 50, resources: ["DW Nicos Weg A2 (13–15화)"] },
    { day: 24, phase: "A2", title: "과거시제 Präteritum 1 — 화법조동사 & 규칙·혼합 과거형", vocabTarget: 50, resources: ["Nachrichtenleicht 입문"] },
    { day: 25, phase: "A2", title: "과거시제 Präteritum 2 — 불규칙 60선 & als vs wenn 시제 구분", vocabTarget: 50, resources: ["Nachrichtenleicht 2편"] },
    { day: 26, phase: "A2", title: "2격(Genitiv) 소유 표현 & 핵심 2격 전치사(wegen/trotz/während)", vocabTarget: 50, resources: ["Nachrichtenleicht 2편"] },
    { day: 27, phase: "A2", title: "접속법 2식 기초 (würde+원형, hätte, wäre, könnte) & 조언 표현", vocabTarget: 50, resources: ["DW Nicos Weg A2 완주"] },
    { day: 28, phase: "A2", title: "[Week 4 복습 & A2 졸업 테스트] 1,280단어 총결산 & 쉬운 뉴스 완독", vocabTarget: 0, resources: ["Nachrichtenleicht.de"] },

    // ---- Phase 3 · B1 (Day 29–49 · 3주 · +1,140단어 / 누적 2,420) ----
    { day: 29, phase: "B1", title: "관계대명사 1 — 1·4·3격 관계절 & 문장 수식 확장", vocabTarget: 65, resources: ["DW Nicos Weg B1"] },
    { day: 30, phase: "B1", title: "관계대명사 2 — 2격(dessen/deren), 전치사+관계대명사, wo/was", vocabTarget: 65, resources: ["DW Top-Thema 1편"] },
    { day: 31, phase: "B1", title: "zu+부정사 구문 & 목적·대체·부정(um...zu, ohne...zu, statt...zu)", vocabTarget: 65, resources: ["DW Top-Thema 1편"] },
    { day: 32, phase: "B1", title: "damit vs um...zu 주어 비교 & B1 핵심 접속사(obwohl, während, bevor)", vocabTarget: 65, resources: ["DW Top-Thema 1편"] },
    { day: 33, phase: "B1", title: "동사+전치사 필수 60선 1 (4격 지배 핵심 + 질문/답변 패턴)", vocabTarget: 65, resources: ["동사+전치사 집중 암기"] },
    { day: 34, phase: "B1", title: "동사+전치사 필수 60선 2 (3격 지배 핵심 + da-/wo- 대명부사)", vocabTarget: 65, resources: ["동사+전치사 집중 암기"] },
    { day: 35, phase: "B1", title: "[Week 5 복습 & B1 1차 점검] 관계절·전치사 동사 오답 박멸", vocabTarget: 0, resources: ["Week 5 누적 어휘 총복습"] },

    { day: 36, phase: "B1", title: "수동태 1 — 동작수동(Vorgangspassiv) 현재·과거·완료", vocabTarget: 65, resources: ["DW Top-Thema 2편"] },
    { day: 37, phase: "B1", title: "수동태 2 — 화법조동사 수동태 & 상태수동(Zustandspassiv)", vocabTarget: 65, resources: ["DW Top-Thema 2편"] },
    { day: 38, phase: "B1", title: "과거완료(Plusquamperfekt) & 시간 접속사(nachdem/bevor/seitdem)", vocabTarget: 65, resources: ["DW Top-Thema 2편"] },
    { day: 39, phase: "B1", title: "2부 접속사 1 (entweder...oder, weder...noch, sowohl...als auch)", vocabTarget: 65, resources: ["Easy German Podcast"] },
    { day: 40, phase: "B1", title: "2부 접속사 2 (nicht nur...sondern auch, zwar...aber, je...desto)", vocabTarget: 65, resources: ["Easy German Podcast"] },
    { day: 41, phase: "B1", title: "B1 실전 독해·요약 훈련 (DW Top-Thema 2편 + 150단어 의견 작문)", vocabTarget: 65, resources: ["DW Top-Thema"] },
    { day: 42, phase: "B1", title: "[Week 6 복습 & B1 2차 점검] 수동태·시제·2부 접속사 종합 드릴", vocabTarget: 0, resources: ["Week 6 누적 어휘 총복습"] },

    { day: 43, phase: "B1", title: "접속법 2식 확장 — 과거 비현실 가정법(hätte/wäre + P.II)", vocabTarget: 60, resources: ["DW Top-Thema 2편"] },
    { day: 44, phase: "B1", title: "미래시제 Futur I(의지·추측) & brauchen + nicht + zu 구문", vocabTarget: 60, resources: ["DW Top-Thema 2편"] },
    { day: 45, phase: "B1", title: "현재분사(Partizip I) & 과거분사(Partizip II)의 형용사적 용법", vocabTarget: 60, resources: ["쉬운 독일어 단편 읽기"] },
    { day: 46, phase: "B1", title: "n-변화 명사(n-Deklination) & 형용사의 명사화(etwas Gutes)", vocabTarget: 60, resources: ["쉬운 독일어 단편 읽기"] },
    { day: 47, phase: "B1", title: "DW Top-Thema 3편 집중 독해 + Pro/Kontra 찬반 말하기 롤플레이", vocabTarget: 60, resources: ["DW Top-Thema"] },
    { day: 48, phase: "B1", title: "청소년 소설 챕터 읽기 + 180단어 의견 에세이 정밀 첨삭", vocabTarget: 60, resources: ["독일어 단편 원서"] },
    { day: 49, phase: "B1", title: "[Week 7 복습 & B1 졸업 테스트] 2,420단어 총결산 & B1 전 영역 검증", vocabTarget: 0, resources: ["B1 모의 테스트"] },

    // ---- Phase 4 · B2 (Day 50–90 · 약 6주 · +1,950단어 / 누적 4,370) ----
    { day: 50, phase: "B2", title: "명사화(Nominalisierung) ↔ 문장화 1 (인과: wegen/aufgrund)", vocabTarget: 60, resources: ["Tagesschau 입문"] },
    { day: 51, phase: "B2", title: "명사화 ↔ 문장화 2 (양보·조건: trotz/bei/im Falle)", vocabTarget: 60, resources: ["DW Video-Thema B2"] },
    { day: 52, phase: "B2", title: "명사화 ↔ 문장화 3 (시간·목적: vor/nach/während/zur)", vocabTarget: 60, resources: ["DW Video-Thema B2"] },
    { day: 53, phase: "B2", title: "확장 분사구문(Erweiterte Partizipialattribute) 1 — 구조 해부", vocabTarget: 60, resources: ["Tagesschau 구문 해부"] },
    { day: 54, phase: "B2", title: "확장 분사구문 2 — 관계절 ↔ 분사구문 자유 변환 훈련", vocabTarget: 60, resources: ["ZEIT Online 기사 1편"] },
    { day: 55, phase: "B2", title: "고급 접속사·접속부사 1 (dennoch, allerdings, hingegen, folglich)", vocabTarget: 60, resources: ["ZEIT Online 기사 1편"] },
    { day: 56, phase: "B2", title: "[Week 8 복습] 명사화·분사구문 변환 테스트 & 주간 어휘 복습", vocabTarget: 0, resources: ["Week 8 누적 어휘 총복습"] },

    { day: 57, phase: "B2", title: "고급 접속사·접속부사 2 (indem, insofern, sofern, geschweige denn)", vocabTarget: 60, resources: ["DW Video-Thema B2"] },
    { day: 58, phase: "B2", title: "es의 특수 용법(상관어 Korrelat · 형식주어) & 강조 구문", vocabTarget: 60, resources: ["DW Video-Thema B2"] },
    { day: 59, phase: "B2", title: "어순의 미학 — Tekamolo · 부정 위치 · 문장 끝 초점(Nachfeld)", vocabTarget: 60, resources: ["Tagesschau.de"] },
    { day: 60, phase: "B2", title: "접속법 1식(Konjunktiv I) 1 — 뉴스 간접화법 기본 원리", vocabTarget: 60, resources: ["Tagesschau 간접화법 분석"] },
    { day: 61, phase: "B2", title: "접속법 1식 2 — K.II 대체 규칙 & 기사 2편 간접화법 요약", vocabTarget: 60, resources: ["Tagesschau.de"] },
    { day: 62, phase: "B2", title: "주관적 화법조동사 (추측 muss/dürfte/könnte & 전언 soll/will)", vocabTarget: 60, resources: ["ZEIT / Spiegel 기사"] },
    { day: 63, phase: "B2", title: "[Week 9 복습] 간접화법·주관적 화법조동사 종합 드릴", vocabTarget: 0, resources: ["Week 9 누적 어휘 총복습"] },

    { day: 64, phase: "B2", title: "기능동사구(Nomen-Verb-Verbindungen) 1 — 뉴스·논설 핵심 40선", vocabTarget: 60, resources: ["DWDS 연어 사전"] },
    { day: 65, phase: "B2", title: "기능동사구 2 — 비즈니스·토론 핵심 40선 & 문장 치환", vocabTarget: 60, resources: ["DWDS 연어 사전"] },
    { day: 66, phase: "B2", title: "수동태 대체 표현 (sich lassen, sein+zu, -bar/-lich, bekommen+P.II)", vocabTarget: 60, resources: ["DW Video-Thema B2"] },
    { day: 67, phase: "B2", title: "동사 접두어 해독 1 (be-/ver-/er- 어휘 폭발 원리)", vocabTarget: 60, resources: ["Süddeutsche Zeitung"] },
    { day: 68, phase: "B2", title: "동사 접두어 해독 2 (ent-/zer-/miss-/um-/über- 분리·비분리 구분)", vocabTarget: 60, resources: ["Süddeutsche Zeitung"] },
    { day: 69, phase: "B2", title: "ZEIT/Spiegel 사설 정독 + 200단어 논평 작문 정밀 첨삭", vocabTarget: 60, resources: ["ZEIT Online"] },
    { day: 70, phase: "B2", title: "[Week 10 복습 & B2 문법 총결산] 전 문법 취약점 집중 점검", vocabTarget: 0, resources: ["B2 문법 총정리"] },

    { day: 71, phase: "B2", title: "심화 주제 1: 기술·AI·미디어 — 기사 정독 & 핵심 어휘", vocabTarget: 60, resources: ["Tagesschau / ZEIT"] },
    { day: 72, phase: "B2", title: "심화 주제 1: 기술·AI·미디어 — 찬반 토론 & 250단어 에세이", vocabTarget: 60, resources: ["채팅 토론 롤플레이"] },
    { day: 73, phase: "B2", title: "심화 주제 2: 환경·에너지·사회 — 기사 정독 & 핵심 어휘", vocabTarget: 60, resources: ["Tagesschau / ZEIT"] },
    { day: 74, phase: "B2", title: "심화 주제 2: 환경·에너지·사회 — 찬반 토론 & 250단어 에세이", vocabTarget: 60, resources: ["채팅 토론 롤플레이"] },
    { day: 75, phase: "B2", title: "심화 주제 3: 직장·교육·경제 — 기사 정독 & 핵심 어휘", vocabTarget: 60, resources: ["Süddeutsche Zeitung"] },
    { day: 76, phase: "B2", title: "심화 주제 3: 직장·교육·경제 — 찬반 토론 & 250단어 에세이", vocabTarget: 60, resources: ["채팅 토론 롤플레이"] },
    { day: 77, phase: "B2", title: "[Week 11 복습] 시사 주제 3종 핵심 논증 표현 & 3분 발표", vocabTarget: 0, resources: ["취약 어휘 집중 복습"] },

    { day: 78, phase: "B2", title: "심화 주제 4: 문화·건강·생활윤리 — 기사 정독 & 논설 요약", vocabTarget: 60, resources: ["ZEIT / Deutschlandfunk"] },
    { day: 79, phase: "B2", title: "독일어 원서 집중 독파 1 (Tschick / Der Vorleser 등 30쪽)", vocabTarget: 60, resources: ["독일어 현대 원서"] },
    { day: 80, phase: "B2", title: "독일어 원서 집중 독파 2 (30쪽 + 독일어 줄거리 요약)", vocabTarget: 60, resources: ["독일어 현대 원서"] },
    { day: 81, phase: "B2", title: "독일어 원서 집중 독파 3 (30쪽 + 인물·갈등 분석 작문)", vocabTarget: 55, resources: ["독일어 현대 원서"] },
    { day: 82, phase: "B2", title: "독일어 원서 집중 독파 4 + Tagesschau 2편 청취 요약", vocabTarget: 55, resources: ["원서 + Tagesschau"] },
    { day: 83, phase: "B2", title: "원서 완독 마무리 & 300단어 독후감 정밀 첨삭", vocabTarget: 55, resources: ["원서 완독!"] },
    { day: 84, phase: "B2", title: "[Week 12 복습] 4,000+ 누적 취약 어휘 총정리 & 발음 교정", vocabTarget: 0, resources: ["취약 어휘 집중 복습"] },

    { day: 85, phase: "B2", title: "실전 회화 집중 1 — 즉흥 시사 토론 & 논증 연결어 체화", vocabTarget: 55, resources: ["채팅 즉흥 토론"] },
    { day: 86, phase: "B2", title: "실전 회화 집중 2 — 반박·양보·설득 & 프레젠테이션 훈련", vocabTarget: 55, resources: ["채팅 즉흥 토론"] },
    { day: 87, phase: "B2", title: "실전 작문 집중 — 공식 항의서·제안서·찬반 에세이 마무리", vocabTarget: 55, resources: ["B2 실전 작문 템플릿"] },
    { day: 88, phase: "B2", title: "B2 실전 모의평가 1회 (독해 · 청취 · 작문 · 회화)", vocabTarget: 0, resources: ["B2 실전 평가"] },
    { day: 89, phase: "B2", title: "B2 실전 모의평가 2회 & 최종 오답 노트 총결산", vocabTarget: 0, resources: ["오답 노트 총결산"] },
    { day: 90, phase: "B2", title: "B2 졸업 평가 & C1/원서 자유독서 플랜 수립 (90일 완주!)", vocabTarget: 0, resources: ["90일 완주 달성!"] }
  ]
};
