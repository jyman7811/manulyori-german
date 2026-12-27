window.DEUTSCH_ROADMAP = {
  startDate: "2026-12-27",
  targetEndDate: "2027-02-24",
  totalDays: 60,
  dailyHoursTarget: 8,
  blocks: [
    {
      id: "vocab",
      name: "Block 1 · 어휘 & SRS",
      targetMinutes: 120,
      color: "#2f68c9",
      desc: "전날 어휘 복습(40분) + 신규 60~80단어 암기(80분)"
    },
    {
      id: "grammar",
      name: "Block 2 · 초압축 문법",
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
    { id: "A1", name: "Phase 1 · A1 완전 정복", days: "Day 1–7", vocabGoal: 750, color: "#3b82f6" },
    { id: "A2", name: "Phase 2 · A2 완전 정복", days: "Day 8–14", vocabGoal: 1300, color: "#10b981" },
    { id: "B1", name: "Phase 3 · B1 완전 정복", days: "Day 15–28", vocabGoal: 2500, color: "#f59e0b" },
    { id: "B2", name: "Phase 4 · B2 완성 & 원서", days: "Day 29–60", vocabGoal: 4500, color: "#ef4444" }
  ],
  days: [
    { day: 1, phase: "A1", title: "어순(V2·괄호), 1/4/3격 관사, 인칭대명사", vocabTarget: 70, resources: ["DW Nicos Weg A1 (1–5화)"] },
    { day: 2, phase: "A1", title: "화법조동사 6개, 소유관사, 명령형", vocabTarget: 70, resources: ["DW Nicos Weg A1 (6–10화)"] },
    { day: 3, phase: "A1", title: "분리·비분리동사, 부정(nicht/kein), 시간·장소 전치사", vocabTarget: 70, resources: ["DW Nicos Weg A1 (11–14화)"] },
    { day: 4, phase: "A1", title: "현재완료 Perfekt (haben vs sein, 불규칙 P.II 50개)", vocabTarget: 75, resources: ["Verbformen.de Perfekt 드릴"] },
    { day: 5, phase: "A1", title: "haben/sein 과거형, 의문사, 등위접속사(und/aber/denn)", vocabTarget: 75, resources: ["Easy German Super Easy"] },
    { day: 6, phase: "A1", title: "A1 집중 청취·쉐도잉 + 실전 일상 롤플레이 3종", vocabTarget: 70, resources: ["DW Nicos Weg A1 완주"] },
    { day: 7, phase: "A1", title: "[Week 1 복습 & A1 종합 테스트] 오답 박멸", vocabTarget: 0, resources: ["누적 어휘 SRS 총복습"] },

    { day: 8, phase: "A2", title: "부문장 핵심 (weil, dass, wenn, ob — 동사 맨 끝)", vocabTarget: 75, resources: ["DW Nicos Weg A2"] },
    { day: 9, phase: "A2", title: "재귀동사(3/4격) + 2방향 전치사(Wo? 3격 vs Wohin? 4격)", vocabTarget: 75, resources: ["DW Nicos Weg A2"] },
    { day: 10, phase: "A2", title: "형용사 어미변화(Adjektivdeklination) 집중 드릴", vocabTarget: 75, resources: ["형용사 변화표 집중 암기"] },
    { day: 11, phase: "A2", title: "비교급·최상급(als/wie) + 지시·부정대명사", vocabTarget: 75, resources: ["Easy German A2"] },
    { day: 12, phase: "A2", title: "과거시제 Präteritum (화법조동사 + 불규칙 60개) & als vs wenn", vocabTarget: 75, resources: ["Nachrichtenleicht 입문"] },
    { day: 13, phase: "A2", title: "2격(Genitiv) & 2격 전치사 + 접속법 2식 기초(würde/hätte/wäre)", vocabTarget: 75, resources: ["Nachrichtenleicht 2편"] },
    { day: 14, phase: "A2", title: "[Week 2 복습 & A2 종합 테스트] 쉬운 뉴스 3편 완독", vocabTarget: 0, resources: ["Nachrichtenleicht.de"] },

    { day: 15, phase: "B1", title: "관계대명사 1 (1/4/3격 관계절 + wo/was)", vocabTarget: 80, resources: ["DW Nicos Weg B1"] },
    { day: 16, phase: "B1", title: "관계대명사 2 (2격 dessen/deren + 전치사+관계대명사)", vocabTarget: 80, resources: ["DW Top-Thema 1편"] },
    { day: 17, phase: "B1", title: "zu+부정사 & 목적·대체·부정 구문(um...zu, ohne...zu, damit)", vocabTarget: 80, resources: ["DW Top-Thema 1편"] },
    { day: 18, phase: "B1", title: "동사+전치사 필수 60선 + da-/wo- 대명부사", vocabTarget: 80, resources: ["동사+전치사 집중 암기"] },
    { day: 19, phase: "B1", title: "수동태 1 (Vorgangspassiv 현재·과거·완료 + 화법조동사)", vocabTarget: 80, resources: ["DW Top-Thema 2편"] },
    { day: 20, phase: "B1", title: "수동태 2 (Zustandspassiv) + DW Top-Thema 요약", vocabTarget: 80, resources: ["DW Top-Thema 2편"] },
    { day: 21, phase: "B1", title: "[Week 3 복습 & B1 중간 점검] 150단어 의견 작문", vocabTarget: 0, resources: ["누적 어휘 SRS 총복습"] },

    { day: 22, phase: "B1", title: "과거완료(Plusquamperfekt) + 시간 접속사 총정리", vocabTarget: 80, resources: ["DW Top-Thema 2편"] },
    { day: 23, phase: "B1", title: "2부 접속사 (entweder...oder, je...desto, sowohl...als auch)", vocabTarget: 80, resources: ["Easy German Podcast"] },
    { day: 24, phase: "B1", title: "접속법 2식 확장 — 과거 비현실 가정법(hätte/wäre + P.II)", vocabTarget: 80, resources: ["DW Top-Thema 2편"] },
    { day: 25, phase: "B1", title: "현재분사(Partizip I) & 과거분사(Partizip II) 형용사적 용법", vocabTarget: 80, resources: ["쉬운 독일어 단편 읽기"] },
    { day: 26, phase: "B1", title: "DW Top-Thema 3편 + Pro/Kontra 찬반 말하기 롤플레이", vocabTarget: 80, resources: ["DW Top-Thema"] },
    { day: 27, phase: "B1", title: "청소년 소설 챕터 읽기 + 180단어 에세이 첨삭", vocabTarget: 80, resources: ["독일어 단편 원서"] },
    { day: 28, phase: "B1", title: "[Week 4 복습 & B1 졸업 테스트] 전 영역 B1 검증", vocabTarget: 0, resources: ["B1 모의 테스트"] },

    { day: 29, phase: "B2", title: "명사화(Nominalisierung) ↔ 문장화 1 (인과·양보)", vocabTarget: 80, resources: ["Tagesschau 입문"] },
    { day: 30, phase: "B2", title: "명사화 ↔ 문장화 2 (시간·조건·목적)", vocabTarget: 80, resources: ["DW Video-Thema B2"] },
    { day: 31, phase: "B2", title: "확장 분사구문(Erweiterte Partizipialattribute) 집중 훈련", vocabTarget: 80, resources: ["Tagesschau 구문 해부"] },
    { day: 32, phase: "B2", title: "고급 접속사·접속부사(dennoch, allerdings, insofern, indem)", vocabTarget: 80, resources: ["ZEIT Online 기사 1편"] },
    { day: 33, phase: "B2", title: "es의 특수 용법(상관어 Korrelat) & 어순 강조(Tekamolo)", vocabTarget: 80, resources: ["DW Video-Thema B2"] },
    { day: 34, phase: "B2", title: "Tagesschau 기사 2편 정독 + 구문 해부 & 요약문", vocabTarget: 80, resources: ["Tagesschau.de"] },
    { day: 35, phase: "B2", title: "[Week 5 복습 & B2 구문 변환 테스트]", vocabTarget: 0, resources: ["누적 어휘 SRS 총복습"] },

    { day: 36, phase: "B2", title: "접속법 1식(Konjunktiv I) — 뉴스 간접화법 완전 정복", vocabTarget: 80, resources: ["Tagesschau 간접화법 분석"] },
    { day: 37, phase: "B2", title: "주관적 화법조동사(추측 muss/dürfte & 전언 soll/will)", vocabTarget: 80, resources: ["ZEIT / Spiegel 기사"] },
    { day: 38, phase: "B2", title: "기능동사구(Nomen-Verb-Verbindungen) 핵심 80선", vocabTarget: 80, resources: ["DWDS 연어 사전"] },
    { day: 39, phase: "B2", title: "수동태 대체 표현(sich lassen, sein+zu, -bar) + Futur 추측", vocabTarget: 80, resources: ["DW Video-Thema B2"] },
    { day: 40, phase: "B2", title: "동사 접두어(be-/ver-/er-/ent-/zer-) & 파생어 해독 원리", vocabTarget: 80, resources: ["Süddeutsche Zeitung"] },
    { day: 41, phase: "B2", title: "ZEIT/Spiegel 사설 정독 + 200단어 논평 작문 첨삭", vocabTarget: 80, resources: ["ZEIT Online"] },
    { day: 42, phase: "B2", title: "[Week 6 복습 & B2 문법 총결산 테스트]", vocabTarget: 0, resources: ["B2 문법 총정리"] },

    { day: 43, phase: "B2", title: "심화 주제 1: 기술·AI·미디어 (기사 정독 + 어휘)", vocabTarget: 75, resources: ["Tagesschau / ZEIT"] },
    { day: 44, phase: "B2", title: "심화 주제 1: 기술·AI·미디어 (찬반 토론 + 250단어 에세이)", vocabTarget: 75, resources: ["채팅 토론 롤플레이"] },
    { day: 45, phase: "B2", title: "심화 주제 2: 환경·에너지·사회 (기사 정독 + 어휘)", vocabTarget: 75, resources: ["Tagesschau / ZEIT"] },
    { day: 46, phase: "B2", title: "심화 주제 2: 환경·에너지·사회 (찬반 토론 + 250단어 에세이)", vocabTarget: 75, resources: ["채팅 토론 롤플레이"] },
    { day: 47, phase: "B2", title: "심화 주제 3: 직장·교육·경제 (기사 정독 + 어휘)", vocabTarget: 75, resources: ["Süddeutsche Zeitung"] },
    { day: 48, phase: "B2", title: "심화 주제 3: 직장·교육·경제 (찬반 토론 + 250단어 에세이)", vocabTarget: 75, resources: ["채팅 토론 롤플레이"] },
    { day: 49, phase: "B2", title: "독일어 원서 집중 독파 1 (Tschick / Der Vorleser 등 40쪽)", vocabTarget: 60, resources: ["독일어 현대 원서"] },
    { day: 50, phase: "B2", title: "독일어 원서 집중 독파 2 (40쪽 + 독일어 줄거리 요약)", vocabTarget: 60, resources: ["독일어 현대 원서"] },
    { day: 51, phase: "B2", title: "[Week 7 복습] 4,300단어 취약 SRS 집중 + 3분 발표", vocabTarget: 0, resources: ["SRS 취약 어휘 집중"] },

    { day: 52, phase: "B2", title: "원서 집중 독파 3 + 뉴스 2편 청취 요약", vocabTarget: 50, resources: ["원서 + Tagesschau"] },
    { day: 53, phase: "B2", title: "원서 집중 독파 4 + 뉴스 2편 청취 요약", vocabTarget: 50, resources: ["원서 + Tagesschau"] },
    { day: 54, phase: "B2", title: "원서 완독 마무리 & 300단어 독후감 정밀 첨삭", vocabTarget: 50, resources: ["원서 완독!"] },
    { day: 55, phase: "B2", title: "실전 회화 집중 1: 즉흥 시사 토론 & 논증 표현 체화", vocabTarget: 50, resources: ["채팅 즉흥 토론"] },
    { day: 56, phase: "B2", title: "실전 회화 집중 2: 반박·양보·설득 고급 회화 드릴", vocabTarget: 50, resources: ["채팅 즉흥 토론"] },
    { day: 57, phase: "B2", title: "B2 실전 모의평가 1회 (독해 · 작문 · 회화)", vocabTarget: 0, resources: ["B2 실전 평가"] },
    { day: 58, phase: "B2", title: "B2 실전 모의평가 2회 + 정밀 피드백", vocabTarget: 0, resources: ["B2 실전 평가"] },
    { day: 59, phase: "B2", title: "최종 오답 노트 & 고질적 문법 실수 최종 점검", vocabTarget: 0, resources: ["오답 노트 총결산"] },
    { day: 60, phase: "B2", title: "B2 졸업 평가 & C1/원서 자유독서 플랜 수립", vocabTarget: 0, resources: ["60일 완주 달성!"] }
  ]
};
