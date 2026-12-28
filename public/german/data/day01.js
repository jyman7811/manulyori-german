window.DEUTSCH_DAYS = window.DEUTSCH_DAYS || {};

window.DEUTSCH_DAYS[1] = {
  day: 1,
  phase: "A1",
  title: "Day 1 · 어순(V2·괄호), 1/4/3격 관사, 인칭대명사",
  summary: "독일어 문장의 뼈대인 동사 2번 자리(V2)와 1·4·3격 관사/대명사 변화를 완전히 익히고, A1 핵심 70단어를 암기합니다.",
  checklist: [
    "Block 1: 핵심 어휘 70단어 1회독 + 성별(der/die/das) 암기",
    "Block 2: V2 어순 · 1/4/3격 관사 · 인칭대명사 문법 정리 + 20문제 풀기",
    "Block 3: 독해 2편 정독 + 독일어 음성 쉐도잉 + DW Nicos Weg A1 1~5화",
    "Block 4: 작문 6문장 작성(채팅 첨삭 요청) + 베를린 카페 롤플레이"
  ],

  vocab: [
    // 1. 일상 & 시간 (18)
    { id: "d1-01", cat: "일상·시간", type: "noun", article: "der", word: "Alltag", plural: "-", meaning: "일상", example: "Mein Alltag ist sehr intensiv.", exampleKo: "내 일상은 매우 빡빡하다." },
    { id: "d1-02", cat: "일상·시간", type: "noun", article: "der", word: "Tag", plural: "die Tage", meaning: "날, 하루", example: "Ich lerne jeden Tag Deutsch.", exampleKo: "나는 매일 독일어를 공부한다." },
    { id: "d1-03", cat: "일상·시간", type: "noun", article: "der", word: "Morgen", plural: "die Morgen", meaning: "아침", example: "Am Morgen trinke ich einen Kaffee.", exampleKo: "아침에 나는 커피를 한 잔 마신다." },
    { id: "d1-04", cat: "일상·시간", type: "noun", article: "der", word: "Vormittag", plural: "die Vormittage", meaning: "오전", example: "Am Vormittag lerne ich neue Wörter.", exampleKo: "오전에 나는 새 단어들을 외운다." },
    { id: "d1-05", cat: "일상·시간", type: "noun", article: "der", word: "Mittag", plural: "die Mittage", meaning: "점심, 정오", example: "Zu Mittag esse ich schnell etwas.", exampleKo: "점심에는 간단히 무언가를 먹는다." },
    { id: "d1-06", cat: "일상·시간", type: "noun", article: "der", word: "Nachmittag", plural: "die Nachmittage", meaning: "오후", example: "Am Nachmittag lese ich deutsche Texte.", exampleKo: "오후에 나는 독일어 지문들을 읽는다." },
    { id: "d1-07", cat: "일상·시간", type: "noun", article: "der", word: "Abend", plural: "die Abende", meaning: "저녁", example: "Am Abend wiederhole ich die Grammatik.", exampleKo: "저녁에 나는 문법을 복습한다." },
    { id: "d1-08", cat: "일상·시간", type: "noun", article: "die", word: "Nacht", plural: "die Nächte", meaning: "밤", example: "Gute Nacht! Bis morgen.", exampleKo: "잘 자요! 내일 봐요." },
    { id: "d1-09", cat: "일상·시간", type: "noun", article: "die", word: "Woche", plural: "die Wochen", meaning: "주(week)", example: "In acht Wochen erreiche ich B2.", exampleKo: "8주 안에 나는 B2에 도달한다." },
    { id: "d1-10", cat: "일상·시간", type: "noun", article: "das", word: "Wochenende", plural: "die Wochenenden", meaning: "주말", example: "Am Wochenende mache ich einen Test.", exampleKo: "주말에 나는 테스트를 본다." },
    { id: "d1-11", cat: "일상·시간", type: "noun", article: "der", word: "Monat", plural: "die Monate", meaning: "달, 월", example: "Zwei Monate sind genug Zeit für mich.", exampleKo: "두 달은 나에게 충분한 시간이다." },
    { id: "d1-12", cat: "일상·시간", type: "noun", article: "das", word: "Jahr", plural: "die Jahre", meaning: "해, 년", example: "Nächstes Jahr reise ich nach Deutschland.", exampleKo: "내년에 나는 독일로 여행한다." },
    { id: "d1-13", cat: "일상·시간", type: "noun", article: "die", word: "Zeit", plural: "die Zeiten", meaning: "시간", example: "Ich habe heute viel Zeit.", exampleKo: "나는 오늘 시간이 많다." },
    { id: "d1-14", cat: "일상·시간", type: "noun", article: "die", word: "Stunde", plural: "die Stunden", meaning: "시간(1시간 단위)", example: "Ich lerne acht Stunden pro Tag.", exampleKo: "나는 하루에 8시간 공부한다." },
    { id: "d1-15", cat: "일상·시간", type: "noun", article: "die", word: "Minute", plural: "die Minuten", meaning: "분", example: "Die Pause dauert zehn Minuten.", exampleKo: "휴식 시간은 10분 걸린다." },
    { id: "d1-16", cat: "일상·시간", type: "noun", article: "die", word: "Uhr", plural: "die Uhren", meaning: "시계, ~시", example: "Es ist schon neun Uhr.", exampleKo: "벌써 9시다." },
    { id: "d1-17", cat: "일상·시간", type: "noun", article: "der", word: "Termin", plural: "die Termine", meaning: "약속, 일정", example: "Hast du morgen einen Termin?", exampleKo: "너 내일 약속(일정) 있니?" },
    { id: "d1-18", cat: "일상·시간", type: "noun", article: "die", word: "Pause", plural: "die Pausen", meaning: "휴식, 쉬는 시간", example: "Nach zwei Stunden mache ich eine Pause.", exampleKo: "두 시간 후에 나는 휴식을 취한다." },

    // 2. 사람·생활·학습·장소 (18)
    { id: "d1-19", cat: "사람·생활", type: "noun", article: "der", word: "Mensch", plural: "die Menschen", meaning: "사람, 인간", example: "Ich möchte mit Menschen aus Berlin sprechen.", exampleKo: "나는 베를린 사람들과 이야기하고 싶다." },
    { id: "d1-20", cat: "사람·생활", type: "noun", article: "der", word: "Freund", plural: "die Freunde", meaning: "친구(남), 남자친구", example: "Ich helfe meinem Freund.", exampleKo: "나는 내 친구를 돕는다." },
    { id: "d1-21", cat: "사람·생활", type: "noun", article: "die", word: "Freundin", plural: "die Freundinnen", meaning: "친구(여), 여자친구", example: "Meine Freundin wohnt in München.", exampleKo: "내 여자 친구는 뮌헨에 산다." },
    { id: "d1-22", cat: "사람·생활", type: "noun", article: "die", word: "Familie", plural: "die Familien", meaning: "가족", example: "Meine Familie lebt in Korea.", exampleKo: "우리 가족은 한국에 산다." },
    { id: "d1-23", cat: "사람·생활", type: "noun", article: "die", word: "Sprache", plural: "die Sprachen", meaning: "언어", example: "Deutsch ist eine logische Sprache.", exampleKo: "독일어는 논리적인 언어다." },
    { id: "d1-24", cat: "사람·생활", type: "noun", article: "das", word: "Wort", plural: "die Wörter (단어) / die Worte (말)", meaning: "단어, 말", example: "Ich lerne heute siebzig neue Wörter.", exampleKo: "나는 오늘 새 단어 70개를 외운다." },
    { id: "d1-25", cat: "사람·생활", type: "noun", article: "der", word: "Satz", plural: "die Sätze", meaning: "문장", example: "Ich verstehe diesen Satz sehr gut.", exampleKo: "나는 이 문장을 아주 잘 이해한다." },
    { id: "d1-26", cat: "사람·생활", type: "noun", article: "das", word: "Buch", plural: "die Bücher", meaning: "책", example: "Ich lese bald ein deutsches Buch.", exampleKo: "나는 곧 독일어 책을 읽을 것이다." },
    { id: "d1-27", cat: "사람·생활", type: "noun", article: "die", word: "Frage", plural: "die Fragen", meaning: "질문", example: "Ich habe noch eine Frage.", exampleKo: "질문이 하나 더 있어요." },
    { id: "d1-28", cat: "사람·생활", type: "noun", article: "die", word: "Antwort", plural: "die Antworten", meaning: "대답", example: "Die Antwort ist genau richtig.", exampleKo: "그 대답은 정확히 맞다." },
    { id: "d1-29", cat: "사람·생활", type: "noun", article: "das", word: "Ziel", plural: "die Ziele", meaning: "목표", example: "Mein Ziel ist das Niveau B2.", exampleKo: "내 목표는 B2 수준이다." },
    { id: "d1-30", cat: "사람·생활", type: "noun", article: "die", word: "Arbeit", plural: "die Arbeiten", meaning: "일, 직장", example: "Nach der Arbeit gehe ich nach Hause.", exampleKo: "퇴근 후 나는 집에 간다." },
    { id: "d1-31", cat: "사람·생활", type: "noun", article: "die", word: "Wohnung", plural: "die Wohnungen", meaning: "집, 아파트", example: "Wir suchen eine große Wohnung.", exampleKo: "우리는 큰 아파트를 찾고 있다." },
    { id: "d1-32", cat: "사람·생활", type: "noun", article: "das", word: "Zimmer", plural: "die Zimmer", meaning: "방", example: "Mein Zimmer ist ruhig und hell.", exampleKo: "내 방은 조용하고 밝다." },
    { id: "d1-33", cat: "사람·생활", type: "noun", article: "der", word: "Tisch", plural: "die Tische", meaning: "책상, 테이블", example: "Das Buch liegt auf dem Tisch.", exampleKo: "그 책은 책상 위에 놓여 있다." },
    { id: "d1-34", cat: "사람·생활", type: "noun", article: "der", word: "Kaffee", plural: "die Kaffees", meaning: "커피", example: "Ich möchte bitte einen Kaffee.", exampleKo: "커피 한 잔 주세요." },
    { id: "d1-35", cat: "사람·생활", type: "noun", article: "das", word: "Wasser", plural: "-", meaning: "물", example: "Trinkst du ein Wasser oder einen Tee?", exampleKo: "물 마실래, 아니면 차 마실래?" },
    { id: "d1-36", cat: "사람·생활", type: "noun", article: "die", word: "Nachricht", plural: "die Nachrichten", meaning: "메시지, 소식 / (복수) 뉴스", example: "Ich lese jeden Tag deutsche Nachrichten.", exampleKo: "나는 매일 독일 뉴스를 읽는다." },

    // 3. 핵심 동사 (20)
    { id: "d1-37", cat: "핵심 동사", type: "verb", article: "", word: "sein", extra: "불규칙 · ich bin, du bist, er ist, wir sind, ihr seid / war / ist gewesen", meaning: "~이다, 있다", example: "Ich bin sehr motiviert.", exampleKo: "나는 동기부여가 아주 잘 되어 있다." },
    { id: "d1-38", cat: "핵심 동사", type: "verb", article: "", word: "haben", extra: "불규칙 · du hast, er hat / hatte / hat gehabt (+4격)", meaning: "가지다", example: "Ich habe einen guten Plan.", exampleKo: "나는 좋은 계획을 가지고 있다." },
    { id: "d1-39", cat: "핵심 동사", type: "verb", article: "", word: "werden", extra: "불규칙 · du wirst, er wird / wurde / ist geworden", meaning: "~이 되다", example: "Mein Deutsch wird jeden Tag besser.", exampleKo: "내 독일어는 매일 더 좋아지고 있다." },
    { id: "d1-40", cat: "핵심 동사", type: "verb", article: "", word: "machen", extra: "macht / hat gemacht (+4격)", meaning: "하다, 만들다", example: "Was machst du heute Abend?", exampleKo: "오늘 저녁에 뭐 해?" },
    { id: "d1-41", cat: "핵심 동사", type: "verb", article: "", word: "gehen", extra: "불규칙(과거) · geht / ging / ist gegangen", meaning: "가다", example: "Ich gehe jetzt ins Café.", exampleKo: "나는 지금 카페에 간다." },
    { id: "d1-42", cat: "핵심 동사", type: "verb", article: "", word: "kommen", extra: "불규칙(과거) · kommt / kam / ist gekommen", meaning: "오다", example: "Ich komme aus Südkorea.", exampleKo: "나는 한국에서 왔다." },
    { id: "d1-43", cat: "핵심 동사", type: "verb", article: "", word: "sprechen", extra: "불규칙(e→i) · du sprichst, er spricht / hat gesprochen (+4격, mit +3격)", meaning: "말하다", example: "Er spricht schon fließend Deutsch.", exampleKo: "그는 벌써 유창하게 독일어를 말한다." },
    { id: "d1-44", cat: "핵심 동사", type: "verb", article: "", word: "lernen", extra: "lernt / hat gelernt (+4격)", meaning: "배우다, 공부하다", example: "Wir lernen intensiv für B2.", exampleKo: "우리는 B2를 위해 집중적으로 공부한다." },
    { id: "d1-45", cat: "핵심 동사", type: "verb", article: "", word: "üben", extra: "übt / hat geübt (+4격)", meaning: "연습하다", example: "Ich übe laut die Aussprache.", exampleKo: "나는 큰 소리로 발음을 연습한다." },
    { id: "d1-46", cat: "핵심 동사", type: "verb", article: "", word: "lesen", extra: "불규칙(e→ie) · du/er liest / hat gelesen (+4격)", meaning: "읽다", example: "Sie liest einen Artikel in der Zeitung.", exampleKo: "그녀는 신문 기사를 읽는다." },
    { id: "d1-47", cat: "핵심 동사", type: "verb", article: "", word: "schreiben", extra: "불규칙(과거) · schreibt / schrieb / hat geschrieben (+4격)", meaning: "쓰다", example: "Ich schreibe jeden Tag einen kurzen Text.", exampleKo: "나는 매일 짧은 글을 쓴다." },
    { id: "d1-48", cat: "핵심 동사", type: "verb", article: "", word: "hören", extra: "hört / hat gehört (+4격)", meaning: "듣다", example: "Ich höre gern deutsche Podcasts.", exampleKo: "나는 독일어 팟캐스트 듣는 것을 좋아한다." },
    { id: "d1-49", cat: "핵심 동사", type: "verb", article: "", word: "verstehen", extra: "불규칙(과거·비분리) · versteht / hat verstanden (+4격)", meaning: "이해하다", example: "Verstehst du mich gut?", exampleKo: "내 말 잘 이해되니?" },
    { id: "d1-50", cat: "핵심 동사", type: "verb", article: "", word: "fragen", extra: "fragt / hat gefragt (+4격)", meaning: "묻다, 질문하다", example: "Ich frage den Lehrer nach dem Wort.", exampleKo: "나는 선생님께 그 단어에 대해 묻는다." },
    { id: "d1-51", cat: "핵심 동사", type: "verb", article: "", word: "antworten", extra: "du antwortest, er antwortet / hat geantwortet (+3격)", meaning: "대답하다", example: "Bitte antworte mir schnell!", exampleKo: "제발 나에게 빨리 답장해 줘!" },
    { id: "d1-52", cat: "핵심 동사", type: "verb", article: "", word: "helfen", extra: "불규칙(e→i) · du hilfst, er hilft / hat geholfen (+3격)", meaning: "돕다", example: "Kannst du mir bitte helfen?", exampleKo: "나 좀 도와줄 수 있니?" },
    { id: "d1-53", cat: "핵심 동사", type: "verb", article: "", word: "brauchen", extra: "braucht / hat gebraucht (+4격)", meaning: "필요로 하다", example: "Ich brauche einen Stift und Papier.", exampleKo: "나는 펜과 종이가 필요하다." },
    { id: "d1-54", cat: "핵심 동사", type: "verb", article: "", word: "geben", extra: "불규칙(e→i) · du gibst, er gibt / hat gegeben (+3격 +4격)", meaning: "주다", example: "Ich gebe dir das Buch.", exampleKo: "내가 너에게 그 책을 줄게." },
    { id: "d1-55", cat: "핵심 동사", type: "verb", article: "", word: "aufstehen", extra: "불규칙(과거·분리) · steht auf / ist aufgestanden", meaning: "일어나다", example: "Morgen stehe ich um sieben Uhr auf.", exampleKo: "내일 나는 7시에 일어난다." },
    { id: "d1-56", cat: "핵심 동사", type: "verb", article: "", word: "anfangen", extra: "불규칙(a→ä, 분리) · du fängst an, er fängt an / hat angefangen", meaning: "시작하다", example: "Um acht Uhr fange ich mit Deutsch an.", exampleKo: "8시에 나는 독일어 공부를 시작한다." },

    // 4. 필수 형용사·부사·표현 (14)
    { id: "d1-57", cat: "형용사·부사", type: "adj", article: "", word: "wichtig", extra: "반대: unwichtig", meaning: "중요한", example: "Der Artikel ist im Deutschen sehr wichtig.", exampleKo: "독일어에서 관사는 매우 중요하다." },
    { id: "d1-58", cat: "형용사·부사", type: "adj", article: "", word: "schwer", extra: "반대: leicht", meaning: "어려운, 무거운", example: "Die Aufgabe ist nicht schwer.", exampleKo: "그 과제는 어렵지 않다." },
    { id: "d1-59", cat: "형용사·부사", type: "adj", article: "", word: "leicht", extra: "반대: schwer", meaning: "쉬운, 가벼운", example: "Das Wort ist ganz leicht.", exampleKo: "그 단어는 아주 쉽다." },
    { id: "d1-60", cat: "형용사·부사", type: "adj", article: "", word: "schnell", extra: "반대: langsam", meaning: "빠른, 빨리", example: "Ich lerne sehr schnell.", exampleKo: "나는 아주 빨리 배운다." },
    { id: "d1-61", cat: "형용사·부사", type: "adj", article: "", word: "langsam", extra: "반대: schnell", meaning: "느린, 천천히", example: "Sprechen Sie bitte etwas langsamer.", exampleKo: "조금만 더 천천히 말씀해 주세요." },
    { id: "d1-62", cat: "형용사·부사", type: "adj", article: "", word: "neu", extra: "반대: alt", meaning: "새로운", example: "Ich habe ein neues Ziel.", exampleKo: "나에게는 새로운 목표가 있다." },
    { id: "d1-63", cat: "형용사·부사", type: "adj", article: "", word: "richtig", extra: "반대: falsch", meaning: "맞는, 옳은", example: "Ja, das ist völlig richtig!", exampleKo: "네, 그건 완전히 맞아요!" },
    { id: "d1-64", cat: "형용사·부사", type: "adj", article: "", word: "falsch", extra: "반대: richtig", meaning: "틀린, 잘못된", example: "Keine Angst vor falschen Sätzen!", exampleKo: "틀린 문장을 두려워하지 마세요!" },
    { id: "d1-65", cat: "형용사·부사", type: "adj", article: "", word: "genau", extra: "회화: Genau! (맞아!)", meaning: "정확한, 딱", example: "Genau, so funktioniert die Regel.", exampleKo: "딱 맞아, 그 규칙은 그렇게 작동해." },
    { id: "d1-66", cat: "형용사·부사", type: "adv", article: "", word: "heute", extra: "시간 부사", meaning: "오늘", example: "Heute fängt mein Bootcamp an.", exampleKo: "오늘 내 부트캠프가 시작된다." },
    { id: "d1-67", cat: "형용사·부사", type: "adv", article: "", word: "morgen", extra: "시간 부사", meaning: "내일", example: "Morgen lerne ich Modalverben.", exampleKo: "내일 나는 화법조동사를 배운다." },
    { id: "d1-68", cat: "형용사·부사", type: "adv", article: "", word: "immer", extra: "빈도 100%", meaning: "항상", example: "Das Verb steht immer an Position zwei.", exampleKo: "동사는 항상 2번 자리에 온다." },
    { id: "d1-69", cat: "형용사·부사", type: "adv", article: "", word: "oft", extra: "반대: selten", meaning: "자주", example: "Ich spreche oft laut mit mir selbst.", exampleKo: "나는 자주 혼잣말을 크게 한다." },
    { id: "d1-70", cat: "형용사·부사", type: "adv", article: "", word: "manchmal", extra: "빈도 부사", meaning: "가끔", example: "Manchmal trinke ich Tee statt Kaffee.", exampleKo: "가끔 나는 커피 대신 차를 마신다." },

    // 5. A1 필수 기초 확장 (25)
    { id: "d1-71", cat: "핵심 동사", type: "verb", article: "", word: "heißen", extra: "du/er heißt / hat geheißen", meaning: "이름이 ~이다, ~라고 불리다", example: "Hallo, ich heiße Minjun. Wie heißen Sie?", exampleKo: "안녕하세요, 제 이름은 민준입니다. 성함이 어떻게 되세요?" },
    { id: "d1-72", cat: "핵심 동사", type: "verb", article: "", word: "leben", extra: "lebt / hat gelebt", meaning: "살다, 생활하다", example: "Er lebt seit zwei Jahren in Deutschland.", exampleKo: "그는 2년째 독일에서 살고 있다." },
    { id: "d1-73", cat: "핵심 동사", type: "verb", article: "", word: "sagen", extra: "sagt / hat gesagt (+4격)", meaning: "말하다", example: "Wie sagt man das auf Deutsch?", exampleKo: "그걸 독일어로 어떻게 말하나요?" },
    { id: "d1-74", cat: "핵심 동사", type: "verb", article: "", word: "bedeuten", extra: "bedeutet / hat bedeutet (비분리)", meaning: "의미하다, 뜻하다", example: "Was bedeutet dieses Wort auf Koreanisch?", exampleKo: "이 단어는 한국어로 무슨 뜻인가요?" },
    { id: "d1-75", cat: "핵심 동사", type: "verb", article: "", word: "enden", extra: "endet / hat geendet", meaning: "끝나다", example: "Der Deutschkurs endet heute um siebzehn Uhr.", exampleKo: "독일어 수업은 오늘 17시에 끝난다." },
    { id: "d1-76", cat: "사람·생활", type: "noun", article: "der", word: "Mann", plural: "die Männer", meaning: "남자, 남편", example: "Der Mann dort ist mein Deutschlehrer.", exampleKo: "저기 있는 남자는 내 독일어 선생님이다." },
    { id: "d1-77", cat: "사람·생활", type: "noun", article: "die", word: "Frau", plural: "die Frauen", meaning: "여자, 아내, ~씨(존칭)", example: "Guten Tag, Frau Weber! Wie geht es Ihnen?", exampleKo: "안녕하세요, 베버 씨! 어떻게 지내세요?" },
    { id: "d1-78", cat: "사람·생활", type: "noun", article: "der", word: "Junge", plural: "die Jungen", meaning: "소년, 남자아이", example: "Der Junge spielt gern Fußball im Park.", exampleKo: "그 남자아이는 공원에서 축구하는 것을 좋아한다." },
    { id: "d1-79", cat: "사람·생활", type: "noun", article: "das", word: "Mädchen", plural: "die Mädchen", meaning: "소녀, 여자아이 (-chen 중성!)", example: "Das Mädchen liest ein dickes Buch.", exampleKo: "그 여자아이는 두꺼운 책을 읽고 있다." },
    { id: "d1-80", cat: "사람·생활", type: "noun", article: "das", word: "Land", plural: "die Länder", meaning: "나라, 시골", example: "Deutschland ist ein interessantes Land.", exampleKo: "독일은 흥미로운 나라다." },
    { id: "d1-81", cat: "사람·생활", type: "noun", article: "die", word: "Heimat", plural: "-", meaning: "고향, 조국", example: "Meine Heimat ist Südkorea.", exampleKo: "내 고향은 대한민국이다." },
    { id: "d1-82", cat: "사람·생활", type: "noun", article: "das", word: "Ausland", plural: "-", meaning: "외국, 해외 (im Ausland)", example: "Ich möchte ein Jahr im Ausland studieren.", exampleKo: "나는 1년 동안 해외에서 유학하고 싶다." },
    { id: "d1-83", cat: "학습·학교", type: "noun", article: "der", word: "Kurs", plural: "die Kurse", meaning: "강좌, 코스, 수업", example: "Unser Kurs fängt am Montag an.", exampleKo: "우리 수업은 월요일에 시작한다." },
    { id: "d1-84", cat: "학습·학교", type: "noun", article: "der", word: "Unterricht", plural: "-", meaning: "수업, 강의", example: "Im Unterricht sprechen wir nur Deutsch.", exampleKo: "수업 시간에는 독일어만 사용한다." },
    { id: "d1-85", cat: "학습·학교", type: "noun", article: "die", word: "Klasse", plural: "die Klassen", meaning: "학급, 반, 등급", example: "In meiner Klasse sind zwölf Personen.", exampleKo: "우리 반에는 열두 명이 있다." },
    { id: "d1-86", cat: "학습·학교", type: "noun", article: "die", word: "Prüfung", plural: "die Prüfungen", meaning: "시험, 자격시험", example: "Im Februar mache ich die B2-Prüfung.", exampleKo: "2월에 나는 B2 시험을 본다." },
    { id: "d1-87", cat: "학습·학교", type: "noun", article: "der", word: "Test", plural: "die Tests", meaning: "테스트, 쪽지시험", example: "Heute schreiben wir einen kurzen Test.", exampleKo: "오늘 우리는 짧은 테스트를 본다." },
    { id: "d1-88", cat: "학습·학교", type: "noun", article: "die", word: "Aufgabe", plural: "die Aufgaben", meaning: "과제, 문제, 임무", example: "Diese Aufgabe ist ganz leicht.", exampleKo: "이 문제는 아주 쉽다." },
    { id: "d1-89", cat: "학습·학교", type: "noun", article: "das", word: "Beispiel", plural: "die Beispiele", meaning: "예시, 보기", example: "Kannst du mir ein Beispiel geben?", exampleKo: "나에게 예시를 하나 들어줄 수 있니?" },
    { id: "d1-90", cat: "학습·학교", type: "noun", article: "der", word: "Text", plural: "die Texte", meaning: "글, 지문, 텍스트", example: "Lies bitte den Text noch einmal laut!", exampleKo: "그 지문을 큰 소리로 한 번 더 읽어 봐!" },
    { id: "d1-91", cat: "학습·학교", type: "noun", article: "der", word: "Brief", plural: "die Briefe", meaning: "편지", example: "Ich schreibe meiner Freundin einen Brief.", exampleKo: "나는 친구에게 편지를 쓴다." },
    { id: "d1-92", cat: "학습·학교", type: "noun", article: "die", word: "Zeitung", plural: "die Zeitungen", meaning: "신문", example: "Mein Vater liest morgens immer die Zeitung.", exampleKo: "우리 아버지는 아침에 항상 신문을 읽으신다." },
    { id: "d1-93", cat: "학습·학교", type: "noun", article: "das", word: "Papier", plural: "die Papiere", meaning: "종이 / (복수) 서류", example: "Hast du ein Blatt Papier für mich?", exampleKo: "나 줄 종이 한 장 있니?" },
    { id: "d1-94", cat: "학습·학교", type: "noun", article: "der", word: "Stift", plural: "die Stifte", meaning: "펜, 필기구", example: "Ich brauche einen blauen Stift.", exampleKo: "나는 파란 펜이 하나 필요하다." },
    { id: "d1-95", cat: "학습·학교", type: "noun", article: "der", word: "Bleistift", plural: "die Bleistifte", meaning: "연필", example: "Schreib die Antwort erst mit Bleistift.", exampleKo: "답은 먼저 연필로 써 봐." }
  ],

  grammar: {
    notes: [
      {
        title: "0. 동사 현재형 인칭 변화 규칙 (규칙 vs 불규칙)",
        bullets: [
          "대부분의 규칙 동사는 원형에서 <code>-en</code>을 뺀 어간에 <b>ich -e / du -st / er·sie·es -t / wir -en / ihr -t / sie·Sie -en</b>을 붙입니다.",
          "<b>발음 예외</b>: 어간이 <code>-t, -d, -fn</code>으로 끝나면 <code>du/er/ihr</code>에 <code>-e-</code> 추가 (<code>arbeitest, arbeitet</code>). 어간이 <code>-s, -ß, -z</code>로 끝나면 <code>du</code>는 <code>-t</code>만 붙임 (<code>du heißt, du liest</code>).",
          "<b>불규칙 모음변화 (e→i, e→ie, a→ä, au→äu)</b>는 오직 <b>du / er·sie·es</b>에서만 일어납니다! 단어장에는 불규칙 활용이 있는 동사만 따로 명시합니다."
        ],
        table: {
          headers: ["인칭", "어미", "규칙 (lernen)", "-t/-d 끝 (arbeiten)", "불규칙 (sprechen · fahren)"],
          rows: [
            ["ich", "<b>-e</b>", "lerne", "arbeite", "spreche / fahre"],
            ["du", "<b>-st</b>", "lernst", "arbeit<b>est</b>", "<b>sprichst</b> / <b>fährst</b>"],
            ["er / sie / es", "<b>-t</b>", "lernt", "arbeit<b>et</b>", "<b>spricht</b> / <b>fährt</b>"],
            ["wir / sie / Sie", "<b>-en</b>", "lernen", "arbeiten", "sprechen / fahren"],
            ["ihr", "<b>-t</b>", "lernt", "arbeit<b>et</b>", "sprecht / fahrt"]
          ]
        },
        tip: "핵심 암기: 규칙 동사는 어미 6개만 알면 끝! 단어장에 '불규칙' 표시가 있는 동사만 du/er 형태와 과거분사를 눈여겨보세요."
      },
      {
        title: "1. 독일어 어순의 절대 규칙: V2 & 문장 괄호(Satzklammer)",
        bullets: [
          "평서문에서 변화하는 동사(정동사)는 항상 <b>2번 자리(Position 2)</b>에 옵니다. (단어 수가 아니라 '문장 성분 덩어리' 기준)",
          "<b>도치(Inversion)</b>: 시간(<code>Heute</code>, <code>Am Morgen</code>)이나 장소가 1번 자리에 오면, 주어는 동사 바로 뒤(3번 자리)로 이동합니다. 예: <code>Heute <b>lerne</b> ich Deutsch.</code>",
          "<b>문장 괄호</b>: 화법조동사(<code>möchte</code>)나 분리동사(<code>auf|stehen</code>)는 정동사가 2번 자리, 원형/전철이 <b>문장 맨 끝</b>으로 갑니다. 예: <code>Ich <b>stehe</b> um 7 Uhr <b>auf</b>.</code>"
        ]
      },
      {
        title: "2. 격(Kasus) 관사 변화표 — 1격 · 4격 · 3격",
        table: {
          headers: ["격 (Kasus)", "한국어 역할", "남성 (der)", "여성 (die)", "중성 (das)", "복수 (die)"],
          rows: [
            ["1격 Nominativ", "주어 (~은/는/이/가)", "der / ein / kein", "die / eine / keine", "das / ein / kein", "die / – / keine"],
            ["4격 Akkusativ", "직접목적어 (~을/를)", "<b>den / einen / keinen</b>", "die / eine / keine", "das / ein / kein", "die / – / keine"],
            ["3격 Dativ", "간접목적어 (~에게)", "<b>dem / einem / keinem</b>", "<b>der / einer / keiner</b>", "<b>dem / einem / keinem</b>", "<b>den (+n) / – / keinen (+n)</b>"]
          ]
        },
        tip: "암기 공식: 4격은 '남성만' -n으로 변합니다(der→den). 3격은 남/중=dem, 여=der, 복수=den(+명사끝 n)!"
      },
      {
        title: "3. 인칭대명사 (Personalpronomen) 1격 · 4격 · 3격",
        table: {
          headers: ["1격 (주어)", "ich", "du", "er", "sie (그녀)", "es", "wir", "ihr", "sie / Sie"],
          rows: [
            ["4격 (~을/를)", "<b>mich</b>", "<b>dich</b>", "<b>ihn</b>", "sie", "es", "uns", "euch", "sie / Sie"],
            ["3격 (~에게)", "<b>mir</b>", "<b>dir</b>", "<b>ihm</b>", "<b>ihr</b>", "<b>ihm</b>", "uns", "euch", "<b>ihnen / Ihnen</b>"]
          ]
        },
        tip: "대표 3격 동사: helfen(돕다), danken(감사하다), antworten(대답하다), gefallen(마음에 들다), schmecken(맛있다), gehören(~의 소유다). → Ich helfe <b>dir</b>! / Das Buch gefällt <b>mir</b>!"
      }
    ],
    drills: [
      { id: "g1-01", type: "choice", prompt: "Ich trinke jeden Morgen ______ Kaffee. (der Kaffee)", options: ["ein", "eine", "einen", "einem"], answer: "einen", explain: "trinken은 4격 목적어를 취합니다. 남성(der Kaffee)의 4격 부정관사는 einen입니다." },
      { id: "g1-02", type: "choice", prompt: "Wir suchen ______ neue Wohnung. (die Wohnung)", options: ["ein", "eine", "einen", "einer"], answer: "eine", explain: "여성 명사(die Wohnung)는 1격과 4격 모두 eine입니다." },
      { id: "g1-03", type: "choice", prompt: "Ich lese heute ______ Buch. (das Buch)", options: ["ein", "eine", "einen", "einem"], answer: "ein", explain: "중성 명사(das Buch)는 4격에서도 그대로 ein입니다." },
      { id: "g1-04", type: "choice", prompt: "Sie hilft ______ Freund bei den Hausaufgaben. (der Freund)", options: ["den", "der", "dem", "das"], answer: "dem", explain: "helfen은 대표적인 3격(Dativ) 지배 동사입니다. 남성 3격 정관사는 dem입니다." },
      { id: "g1-05", type: "choice", prompt: "Kannst du ______ bitte helfen? (나를/나에게)", options: ["ich", "mich", "mir", "mein"], answer: "mir", explain: "helfen + 3격이므로 ich의 3격인 mir가 와야 합니다." },
      { id: "g1-06", type: "choice", prompt: "Ich verstehe ______ leider nicht. (너를)", options: ["du", "dich", "dir", "dein"], answer: "dich", explain: "verstehen은 4격 목적어를 취합니다. du의 4격은 dich입니다." },
      { id: "g1-07", type: "choice", prompt: "Das Buch gefällt ______ sehr gut. (그녀에게)", options: ["sie", "ihr", "ihm", "ihnen"], answer: "ihr", explain: "gefallen은 3격 동사입니다. sie(그녀)의 3격은 ihr입니다." },
      { id: "g1-08", type: "choice", prompt: "Ich gebe ______ Frau ______ Apfel. (die Frau, der Apfel)", options: ["die / einen", "der / einen", "dem / ein", "der / ein"], answer: "der / einen", explain: "geben은 '3격(사람) + 4격(사물)'을 취합니다. 여성 3격 = der, 남성 4격 = einen." },
      { id: "g1-09", type: "choice", prompt: "어순이 올바른 문장을 고르세요. (내일 나는 베를린에 간다)", options: ["Morgen ich fahre nach Berlin.", "Morgen fahre ich nach Berlin.", "Ich morgen fahre nach Berlin.", "Fahre morgen ich nach Berlin."], answer: "Morgen fahre ich nach Berlin.", explain: "V2 규칙! 1번 자리에 Morgen이 오면 정동사 fahre가 2번, 주어 ich가 3번 자리에 옵니다." },
      { id: "g1-10", type: "choice", prompt: "어순이 올바른 문장을 고르세요. (매일 그는 7시에 일어난다)", options: ["Jeden Tag er steht um 7 Uhr auf.", "Jeden Tag steht auf er um 7 Uhr.", "Jeden Tag steht er um 7 Uhr auf.", "Jeden Tag aufsteht er um 7 Uhr."], answer: "Jeden Tag steht er um 7 Uhr auf.", explain: "V2 + 문장 괄호! 정동사 steht는 2번 자리, 분리전철 auf는 문장 맨 끝입니다." },
      { id: "g1-11", type: "input", prompt: "빈칸에 알맞은 부정어(kein-)를 쓰세요: Ich habe heute ______ Zeit. (die Zeit)", answer: "keine", explain: "die Zeit는 여성 명사이므로 4격 부정어는 keine입니다." },
      { id: "g1-12", type: "input", prompt: "빈칸에 알맞은 부정어(kein-)를 쓰세요: Er hat ______ Termin. (der Termin)", answer: "keinen", explain: "der Termin은 남성 명사이므로 4격 목적어에서 keinen이 됩니다." },
      { id: "g1-13", type: "input", prompt: "빈칸에 알맞은 인칭대명사를 쓰세요: Bitte antworte ______ schnell! (나에게)", answer: "mir", explain: "antworten은 3격 동사입니다. ich의 3격은 mir입니다." },
      { id: "g1-14", type: "input", prompt: "빈칸에 알맞은 정관사를 쓰세요: Ich danke ______ Mann. (der Mann)", answer: "dem", explain: "danken은 3격 동사입니다. 남성 3격 정관사는 dem입니다." },
      { id: "g1-15", type: "input", prompt: "빈칸에 알맞은 정관사를 쓰세요: Er fragt ______ Lehrer. (der Lehrer)", answer: "den", explain: "fragen은 4격 동사입니다. 남성 4격 정관사는 den입니다." },
      { id: "g1-16", type: "input", prompt: "빈칸에 알맞은 인칭대명사를 쓰세요: Ich sehe ______ im Café. (그를, er)", answer: "ihn", explain: "sehen은 4격 동사입니다. er의 4격은 ihn입니다." },
      { id: "g1-17", type: "input", prompt: "빈칸에 알맞은 정관사를 쓰세요: Ich helfe ______ Kindern. (복수 die Kinder)", answer: "den", explain: "복수 3격 정관사는 den입니다(그리고 명사 끝에 -n이 붙어 Kindern이 됩니다)." },
      { id: "g1-18", type: "input", prompt: "문장을 완성하세요(분리동사 anfangen): Um 8 Uhr ______ ich mit Deutsch ______. (공백으로 두 단어 입력)", answer: "fange an", explain: "1인칭 단수 fange가 2번 자리, 분리전철 an이 문장 맨 끝에 옵니다." },
      { id: "g1-19", type: "input", prompt: "한→독 작문: 오늘 나는 독일어를 배운다. (Heute로 시작, 마침표 포함/생략 가능)", answer: "Heute lerne ich Deutsch.", accept: ["Heute lerne ich Deutsch", "Heute lerne ich Deutsch."], explain: "Heute(1) + lerne(2) + ich(3) + Deutsch." },
      { id: "g1-20", type: "input", prompt: "한→독 작문: 나는 그 책을 필요로 한다. (das Buch, brauchen 사용)", answer: "Ich brauche das Buch.", accept: ["Ich brauche das Buch", "Ich brauche das Buch."], explain: "brauchen + 4격. 중성 정관사 4격은 그대로 das입니다." }
    ]
  },

  readings: [
    {
      id: "r1-1",
      title: "Text 1 · Mein Alltag und mein Ziel",
      level: "A1+",
      sentences: [
        { de: "Hallo! Ich heiße Minjun und wohne in Seoul.", ko: "안녕! 내 이름은 민준이고 서울에 살아." },
        { de: "Seit heute lerne ich intensiv Deutsch, denn mein Ziel ist das Niveau B2.", ko: "오늘부터 나는 집중적으로 독일어를 공부해, 왜냐하면 내 목표는 B2 수준이거든." },
        { de: "Ich möchte in zwei Monaten deutsche Nachrichten lesen und einfach mit Menschen aus Deutschland sprechen.", ko: "나는 두 달 안에 독일 뉴스를 읽고 독일 사람들과 편하게 말하고 싶어." },
        { de: "Jeden Morgen stehe ich um sieben Uhr auf.", ko: "매일 아침 나는 7시에 일어나." },
        { de: "Zuerst trinke ich einen großen Kaffee und frühstücke schnell.", ko: "먼저 큰 커피를 한 잔 마시고 빠르게 아침을 먹어." },
        { de: "Um halb acht fange ich mit dem Lernen an.", ko: "7시 30분에 나는 공부를 시작해." },
        { de: "Am Vormittag lerne ich neue Wörter und wiederhole die Grammatik.", ko: "오전에 나는 새 단어들을 외우고 문법을 복습해." },
        { de: "Manchmal ist die Grammatik ein bisschen schwer, aber ich übe jeden Tag.", ko: "가끔 문법이 조금 어렵지만, 나는 매일 연습해." },
        { de: "Am Nachmittag lese ich deutsche Texte und höre einen Podcast.", ko: "오후에 나는 독일어 지문들을 읽고 팟캐스트를 들어." },
        { de: "Am Abend schreibe ich einen kurzen Text über meinen Tag.", ko: "저녁에 나는 내 하루에 대해 짧은 글을 써." },
        { de: "Eine Freundin aus Berlin hilft mir manchmal per Nachricht. Das macht mir viel Spaß!", ko: "베를린에서 온 친구가 가끔 메시지로 나를 도와줘. 그건 나에게 아주 재미있어!" }
      ],
      glossary: {
        "Seit": { base: "seit (+Dativ)", meaning: "~부터 (시간)" },
        "intensiv": { base: "intensiv", meaning: "집중적으로, 강도 높게" },
        "denn": { base: "denn (0번 접속사)", meaning: "왜냐하면 (뒤에 일반 어순)" },
        "Ziel": { base: "das Ziel, -e", meaning: "목표" },
        "Nachrichten": { base: "die Nachricht, -en", meaning: "소식, 메시지 / (복수) 뉴스" },
        "stehe": { base: "aufstehen (분리동사)", meaning: "일어나다 (stehe ... auf)" },
        "Zuerst": { base: "zuerst", meaning: "먼저, 첫 번째로" },
        "halb": { base: "um halb acht", meaning: "7시 30분에! (8시의 절반 전)" },
        "fange": { base: "anfangen mit +D", meaning: "~을 시작하다 (fange ... an)" },
        "wiederhole": { base: "wiederholen (비분리)", meaning: "복습하다, 반복하다" },
        "hilft": { base: "helfen (+Dativ)", meaning: "돕다 (hilft mir = 나를 돕는다)" },
        "Spaß": { base: "Spaß machen (+D)", meaning: "재미있다 (Das macht mir Spaß)" }
      },
      questions: [
        { q: "Warum lernt Minjun intensiv Deutsch?", options: ["Er hat nächste Woche eine Reise.", "Sein Ziel ist das Niveau B2.", "Er wohnt schon in Berlin."], answer: 1 },
        { q: "Wann fängt er mit dem Lernen an?", options: ["Um 7:00 Uhr", "Um 7:30 Uhr (halb acht)", "Um 8:30 Uhr"], answer: 1 },
        { q: "Was macht er am Abend?", options: ["Er schreibt einen kurzen Text über seinen Tag.", "Er trinkt einen großen Kaffee.", "Er kauft ein Buch."], answer: 0 }
      ]
    },
    {
      id: "r1-2",
      title: "Text 2 · Ein Kaffee in Berlin (대화체)",
      level: "A1+",
      sentences: [
        { de: "Kellner: Guten Morgen! Was möchten Sie trinken?", ko: "웨이터: 좋은 아침입니다! 무엇을 마시겠어요?" },
        { de: "Gast: Guten Morgen! Ich möchte bitte einen Kaffee und ein Wasser.", ko: "손님: 좋은 아침이에요! 커피 한 잔이랑 물 한 잔 주세요." },
        { de: "Kellner: Gern! Möchten Sie auch etwas essen?", ko: "웨이터: 알겠습니다! 뭐 좀 드시겠어요?" },
        { de: "Gast: Ja, ich nehme ein Brötchen mit Käse, bitte.", ko: "손님: 네, 치즈 넣은 작은 빵 하나 할게요." },
        { de: "Nachbarin: Entschuldigung, ist dieser Platz noch frei?", ko: "옆자리 손님: 실례지만, 이 자리 아직 비어 있나요?" },
        { de: "Gast: Ja, klar! Bitte schön.", ko: "손님: 네, 물론이죠! 앉으세요." },
        { de: "Nachbarin: Danke! Sie lernen Deutsch? Ich sehe Ihr Buch auf dem Tisch.", ko: "옆자리 손님: 고마워요! 독일어 공부하시나요? 테이블 위에 책이 보이네요." },
        { de: "Gast: Genau! Ich komme aus Korea und lerne gerade sehr intensiv.", ko: "손님: 맞아요! 저는 한국에서 왔고 지금 아주 집중적으로 배우고 있어요." },
        { de: "Nachbarin: Super! Sie sprechen schon wirklich gut. Wenn Sie Fragen haben, helfe ich Ihnen gern!", ko: "옆자리 손님: 대단해요! 벌써 정말 잘하시네요. 질문 있으시면 기꺼이 도와드릴게요!" }
      ],
      glossary: {
        "möchten": { base: "möchten (화법조동사)", meaning: "~하고 싶다 (공손한 주문 표현)" },
        "nehme": { base: "nehmen (nimmt)", meaning: "고르다, 주문하다, 취하다" },
        "Brötchen": { base: "das Brötchen, -", meaning: "작은 빵 (독일 아침 대표 빵)" },
        "Entschuldigung": { base: "die Entschuldigung", meaning: "실례합니다, 죄송합니다" },
        "Platz": { base: "der Platz, ¨-e", meaning: "자리, 광장" },
        "klar": { base: "Ja, klar!", meaning: "응, 물론이지!" },
        "Tisch": { base: "auf dem Tisch (+Dativ)", meaning: "테이블 위에" },
        "gerade": { base: "gerade", meaning: "지금 막, 현재" },
        "Ihnen": { base: "Sie의 3격 (당신에게)", meaning: "helfen + Ihnen = 당신을 돕다" }
      },
      questions: [
        { q: "Was bestellt der Gast zum Trinken?", options: ["Einen Tee und ein Wasser", "Einen Kaffee und ein Wasser", "Nur einen Kaffee"], answer: 1 },
        { q: "Woher weiß die Nachbarin, dass der Gast Deutsch lernt?", options: ["Sie sieht sein Buch auf dem Tisch.", "Der Kellner sagt es ihr.", "Er telefoniert auf Deutsch."], answer: 0 }
      ]
    }
  ],

  output: {
    writingPrompt: {
      title: "Day 1 작문 과제: Mein Alltag und mein 60-Tage-Ziel",
      instructions: "6~8문장으로 본인의 하루 일과와 60일 안에 독일어 B2에 도달하려는 이유를 써보세요. V2 어순(시간 부사 도치 2회 이상), 4격·3격 관사, 분리동사(aufstehen/anfangen) 1개 이상을 꼭 넣어보세요!",
      starters: [
        "Hallo! Ich heiße ... und lerne seit heute intensiv Deutsch.",
        "Mein Ziel ist das Niveau B2, denn ich möchte ...",
        "Jeden Morgen stehe ich um ... Uhr auf.",
        "Am Vormittag lerne ich ... und übe ...",
        "Am Nachmittag / Am Abend ...",
        "Manchmal ist ..., aber ..."
      ]
    },
    speakingRoleplay: {
      title: "Day 1 회화 롤플레이 & 2분 독백",
      scenarios: [
        { name: "시나리오 1: 베를린 카페 스몰톡", desc: "커피를 주문하고 옆자리 독일인과 자기소개·독일어 공부 목표 이야기하기", promptToCopy: "Day 1 회화 롤플레이 시나리오 1 (베를린 카페 스몰톡) 시작하자! 네가 먼저 웨이터와 옆자리 독일인 역할로 독일어 한 마디 건네줘." },
        { name: "시나리오 2: 나의 하루 2분 독백 (Monolog)", desc: "타이머를 켜고 Text 1을 참고해 내 하루 일과를 보지 않고 독일어로 2분간 소리 내어 말하기", promptToCopy: "방금 2분 독일어 독백을 연습했어. 내가 말한 내용을 텍스트로 적어줄 테니 자연스러운 독일어로 교정해 줘!" }
      ]
    }
  }
};
