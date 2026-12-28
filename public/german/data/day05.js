window.DEUTSCH_DAYS = window.DEUTSCH_DAYS || {};

window.DEUTSCH_DAYS[5] = {
  day: 5,
  phase: "A1",
  title: "Day 5 · haben/sein 과거형(hatte/war), 의문사 총정리, 등위접속사(ADUSO)",
  summary: "구어체에서도 Perfekt 대신 항상 과거형으로 쓰는 war/hatte/es gab, 모든 W-의문사와 부정의문문 반박(doch), 그리고 어순을 바꾸지 않는 0번 자리 등위접속사 5총사(aber·denn·und·sondern·oder)를 마스터합니다.",
  checklist: [
    "Block 1: 누적 SRS 복습(40분) + Day 5 의문사·접속사·신체·건강·감정 75단어 암기(80분)",
    "Block 2: war/hatte · W-의문사 & doch · ADUSO 접속사 정리 + 드릴 20문제 풀기",
    "Block 3: 독일 첫해 회상기 & 병원·약국 진료 대화 2편 정독 + ElevenLabs V4 쉐도잉",
    "Block 4: 과거 회상(war/hatte + ADUSO) 작문 + 독일 병원 진료 롤플레이 & 2분 독백"
  ],

  vocab: [
    // 1. 의문사 · 등위접속사 · 핵심 담화 부사 (25)
    { id: "d5-01", cat: "의문사·접속사·부사", type: "adv", article: "", word: "wer", extra: "1격: wer / 4격: wen / 3격: wem", meaning: "누가 (wen: 누구를 / wem: 누구에게)", example: "Wer war gestern Abend bei dir, und wen hast du eingeladen?", exampleKo: "어제 저녁에 누가 네 집에 있었고, 누구를 초대했니?" },
    { id: "d5-02", cat: "의문사·접속사·부사", type: "adv", article: "", word: "was", extra: "사물 1격·4격 의문사", meaning: "무엇이, 무엇을", example: "Was hat der Arzt dir gesagt?", exampleKo: "의사가 너에게 무엇을 말했니?" },
    { id: "d5-03", cat: "의문사·접속사·부사", type: "adv", article: "", word: "wann", extra: "시간 의문사", meaning: "언제", example: "Wann hattest du deinen letzten Urlaub?", exampleKo: "마지막 휴가가 언제였니?" },
    { id: "d5-04", cat: "의문사·접속사·부사", type: "adv", article: "", word: "wo", extra: "위치 의문사 (정지)", meaning: "어디에, 어디서", example: "Wo warst du heute Vormittag?", exampleKo: "오늘 오전에 어디 있었니?" },
    { id: "d5-05", cat: "의문사·접속사·부사", type: "adv", article: "", word: "wohin", extra: "방향 의문사 (목적지)", meaning: "어디로", example: "Wohin seid ihr im Sommer gereist?", exampleKo: "여름에 너희는 어디로 여행 갔니?" },
    { id: "d5-06", cat: "의문사·접속사·부사", type: "adv", article: "", word: "woher", extra: "출처·출신 의문사", meaning: "어디서부터, 어느 출신", example: "Woher kommst du eigentlich?", exampleKo: "실은 너 어디 출신이야?" },
    { id: "d5-07", cat: "의문사·접속사·부사", type: "adv", article: "", word: "warum", extra: "이유 의문사", meaning: "왜", example: "Warum hattest du gestern keine Zeit?", exampleKo: "어제 왜 시간이 없었니?" },
    { id: "d5-08", cat: "의문사·접속사·부사", type: "adv", article: "", word: "wie", extra: "wie viel(얼마) / wie lange(얼마나 오래) / wie oft(얼마나 자주)", meaning: "어떻게, 얼마나", example: "Wie war das Wetter in München, und wie lange warst du dort?", exampleKo: "뮌헨 날씨는 어땠고, 거기 얼마나 오래 있었니?" },
    { id: "d5-09", cat: "의문사·접속사·부사", type: "adj", article: "", word: "welcher", extra: "여성 welche / 중성 welches / 4격 남 welchen", meaning: "어떤, 어느 (+명사)", example: "Welches Buch hast du im Zug gelesen?", exampleKo: "기차 안에서 어떤 책을 읽었니?" },
    { id: "d5-10", cat: "의문사·접속사·부사", type: "adv", article: "", word: "und", extra: "0번 자리 등위접속사", meaning: "그리고", example: "Das Zimmer war hell und das Bett war sehr bequem.", exampleKo: "방은 밝았고 침대는 매우 편안했다." },
    { id: "d5-11", cat: "의문사·접속사·부사", type: "adv", article: "", word: "aber", extra: "0번 자리 등위접속사", meaning: "그러나, 하지만", example: "Ich war sehr müde, aber ich habe weiter gelernt.", exampleKo: "나는 매우 피곤했지만 계속 공부했다." },
    { id: "d5-12", cat: "의문사·접속사·부사", type: "adv", article: "", word: "oder", extra: "0번 자리 등위접속사", meaning: "또는, 아니면", example: "Gehen wir zu Fuß oder nehmen wir den Bus?", exampleKo: "우리 걸어갈까, 아니면 버스를 탈까?" },
    { id: "d5-13", cat: "의문사·접속사·부사", type: "adv", article: "", word: "denn", extra: "0번 자리 등위접속사 (이유)", meaning: "왜냐하면 (~거든)", example: "Er ist zum Arzt gegangen, denn er hatte hohes Fieber.", exampleKo: "그는 병원에 갔다, 왜냐하면 고열이 있었거든." },
    { id: "d5-14", cat: "의문사·접속사·부사", type: "adv", article: "", word: "sondern", extra: "0번 자리 (앞 절에 nicht/kein 필수!)", meaning: "(A가) 아니라 B", example: "Sie wohnt nicht in Berlin, sondern sie lebt in Köln.", exampleKo: "그녀는 베를린에 사는 것이 아니라 쾰른에 산다." },
    { id: "d5-15", cat: "의문사·접속사·부사", type: "adv", article: "", word: "doch", extra: "부정 질문 반박 ('아니, ~해!')", meaning: "아니요(그렇지 않아요)! / 그래도", example: "Warst du noch nie in Deutschland? — Doch, schon zweimal!", exampleKo: "독일에 한 번도 안 가봤어? — 아냐, 벌써 두 번이나 가봤어!" },
    { id: "d5-16", cat: "의문사·접속사·부사", type: "adv", article: "", word: "leider", extra: "감정 부사", meaning: "유감스럽게도, 아쉽게도", example: "Leider hatte ich gestern starke Kopfschmerzen.", exampleKo: "아쉽게도 어제 나는 심한 두통이 있었다." },
    { id: "d5-17", cat: "의문사·접속사·부사", type: "adv", article: "", word: "vielleicht", extra: "추측 부사", meaning: "아마도, 어쩌면", example: "Vielleicht kommt sie heute etwas später.", exampleKo: "아마 그녀는 오늘 조금 늦게 올 것이다." },
    { id: "d5-18", cat: "의문사·접속사·부사", type: "adv", article: "", word: "natürlich", extra: "긍정 강조", meaning: "물론, 당연히", example: "Natürlich helfe ich dir gern!", exampleKo: "당연히 기꺼이 널 도와줄게!" },
    { id: "d5-19", cat: "의문사·접속사·부사", type: "adv", article: "", word: "bestimmt", extra: "강한 확신", meaning: "확실히, 틀림없이", example: "Du schaffst die Prüfung ganz bestimmt!", exampleKo: "너는 틀림없이 그 시험에 합격할 거야!" },
    { id: "d5-20", cat: "의문사·접속사·부사", type: "adv", article: "", word: "wirklich", extra: "강조 부사", meaning: "정말로, 진짜로", example: "War das Essen dort wirklich so gut?", exampleKo: "거기 음식이 정말로 그렇게 맛있었니?" },
    { id: "d5-21", cat: "의문사·접속사·부사", type: "adv", article: "", word: "zusammen", extra: "반대: allein", meaning: "함께, 같이", example: "Wir haben früher zusammen an der Uni studiert.", exampleKo: "우리는 예전에 대학교에서 함께 공부했다." },
    { id: "d5-22", cat: "의문사·접속사·부사", type: "adv", article: "", word: "allein", extra: "반대: zusammen", meaning: "혼자서", example: "Warst du allein im Kino?", exampleKo: "영화관에 혼자 있었니?" },
    { id: "d5-23", cat: "의문사·접속사·부사", type: "adv", article: "", word: "besonders", extra: "강조 부사", meaning: "특히, 유난히", example: "Am Abend war es besonders kalt.", exampleKo: "저녁에는 유난히 추웠다." },
    { id: "d5-24", cat: "의문사·접속사·부사", type: "adv", article: "", word: "ziemlich", extra: "정도 부사", meaning: "꽤, 상당히", example: "Vor dem Test war ich ziemlich nervös.", exampleKo: "테스트 전에 나는 꽤 긴장했었다." },
    { id: "d5-25", cat: "의문사·접속사·부사", type: "adv", article: "", word: "fast", extra: "정도 부사", meaning: "거의", example: "Ich habe heute fast acht Stunden gelernt.", exampleKo: "나는 오늘 거의 8시간을 공부했다." },

    // 2. 신체 · 건강 · 병원 (22)
    { id: "d5-26", cat: "신체·건강·병원", type: "noun", article: "der", word: "Körper", plural: "die Körper", meaning: "몸, 신체", example: "Sport ist gut für den ganzen Körper.", exampleKo: "운동은 온몸에 좋다." },
    { id: "d5-27", cat: "신체·건강·병원", type: "noun", article: "der", word: "Kopf", plural: "die Köpfe", meaning: "머리", example: "Mein Kopf tut mir seit heute Morgen weh.", exampleKo: "오늘 아침부터 머리가 아프다." },
    { id: "d5-28", cat: "신체·건강·병원", type: "noun", article: "das", word: "Auge", plural: "die Augen", meaning: "눈", example: "Nach der langen Arbeit waren meine Augen sehr müde.", exampleKo: "긴 작업 후에 내 눈이 매우 피곤했다." },
    { id: "d5-29", cat: "신체·건강·병원", type: "noun", article: "das", word: "Ohr", plural: "die Ohren", meaning: "귀", example: "Bei der Kälte waren meine Ohren ganz rot.", exampleKo: "추위 때문에 내 귀가 완전히 빨개졌다." },
    { id: "d5-30", cat: "신체·건강·병원", type: "noun", article: "die", word: "Nase", plural: "die Nasen", meaning: "코", example: "Meine Nase läuft, ich habe wohl eine Erkältung.", exampleKo: "콧물이 나네, 아무래도 감기에 걸린 것 같아." },
    { id: "d5-31", cat: "신체·건강·병원", type: "noun", article: "der", word: "Mund", plural: "die Münder", meaning: "입", example: "Machen Sie bitte den Mund weit auf!", exampleKo: "입을 크게 벌려 주세요!" },
    { id: "d5-32", cat: "신체·건강·병원", type: "noun", article: "der", word: "Zahn", plural: "die Zähne", meaning: "치아, 이", example: "Ich muss morgen dringend zum Zahnarzt gehen.", exampleKo: "나는 내일 급히 치과에 가야 한다." },
    { id: "d5-33", cat: "신체·건강·병원", type: "noun", article: "der", word: "Hals", plural: "die Hälse", meaning: "목, 목구멍", example: "Gestern hatte ich starke Halsschmerzen.", exampleKo: "어제 나는 심한 인후통이 있었다." },
    { id: "d5-34", cat: "신체·건강·병원", type: "noun", article: "die", word: "Hand", plural: "die Hände", meaning: "손", example: "Vor dem Essen wasche ich mir immer die Hände.", exampleKo: "식사 전에 나는 항상 손을 씻는다." },
    { id: "d5-35", cat: "신체·건강·병원", type: "noun", article: "der", word: "Arm", plural: "die Arme", meaning: "팔", example: "Nach dem Sport hat mein rechter Arm wehgetan.", exampleKo: "운동 후에 내 오른팔이 아팠다." },
    { id: "d5-36", cat: "신체·건강·병원", type: "noun", article: "das", word: "Bein", plural: "die Beine", meaning: "다리", example: "Er ist beim Fußball gefallen und sein Bein tut weh.", exampleKo: "그는 축구하다 넘어져서 다리가 아프다." },
    { id: "d5-37", cat: "신체·건강·병원", type: "noun", article: "der", word: "Fuß", plural: "die Füße", meaning: "발 (zu Fuß: 걸어서)", example: "Vom Hotel zum Bahnhof gehen wir einfach zu Fuß.", exampleKo: "호텔에서 기차역까지는 그냥 걸어서 가자." },
    { id: "d5-38", cat: "신체·건강·병원", type: "noun", article: "der", word: "Bauch", plural: "die Bäuche", meaning: "배", example: "Das Kind hatte gestern Abend Bauchschmerzen.", exampleKo: "그 아이는 어제 저녁에 복통이 있었다." },
    { id: "d5-39", cat: "신체·건강·병원", type: "noun", article: "der", word: "Rücken", plural: "die Rücken", meaning: "등, 허리", example: "Vom langen Sitzen tut mir oft der Rücken weh.", exampleKo: "오래 앉아 있어서 허리(등)가 자주 아프다." },
    { id: "d5-40", cat: "신체·건강·병원", type: "noun", article: "das", word: "Herz", plural: "die Herzen", meaning: "심장, 마음", example: "Vor der Prüfung hat mein Herz sehr schnell geschlagen.", exampleKo: "시험 전에 내 심장이 아주 빠르게 뛰었다." },
    { id: "d5-41", cat: "신체·건강·병원", type: "noun", article: "der", word: "Schmerz", plural: "die Schmerzen", meaning: "통증, 아픔 (주로 복수로 사용)", example: "Haben Sie noch Schmerzen?", exampleKo: "아직도 통증이 있으신가요?" },
    { id: "d5-42", cat: "신체·건강·병원", type: "noun", article: "das", word: "Fieber", plural: "-", meaning: "열(발열)", example: "Gestern Nacht hatte ich fast neununddreißig Grad Fieber.", exampleKo: "어젯밤에 나는 거의 39도의 열이 있었다." },
    { id: "d5-43", cat: "신체·건강·병원", type: "noun", article: "die", word: "Erkältung", plural: "die Erkältungen", meaning: "감기", example: "Im Winter bekommen viele Menschen eine Erkältung.", exampleKo: "겨울에는 많은 사람들이 감기에 걸린다." },
    { id: "d5-44", cat: "신체·건강·병원", type: "noun", article: "das", word: "Medikament", plural: "die Medikamente", meaning: "약, 의약품", example: "Nehmen Sie dieses Medikament dreimal pro Tag!", exampleKo: "이 약을 하루 세 번 복용하세요!" },
    { id: "d5-45", cat: "신체·건강·병원", type: "noun", article: "die", word: "Apotheke", plural: "die Apotheken", meaning: "약국", example: "Ich hole das Medikament sofort in der Apotheke.", exampleKo: "약국에서 그 약을 바로 사 올게요." },
    { id: "d5-46", cat: "신체·건강·병원", type: "noun", article: "das", word: "Krankenhaus", plural: "die Krankenhäuser", meaning: "종합병원", example: "Meine Tante arbeitet als Ärztin im Krankenhaus.", exampleKo: "우리 이모는 종합병원에서 의사로 일하신다." },
    { id: "d5-47", cat: "신체·건강·병원", type: "noun", article: "die", word: "Gesundheit", plural: "-", meaning: "건강 (재채기 시: 건강하세요!)", example: "Gesundheit ist wichtiger als Geld.", exampleKo: "건강이 돈보다 더 중요하다." },

    // 3. 감정 · 상태 형용사 & 필수 동사 (28)
    { id: "d5-48", cat: "감정·상태·동사", type: "adj", article: "", word: "krank", extra: "반대: gesund", meaning: "아픈, 병이 난", example: "Letzte Woche war ich leider drei Tage krank.", exampleKo: "지난주에 나는 유감스럽게도 사흘 동안 아팠다." },
    { id: "d5-49", cat: "감정·상태·동사", type: "adj", article: "", word: "gesund", extra: "반대: krank", meaning: "건강한, 몸에 좋은", example: "Obst und Gemüse sind sehr gesund.", exampleKo: "과일과 채소는 매우 건강에 좋다." },
    { id: "d5-50", cat: "감정·상태·동사", type: "adj", article: "", word: "glücklich", extra: "반대: traurig / unglücklich", meaning: "행복한, 운 좋은", example: "Nach der Reise waren wir alle sehr glücklich.", exampleKo: "여행 후에 우리는 모두 매우 행복했다." },
    { id: "d5-51", cat: "감정·상태·동사", type: "adj", article: "", word: "traurig", extra: "반대: glücklich / froh", meaning: "슬픈", example: "Warum warst du gestern so traurig?", exampleKo: "어제 왜 그렇게 슬퍼했니?" },
    { id: "d5-52", cat: "감정·상태·동사", type: "adj", article: "", word: "nervös", extra: "형용사", meaning: "긴장한, 초조한", example: "Sei nicht nervös, du sprichst schon super!", exampleKo: "긴장하지 마, 너 벌써 말 엄청 잘해!" },
    { id: "d5-53", cat: "감정·상태·동사", type: "adj", article: "", word: "zufrieden", extra: "mit +3격 (~에 만족한)", meaning: "만족한", example: "Bist du mit deiner neuen Wohnung zufrieden?", exampleKo: "새 집에 만족하니?" },
    { id: "d5-54", cat: "감정·상태·동사", type: "adj", article: "", word: "wütend", extra: "비슷: sauer (화난)", meaning: "화가 난, 분노한", example: "Der Gast war wütend, denn der Kaffee war kalt.", exampleKo: "손님은 화가 났다, 커피가 차가웠거든." },
    { id: "d5-55", cat: "감정·상태·동사", type: "adj", article: "", word: "stressig", extra: "명사: der Stress", meaning: "스트레스 많은, 빡빡한", example: "Die letzte Woche im Büro war extrem stressig.", exampleKo: "지난주 사무실 일은 극도로 스트레스였다." },
    { id: "d5-56", cat: "감정·상태·동사", type: "adj", article: "", word: "ruhig", extra: "형용사·부사", meaning: "조용한, 차분한", example: "Unser Hotelzimmer war zum Glück sehr ruhig.", exampleKo: "우리 호텔 방은 다행히 매우 조용했다." },
    { id: "d5-57", cat: "감정·상태·동사", type: "adj", article: "", word: "laut", extra: "반대: leise", meaning: "시끄러운, 큰 소리로", example: "Die Musik auf der Party war viel zu laut!", exampleKo: "파티 음악 소리가 너무 시끄러웠다!" },
    { id: "d5-58", cat: "감정·상태·동사", type: "adj", article: "", word: "leise", extra: "반대: laut", meaning: "작은 소리로, 조용한", example: "Sprich bitte leise, das Kind schläft schon.", exampleKo: "아이가 벌써 자니까 작은 소리로 말해 줘." },
    { id: "d5-59", cat: "감정·상태·동사", type: "adj", article: "", word: "warm", extra: "반대: kühl / kalt", meaning: "따뜻한", example: "Im Frühling war das Wetter angenehm warm.", exampleKo: "봄에는 날씨가 기분 좋게 따뜻했다." },
    { id: "d5-60", cat: "감정·상태·동사", type: "adj", article: "", word: "heiß", extra: "반대: kalt", meaning: "뜨거운, 무더운", example: "Vorsicht, die Suppe ist noch sehr heiß!", exampleKo: "조심해, 수프가 아직 아주 뜨거워!" },
    { id: "d5-61", cat: "감정·상태·동사", type: "adj", article: "", word: "kalt", extra: "반대: warm / heiß", meaning: "추운, 차가운", example: "Im Januar war es in Berlin bitterkalt.", exampleKo: "1월에 베를린은 살을 에는 듯이 추웠다." },
    { id: "d5-62", cat: "감정·상태·동사", type: "adj", article: "", word: "kühl", extra: "형용사", meaning: "서늘한, 시원한", example: "Am Morgen war die Luft noch frisch und kühl.", exampleKo: "아침에는 공기가 아직 상쾌하고 서늘했다." },
    { id: "d5-63", cat: "감정·상태·동사", type: "adj", article: "", word: "schön", extra: "감탄: Wie schön!", meaning: "아름다운, 좋은", example: "Wir hatten gestern einen wunderschönen Tag!", exampleKo: "우리는 어제 정말 아름다운 하루를 보냈다!" },
    { id: "d5-64", cat: "감정·상태·동사", type: "adj", article: "", word: "jung", extra: "반대: alt", meaning: "젊은, 어린", example: "Als Kind war ich sehr neugierig.", exampleKo: "어렸을 때 나는 호기심이 아주 많았다." },
    { id: "d5-65", cat: "감정·상태·동사", type: "adj", article: "", word: "alt", extra: "반대: jung / neu", meaning: "나이 든, 오래된 (Wie alt bist du?)", example: "Wie alt warst du damals?", exampleKo: "너 그 당시에 몇 살이었니?" },
    { id: "d5-66", cat: "감정·상태·동사", type: "adj", article: "", word: "nett", extra: "비슷: freundlich", meaning: "친절한, 좋은", example: "Alle Kollegen waren von Anfang an super nett zu mir.", exampleKo: "모든 동료들이 처음부터 내게 정말 친절했다." },
    { id: "d5-67", cat: "감정·상태·동사", type: "adj", article: "", word: "freundlich", extra: "반대: unfreundlich", meaning: "다정한, 상냥한", example: "Die Ärztin war sehr ruhig und freundlich.", exampleKo: "의사 선생님은 매우 차분하고 다정하셨다." },
    { id: "d5-68", cat: "감정·상태·동사", type: "adj", article: "", word: "langweilig", extra: "반대: interessant / spannend", meaning: "지루한", example: "Der Vortrag war leider total langweilig.", exampleKo: "그 강연은 유감스럽게도 완전히 지루했다." },
    { id: "d5-69", cat: "감정·상태·동사", type: "adj", article: "", word: "interessant", extra: "반대: langweilig", meaning: "흥미로운", example: "Das Gespräch mit ihm war sehr interessant.", exampleKo: "그와의 대화는 매우 흥미로웠다." },
    { id: "d5-70", cat: "감정·상태·동사", type: "verb", article: "", word: "wehtun", extra: "불규칙(분리) · ich tue weh, du tust weh, er tut weh / hat wehgetan (+3격)", meaning: "아프다, 통증이 있다", example: "Was tut Ihnen denn weh?", exampleKo: "어디가 아프신가요?" },
    { id: "d5-71", cat: "감정·상태·동사", type: "verb", article: "", word: "ausruhen", extra: "ruht aus / hat ausgeruht (분리, 주로 sich)", meaning: "푹 쉬다, 휴식하다", example: "Ruh dich heute gut zu Hause aus!", exampleKo: "오늘 집에서 푹 쉬어!" },
    { id: "d5-72", cat: "감정·상태·동사", type: "verb", article: "", word: "untersuchen", extra: "untersucht / hat untersucht (비분리, +4격)", meaning: "진찰하다, 조사하다", example: "Der Arzt hat meinen Hals gründlich untersucht.", exampleKo: "의사가 내 목을 꼼꼼히 진찰했다." },
    { id: "d5-73", cat: "감정·상태·동사", type: "verb", article: "", word: "hoffen", extra: "hofft / hat gehofft", meaning: "바라다, 희망하다", example: "Ich hoffe, es geht dir bald wieder besser!", exampleKo: "네가 곧 다시 괜찮아지길 바라!" },
    { id: "d5-74", cat: "감정·상태·동사", type: "verb", article: "", word: "glauben", extra: "glaubt / hat geglaubt (+3격 사람)", meaning: "믿다, (~라고) 생각하다", example: "Ich glaube, er hatte gestern einfach viel Stress.", exampleKo: "내 생각엔 그가 어제 그냥 스트레스가 많았던 것 같아." },
    { id: "d5-75", cat: "감정·상태·동사", type: "verb", article: "", word: "meinen", extra: "meint / hat gemeint", meaning: "의미하다, 생각하다 (Was meinst du?)", example: "Was meinst du zu meinem Plan?", exampleKo: "내 계획에 대해 어떻게 생각하니?" },

    // 4. A1 12개월·시간·핵심 형용사 확장 (25)
    { id: "d5-76", cat: "월·시간·상태", type: "noun", article: "der", word: "Januar", plural: "-", meaning: "1월 (im Januar)", example: "Im Januar ist es in Deutschland oft sehr kalt.", exampleKo: "1월에 독일은 자주 매우 춥다." },
    { id: "d5-77", cat: "월·시간·상태", type: "noun", article: "der", word: "Februar", plural: "-", meaning: "2월 (im Februar)", example: "Ende Februar habe ich meine große Deutschprüfung.", exampleKo: "2월 말에 나는 큰 독일어 시험이 있다." },
    { id: "d5-78", cat: "월·시간·상태", type: "noun", article: "der", word: "März", plural: "-", meaning: "3월 (im März)", example: "Im März fängt langsam der Frühling an.", exampleKo: "3월에는 서서히 봄이 시작된다." },
    { id: "d5-79", cat: "월·시간·상태", type: "noun", article: "der", word: "April", plural: "-", meaning: "4월 (im April)", example: "Im April wechselt das Wetter sehr oft.", exampleKo: "4월에는 날씨가 아주 자주 바뀐다." },
    { id: "d5-80", cat: "월·시간·상태", type: "noun", article: "der", word: "Mai", plural: "-", meaning: "5월 (im Mai)", example: "Im Mai blühen überall im Park die Blumen.", exampleKo: "5월에는 공원 어디에나 꽃이 핀다." },
    { id: "d5-81", cat: "월·시간·상태", type: "noun", article: "der", word: "Juni", plural: "-", meaning: "6월 (im Juni)", example: "Im Juni sind die Tage am längsten.", exampleKo: "6월에는 낮이 가장 길다." },
    { id: "d5-82", cat: "월·시간·상태", type: "noun", article: "der", word: "Juli", plural: "-", meaning: "7월 (im Juli)", example: "Im Juli fahren viele Familien ans Meer.", exampleKo: "7월에는 많은 가족이 바다로 휴가를 간다." },
    { id: "d5-83", cat: "월·시간·상태", type: "noun", article: "der", word: "August", plural: "-", meaning: "8월 (im August)", example: "Im August war es dieses Jahr besonders heiß.", exampleKo: "올해 8월은 특히 더웠다." },
    { id: "d5-84", cat: "월·시간·상태", type: "noun", article: "der", word: "September", plural: "-", meaning: "9월 (im September)", example: "Im September beginnt in München das Oktoberfest.", exampleKo: "9월에 뮌헨에서는 옥토버페스트가 시작된다." },
    { id: "d5-85", cat: "월·시간·상태", type: "noun", article: "der", word: "Oktober", plural: "-", meaning: "10월 (im Oktober)", example: "Im Oktober ist die Luft kühl und klar.", exampleKo: "10월에는 공기가 서늘하고 맑다." },
    { id: "d5-86", cat: "월·시간·상태", type: "noun", article: "der", word: "November", plural: "-", meaning: "11월 (im November)", example: "Im November wird es schon um siebzehn Uhr dunkel.", exampleKo: "11월에는 벌써 17시에 어두워진다." },
    { id: "d5-87", cat: "월·시간·상태", type: "noun", article: "der", word: "Dezember", plural: "-", meaning: "12월 (im Dezember)", example: "Im Dezember gibt es in jeder Stadt einen Weihnachtsmarkt.", exampleKo: "12월에는 모든 도시에 크리스마스 마켓이 열린다." },
    { id: "d5-88", cat: "월·시간·상태", type: "noun", article: "das", word: "Datum", plural: "die Daten", meaning: "날짜 / (복수) 데이터", example: "Welches Datum haben wir heute?", exampleKo: "오늘이 몇 월 며칠인가요?" },
    { id: "d5-89", cat: "월·시간·상태", type: "noun", article: "der", word: "Anfang", plural: "die Anfänge", meaning: "시작, 초반 (반대: das Ende)", example: "Aller Anfang ist schwer, aber es lohnt sich!", exampleKo: "모든 시작은 어렵지만 그럴 가치가 있다!" },
    { id: "d5-90", cat: "월·시간·상태", type: "noun", article: "das", word: "Ende", plural: "die Enden", meaning: "끝, 말미", example: "Am Ende des Films waren alle sehr glücklich.", exampleKo: "영화 끝부분에는 모두가 매우 행복했다." },
    { id: "d5-91", cat: "월·시간·상태", type: "noun", article: "die", word: "Sekunde", plural: "die Sekunden", meaning: "초 (시간 단위)", example: "Warte bitte eine Sekunde, ich bin gleich fertig!", exampleKo: "1초만 기다려 줘, 금방 끝나!" },
    { id: "d5-92", cat: "월·시간·상태", type: "adj", article: "", word: "lang", extra: "반대: kurz · 비교: länger", meaning: "긴, 오랫동안", example: "Der Weg zum Bahnhof war länger als gedacht.", exampleKo: "기차역 가는 길은 생각보다 더 길었다." },
    { id: "d5-93", cat: "월·시간·상태", type: "adj", article: "", word: "kurz", extra: "반대: lang · 비교: kürzer", meaning: "짧은, 잠깐", example: "Ich mache jetzt eine kurze Pause.", exampleKo: "나는 지금 잠깐 휴식을 취한다." },
    { id: "d5-94", cat: "월·시간·상태", type: "adj", article: "", word: "hoch", extra: "비교: höher / am höchsten", meaning: "높은", example: "Der Berg ist über dreitausend Meter hoch.", exampleKo: "그 산은 높이가 3,000미터가 넘는다." },
    { id: "d5-95", cat: "월·시간·상태", type: "adj", article: "", word: "hell", extra: "반대: dunkel", meaning: "밝은, 환한", example: "Das Zimmer hat große Fenster und ist schön hell.", exampleKo: "그 방은 창문이 크고 예쁘게 환하다." },
    { id: "d5-96", cat: "월·시간·상태", type: "adj", article: "", word: "dunkel", extra: "반대: hell", meaning: "어두운, 짙은", example: "Im Winter ist es morgens noch ganz dunkel.", exampleKo: "겨울에는 아침에도 아직 완전히 어둡다." },
    { id: "d5-97", cat: "월·시간·상태", type: "adj", article: "", word: "voll", extra: "반대: leer", meaning: "가득 찬, 붐비는", example: "Die U-Bahn war heute Morgen total voll.", exampleKo: "오늘 아침 지하철은 완전히 만원이었다." },
    { id: "d5-98", cat: "월·시간·상태", type: "adj", article: "", word: "leer", extra: "반대: voll", meaning: "텅 빈", example: "Mein Glas ist leer — ich hole noch Wasser.", exampleKo: "내 잔이 비었네 — 물 좀 더 가져올게." },
    { id: "d5-99", cat: "월·시간·상태", type: "adj", article: "", word: "fertig", extra: "형용사 (mit +3격)", meaning: "끝난, 준비된, 다 된", example: "Bist du schon mit den Hausaufgaben fertig?", exampleKo: "너 벌써 숙제 다 끝났니?" },
    { id: "d5-100", cat: "월·시간·상태", type: "adj", article: "", word: "kaputt", extra: "형용사", meaning: "고장 난, 부서진", example: "Mein altes Fahrrad ist leider kaputt.", exampleKo: "내 낡은 자전거가 아쉽게도 고장 났다." }
  ],

  grammar: {
    notes: [
      {
        title: "1. sein / haben의 과거형: war & hatte (+ es gab)",
        bullets: [
          "일반 동사는 회화에서 Perfekt를 쓰지만, <b><code>sein</code>과 <code>haben</code>만큼은 회화에서도 95% 과거형(<code>war</code> / <code>hatte</code>)을 그대로 씁니다!</b>",
          "화법조동사처럼 <b><code>ich</code>와 <code>er/sie/es</code>의 형태가 100% 똑같습니다!</b> (<code>ich war = er war</code>, <code>ich hatte = er hatte</code>)",
          "보너스: <code>es gibt</code>(~이 있다)의 과거형은 <b><code>es gab</code></b> (~이 있었다)! 예: <code>Auf der Party <b>gab es</b> gutes Essen.</code>"
        ],
        table: {
          headers: ["인칭", "sein 과거 (war-)", "haben 과거 (hatt-)", "실전 회화 예문"],
          rows: [
            ["ich", "<b>war</b>", "<b>hatte</b>", "Gestern <b>war</b> ich krank und <b>hatte</b> Fieber."],
            ["du", "war<b>st</b>", "hatte<b>st</b>", "Wo <b>warst</b> du? <b>Hattest</b> du keine Zeit?"],
            ["er / sie / es", "<b>war</b>", "<b>hatte</b>", "Das Wetter <b>war</b> schön, aber er <b>hatte</b> viel Arbeit."],
            ["wir / sie / Sie", "war<b>en</b>", "hatte<b>n</b>", "Wir <b>waren</b> in Berlin und <b>hatten</b> viel Spaß!"],
            ["ihr", "war<b>t</b>", "hatte<b>t</b>", "<b>Wart</b> ihr zufrieden? <b>Hattet</b> ihr Hunger?"]
          ]
        }
      },
      {
        title: "2. 의문문 완전 정복: W-의문사 3쌍 & 부정 질문 반박 doch!",
        table: {
          headers: ["핵심 구분", "의문사", "예문 & 포인트"],
          rows: [
            ["장소 3형제", "<b>Wo</b> (어디에) · <b>Wohin</b> (어디로) · <b>Woher</b> (어디서부터)", "<b>Wo</b> wohnst du? / <b>Wohin</b> fährst du? / <b>Woher</b> kommst du?"],
            ["사람 격변화", "<b>Wer</b> (누가 1격) · <b>Wen</b> (누구를 4격) · <b>Wem</b> (누구에게 3격)", "<b>Wer</b> ist das? / <b>Wen</b> triffst du? / <b>Wem</b> hilfst du?"],
            ["선택 의문관사", "<b>Welcher / Welche / Welches</b> (+명사 성·격 일치!)", "<b>Welcher</b> Bus fährt? / <b>Welchen</b> Film (남 4격) siehst du?"],
            ["부정 질문 대답", "<b>Doch!</b> (부정 질문을 뒤집어 긍정할 때!) vs <b>Nein</b>", "Hast du <b>keine</b> Zeit?<br>→ <b>Doch</b>, ich habe Zeit! (아니, 시간 있어!)<br>→ <b>Nein</b>, leider nicht. (응, 시간 없어.)"]
          ]
        },
        tip: "한국어와 정반대 주의! '안 피곤해?'(<code>Bist du nicht müde?</code>)에 '응, 안 피곤해'는 <b><code>Nein</code></b>, '아니, 피곤해!'는 무조건 <b><code>Doch!</code></b>입니다!"
      },
      {
        title: "3. 0번 자리 등위접속사 5총사 — ADUSO 공식",
        bullets: [
          "<b>A</b>ber(그러나) · <b>D</b>enn(왜냐하면) · <b>U</b>nd(그리고) · <b>S</b>ondern(~가 아니라) · <b>O</b>der(또는)",
          "<b>핵심 규칙 (Position 0)</b>: 이 5개 접속사는 문장 자리 번호를 차지하지 않는 <b>0번 자리</b>입니다! 따라서 뒤에 곧바로 <b><code>주어(1) + 정동사(2)</code> 정상 평서문 어순</b>이 옵니다.",
          "<b><code>aber</code> vs <code>sondern</code></b>: 앞 문장에 부정어(<code>nicht / kein</code>)가 있고 'A가 아니라 (대신) B다'라고 정정할 때는 반드시 <b><code>sondern</code></b>! 단순 역접('~지만')은 <code>aber</code>!"
        ],
        tip: "비교: <code>Ich komme nicht heute, <b>sondern</b> ich komme morgen.</code> (오늘이 아니라 내일) vs <code>Ich habe keine Zeit, <b>aber</b> ich helfe dir kurz.</code> (시간은 없지만 도와줄게)"
      }
    ],
    drills: [
      { id: "g5-01", type: "choice", prompt: "Gestern ______ ich sehr müde, denn ich ______ viel Arbeit.", options: ["war / hatte", "wart / hattet", "ware / hatte", "war / hattest"], answer: "war / hatte", explain: "ich의 과거형은 어미 없이 ich war / ich hatte입니다!" },
      { id: "g5-02", type: "choice", prompt: "Wo ______ ihr am Wochenende? ______ ihr viel Spaß?", options: ["waren / Hatten", "wart / Hattet", "warst / Hattest", "wart / Hatten"], answer: "wart / Hattet", explain: "ihr(너희들)에 대한 과거형은 ihr wart / ihr hattet입니다." },
      { id: "g5-03", type: "choice", prompt: "______ seid ihr im Urlaub geflogen? — Nach Spanien!", options: ["Wo", "Woher", "Wohin", "Wann"], answer: "Wohin", explain: "'어디로'(목적지·방향)를 물을 때는 Wohin을 씁니다! (Nach Spanien = 스페인으로)" },
      { id: "g5-04", type: "choice", prompt: "______ hast du gestern im Café geholfen? — Meinem Freund!", options: ["Wer", "Wen", "Wem", "Was"], answer: "Wem", explain: "helfen은 3격 동사이므로 '누구에게'(3격)를 묻는 Wem을 써야 합니다!" },
      { id: "g5-05", type: "choice", prompt: "______ hast du am Abend angerufen? — Meine Schwester!", options: ["Wer", "Wen", "Wem", "Wo"], answer: "Wen", explain: "anrufen은 4격 목적어를 취하므로 '누구를'(4격)을 묻는 Wen이 정답입니다." },
      { id: "g5-06", type: "choice", prompt: "Hast du heute keine Zeit? — ______, ich habe heute viel Zeit!", options: ["Ja", "Nein", "Doch", "Nicht"], answer: "Doch", explain: "부정어(keine)가 들어간 질문을 반박해 '아니, 시간 많아!'라고 긍정할 때는 Doch!를 씁니다." },
      { id: "g5-07", type: "choice", prompt: "Er wohnt nicht in München, ______ er wohnt in Hamburg.", options: ["aber", "sondern", "denn", "oder"], answer: "sondern", explain: "nicht A, sondern B (뮌헨이 아니라 함부르크에 산다) 정정 구문입니다!" },
      { id: "g5-08", type: "choice", prompt: "등위접속사 denn 뒤의 어순이 올바른 문장은?", options: ["Ich bleibe zu Hause, denn ich bin krank.", "Ich bleibe zu Hause, denn bin ich krank.", "Ich bleibe zu Hause, denn ich krank bin.", "Ich bleibe zu Hause, denn krank bin ich."], answer: "Ich bleibe zu Hause, denn ich bin krank.", explain: "denn은 0번 자리 접속사이므로 뒤에 주어(1: ich) + 동사(2: bin) 평서문 어순이 그대로 옵니다!" },
      { id: "g5-09", type: "choice", prompt: "______ Mantel kaufst du? (der Mantel — 남성 4격 목적어)", options: ["Welcher", "Welche", "Welches", "Welchen"], answer: "Welchen", explain: "kaufen의 목적어(남성 4격)이므로 정관사 den처럼 어미 -en이 붙어 Welchen이 됩니다." },
      { id: "g5-10", type: "choice", prompt: "Mein Kopf ______ mir seit heute Morgen stark ______! (wehtun)", options: ["wehtut / -", "tut / weh", "hat / weh", "macht / weh"], answer: "tut / weh", explain: "분리동사 wehtun(아프다): 3인칭 단수 tut가 2번 자리, 분리전철 weh가 문장 끝으로 갑니다!" },
      { id: "g5-11", type: "input", prompt: "빈칸에 sein의 알맞은 과거형을 쓰세요: Wo ______ du gestern Abend?", answer: "warst", explain: "du에 대한 sein 과거형은 warst입니다." },
      { id: "g5-12", type: "input", prompt: "빈칸에 haben의 알맞은 과거형을 쓰세요: Wir ______ im Urlaub super Wetter!", answer: "hatten", explain: "wir에 대한 haben 과거형은 hatten입니다." },
      { id: "g5-13", type: "input", prompt: "빈칸에 알맞은 의문사를 쓰세요: ______ kommst du? — Ich komme aus Südkorea. (대문자 시작)", answer: "Woher", accept: ["Woher", "woher"], explain: "출신·출처(aus Südkorea)를 물을 때는 Woher를 씁니다." },
      { id: "g5-14", type: "input", prompt: "빈칸에 알맞은 대답(Ja / Nein / Doch 중 택1)을 쓰세요: Sprichst du kein Deutsch? — ______, ich lerne jeden Tag intensiv!", answer: "Doch", accept: ["Doch", "doch"], explain: "부정의문문(kein Deutsch?)을 반박해 긍정할 때는 Doch입니다!" },
      { id: "g5-15", type: "input", prompt: "빈칸에 알맞은 접속사(ADUSO)를 쓰세요: Das Hotel war teuer, ______ das Zimmer war sehr klein.", answer: "aber", explain: "단순 역접('비쌌지만 방은 작았다')은 aber입니다." },
      { id: "g5-16", type: "input", prompt: "빈칸에 알맞은 접속사(ADUSO)를 쓰세요: Sie geht heute früh ins Bett, ______ sie hatte einen stressigen Tag.", answer: "denn", explain: "뒤에 이유를 설명하며 주어+동사 정상 어순이 이어지므로 denn입니다." },
      { id: "g5-17", type: "input", prompt: "빈칸에 알맞은 접속사(ADUSO)를 쓰세요: Ich trinke keinen Kaffee, ______ einen heißen Tee.", answer: "sondern", explain: "keinen A, sondern B (커피가 아니라 따뜻한 차) 구문입니다." },
      { id: "g5-18", type: "input", prompt: "의문사 두 단어를 쓰세요: ______ ______ hat der Flug gedauert? — Elf Stunden! (얼마나 오래)", answer: "Wie lange", accept: ["Wie lange", "wie lange"], explain: "소요 시간('얼마나 오래')을 물을 때는 Wie lange를 씁니다." },
      { id: "g5-19", type: "input", prompt: "과거 표현을 채우세요(es gibt의 과거형): Im Restaurant ______ ______ sehr leckeres Essen. (공백으로 두 단어)", answer: "gab es", explain: "1번 자리에 Im Restaurant가 왔으므로 도치되어 gab(2) + es(3)가 됩니다!" },
      { id: "g5-20", type: "input", prompt: "한→독 작문: 어제 나는 아팠고 열이 있었다. (Gestern, krank, Fieber, war, hatte 사용)", answer: "Gestern war ich krank und hatte Fieber.", accept: ["Gestern war ich krank und hatte Fieber", "Gestern war ich krank und hatte Fieber.", "Gestern war ich krank und ich hatte Fieber.", "Gestern war ich krank und ich hatte Fieber"], explain: "Gestern(1) + war(2) + ich(3) + krank + und(0) + (ich) hatte Fieber!" }
    ]
  },

  readings: [
    {
      id: "r5-1",
      title: "Text 1 · Mein erstes Jahr in Deutschland: Wie war es wirklich?",
      level: "A1+",
      sentences: [
        { de: "Viele Freunde fragen mich oft: Wie war eigentlich dein erstes Jahr in Deutschland?", ko: "많은 친구들이 내게 자주 묻는다: 실은 독일에서의 네 첫해가 어땠어?" },
        { de: "Ehrlich gesagt: Am Anfang war alles neu und ich war oft ziemlich nervös!", ko: "솔직히 말하면: 처음에는 모든 게 새로웠고 나는 자주 꽤 긴장했었다!" },
        { de: "Ich hatte noch keine Freunde in der Stadt und mein Deutsch war noch nicht besonders gut.", ko: "나는 그 도시에 아직 친구가 없었고 내 독일어도 아직 그다지 좋지 않았다." },
        { de: "Im Winter war es außerdem sehr kalt und dunkel, deshalb war ich manchmal ein bisschen traurig.", ko: "게다가 겨울에는 매우 춥고 어두웠고, 그래서 가끔 조금 슬프기도 했다." },
        { de: "Aber ich habe nicht aufgegeben, sondern ich habe jeden Tag intensiv geübt und mit Nachbarn gesprochen!", ko: "하지만 나는 포기하지 않았고, 대신 매일 집중적으로 연습하며 이웃들과 대화했다!" },
        { de: "Nach zwei Monaten war alles plötzlich viel leichter, denn ich hatte endlich nette Kollegen und Freunde.", ko: "두 달 후에는 모든 것이 갑자기 훨씬 쉬워졌다, 왜냐하면 마침내 친절한 동료들과 친구들이 생겼기 때문이다." },
        { de: "Im Frühling gab es überall Feste im Park und wir hatten zusammen unglaublich viel Spaß.", ko: "봄에는 공원 곳곳에 축제가 열렸고 우리는 함께 믿을 수 없을 만큼 즐거웠다." },
        { de: "Das Jahr war manchmal stressig, aber am Ende war ich wirklich glücklich und stolz!", ko: "그 해는 가끔 스트레스도 있었지만, 끝에는 정말 행복하고 자랑스러웠다!" }
      ],
      glossary: {
        "Ehrlich gesagt": { base: "ehrlich gesagt", meaning: "솔직히 말하면 (회화 필수!)" },
        "Am Anfang": { base: "am Anfang", meaning: "처음에 (반대: am Ende 끝에)" },
        "außerdem": { base: "außerdem", meaning: "게다가, 그 밖에도" },
        "dunkel": { base: "dunkel", meaning: "어두운 (반대: hell 밝은)" },
        "aufgegeben": { base: "aufgeben (분리: hat aufgegeben)", meaning: "포기하다" },
        "viel leichter": { base: "leicht 비교급", meaning: "훨씬 더 쉬운" },
        "gab es": { base: "es gibt 과거형", meaning: "~이 있었다" },
        "Feste": { base: "das Fest, -e", meaning: "축제" },
        "unglaublich": { base: "unglaublich", meaning: "믿을 수 없을 만큼, 엄청나게" },
        "stolz": { base: "stolz (auf +4격)", meaning: "자랑스러운" }
      },
      questions: [
        { q: "Wie war der Erzähler am Anfang in Deutschland?", options: ["Er war sofort zufrieden und ruhig.", "Er war oft ziemlich nervös und hatte noch keine Freunde.", "Er war wütend auf seine Nachbarn."], answer: 1 },
        { q: "Was hat er gemacht, statt aufzugeben?", options: ["Er ist sofort nach Hause geflogen.", "Er hat jeden Tag intensiv geübt und mit Nachbarn gesprochen.", "Er hat den ganzen Winter nur geschlafen."], answer: 1 },
        { q: "Warum war nach zwei Monaten alles leichter?", options: ["Er hatte endlich nette Kollegen und Freunde.", "Er hat ein großes Auto gekauft.", "Er musste nicht mehr arbeiten."], answer: 0 }
      ]
    },
    {
      id: "r5-2",
      title: "Text 2 · Beim Arzt: Was fehlt Ihnen denn? (병원 진료 대화)",
      level: "A1+",
      sentences: [
        { de: "Ärztin: Guten Tag, Herr Kim! Nehmen Sie bitte Platz. Was fehlt Ihnen denn?", ko: "의사: 안녕하세요, 김 선생님! 앉으세요. 어디가 불편하신가요?" },
        { de: "Herr Kim: Guten Tag, Frau Doktor. Mir geht es leider gar nicht gut. Mein Kopf und mein Hals tun mir stark weh.", ko: "김 씨: 안녕하세요, 선생님. 몸 상태가 전혀 좋지 않아요. 머리와 목이 심하게 아픕니다." },
        { de: "Ärztin: Seit wann haben Sie diese Schmerzen? Und hatten Sie gestern Nacht auch Fieber?", ko: "의사: 언제부터 이런 통증이 있으셨나요? 그리고 어젯밤에 열도 있으셨나요?" },
        { de: "Herr Kim: Die Schmerzen haben vorgestern angefangen. Und ja, gestern Abend hatte ich fast neununddreißig Grad Fieber!", ko: "김 씨: 통증은 그저께 시작됐어요. 그리고 네, 어제 저녁에는 거의 39도까지 열이 났어요!" },
        { de: "Ärztin: Haben Sie denn noch gar kein Medikament genommen?", ko: "의사: 그럼 아직 약을 전혀 안 드셨나요?" },
        { de: "Herr Kim: Doch! Ich habe gestern eine Tablette aus der Apotheke genommen, aber sie hat leider nicht viel geholfen.", ko: "김 씨: 아뇨, 먹었어요! 어제 약국에서 알약 하나를 사서 먹었는데 아쉽게도 별로 도움이 안 됐어요." },
        { de: "Ärztin: Machen Sie bitte mal den Mund weit auf... Ja, Ihr Hals ist ganz rot. Sie haben keine Grippe, sondern eine starke Erkältung.", ko: "의사: 입을 크게 한번 벌려 보세요... 네, 목이 완전히 부어 빨갛네요. 독감은 아니고 심한 감기입니다." },
        { de: "Ärztin: Ich schreibe Ihnen ein Rezept. Gehen Sie heute nicht zur Arbeit, sondern ruhen Sie sich drei Tage im Bett aus und trinken Sie viel warmen Tee! Gute Besserung!", ko: "의사: 처방전을 써 드릴게요. 오늘 출근하지 마시고 사흘 동안 침대에서 푹 쉬면서 따뜻한 차를 많이 드세요! 빠른 쾌유를 빕니다!" }
      ],
      glossary: {
        "Was fehlt Ihnen?": { base: "병원 단골 인사", meaning: "어디가 불편하신가요? (무엇이 부족하신가요?)" },
        "tun ... weh": { base: "wehtun (+3격, 복수 주어 tun)", meaning: "아프다 (Kopf und Hals tun mir weh)" },
        "Seit wann": { base: "seit wann", meaning: "언제부터" },
        "Tablette": { base: "die Tablette, -n", meaning: "알약, 정제" },
        "Grippe": { base: "die Grippe, -n", meaning: "독감(인플루엔자)" },
        "Rezept": { base: "das Rezept, -e", meaning: "처방전 / 요리 레시피" },
        "Gute Besserung!": { base: "회화 필수 인사", meaning: "몸 조리 잘하세요! 쾌유를 빕니다!" }
      },
      questions: [
        { q: "Was tut Herrn Kim stark weh?", options: ["Sein Rücken und sein Bein", "Sein Kopf und sein Hals", "Seine Augen und seine Ohren"], answer: 1 },
        { q: "Hat Herr Kim schon ein Medikament genommen?", options: ["Nein, noch gar nichts.", "Doch, eine Tablette aus der Apotheke.", "Ja, im Krankenhaus."], answer: 1 },
        { q: "Was soll Herr Kim jetzt machen?", options: ["Sofort wieder ins Büro gehen und Sport machen.", "Drei Tage im Bett bleiben, sich ausruhen und warmen Tee trinken.", "In eine andere Stadt reisen."], answer: 1 }
      ]
    }
  ],

  output: {
    writingPrompt: {
      title: "Day 5 작문 과제: Ein unvergesslicher Tag oder meine letzte Erkältung",
      instructions: "7~9문장으로 기억에 남는 하루(여행·시험·파티) 또는 최근 아팠던 경험을 써보세요! war와 hatte를 각각 2회 이상 사용하고, 등위접속사(und, aber, denn, sondern, oder) 중 4개 이상을 정확히 써보세요.",
      starters: [
        "Letzten Monat / Letzte Woche war ich ..., und das Wetter war ...",
        "Zuerst hatte ich ..., aber ...",
        "Ich war nicht ..., sondern ich war ...",
        "Am Abend bin ich ..., denn ich hatte ...",
        "Am Ende war ich sehr zufrieden / glücklich!"
      ]
    },
    speakingRoleplay: {
      title: "Day 5 회화 롤플레이 & 2분 독백",
      scenarios: [
        { name: "시나리오 1: 독일 병원에서 증상 설명 & 처방받기", desc: "의사의 질문(Was fehlt Ihnen? / Seit wann? / Hatten Sie Fieber? / Haben Sie kein Medikament genommen?)에 신체 어휘·war/hatte·Doch!를 활용해 답하기", promptToCopy: "Day 5 회화 롤플레이 시나리오 1 (독일 병원 진료 대화) 시작하자! 네가 독일인 의사 역할로 'Guten Tag! Was fehlt Ihnen denn?' 하고 진료를 시작해 줘." },
        { name: "시나리오 2: 1년 전의 나와 지금의 나 비교 2분 독백", desc: "타이머를 켜고 1년 전에는 어디에 있었고 무엇이 있었는지(war/hatte), 그리고 지금은 어떤지 aber/denn/sondern으로 연결해 2분간 말하기", promptToCopy: "Day 5 '1년 전의 나와 지금의 나' 2분 독백을 연습했어. 내 문장들을 보낼 테니 war/hatte 활용과 ADUSO 접속사 어순을 첨삭해 줘!" }
      ]
    }
  }
};
