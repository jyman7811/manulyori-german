window.DEUTSCH_DAYS = window.DEUTSCH_DAYS || {};

window.DEUTSCH_DAYS[4] = {
  day: 4,
  phase: "A1",
  title: "Day 4 · 현재완료 Perfekt 완전 정복 (haben vs sein · 불규칙 P.II)",
  summary: "독일어 일상 회화에서 과거를 말할 때 90% 이상 쓰이는 현재완료(Perfekt)의 문장 괄호 구조, haben/sein 조동사 선택 공식, 그리고 5대 과거분사(Partizip II) 패턴을 완벽히 체화합니다.",
  checklist: [
    "Block 1: Day 1~3 어휘 SRS 복습(40분) + Day 4 필수 완료형 동사·여행 어휘 75개 암기(80분)",
    "Block 2: Perfekt 구조 · haben vs sein · Partizip II 5대 규칙 정리 + 실전 드릴 20문제",
    "Block 3: 과거 여행기 & 월요일 수다 독해 2편 정독 + ElevenLabs V4 감정 음성 쉐도잉",
    "Block 4: 어제·지난 주말 일기 Perfekt 작문(채팅 첨삭) + 주말 안부 롤플레이 & 2분 독백"
  ],

  vocab: [
    // 1. sein 완료 핵심 동사 (16)
    { id: "d4-01", cat: "sein 완료 동사", type: "verb", article: "", word: "bleiben", extra: "bleibt / ist geblieben (예외 sein 완료!)", meaning: "머무르다, 남다", example: "Gestern bin ich den ganzen Tag zu Hause geblieben.", exampleKo: "어제 나는 하루 종일 집에 머물렀다." },
    { id: "d4-02", cat: "sein 완료 동사", type: "verb", article: "", word: "passieren", extra: "passiert / ist passiert (예외 sein, ge- 없음!)", meaning: "(일이) 일어나다, 발생하다", example: "Was ist denn hier passiert?", exampleKo: "도대체 여기서 무슨 일이 일어난 거야?" },
    { id: "d4-03", cat: "sein 완료 동사", type: "verb", article: "", word: "fliegen", extra: "fliegt / ist geflogen", meaning: "날다, 비행기로 가다", example: "Letzten Monat sind wir nach München geflogen.", exampleKo: "지난달에 우리는 비행기를 타고 뮌헨에 갔다." },
    { id: "d4-04", cat: "sein 완료 동사", type: "verb", article: "", word: "laufen", extra: "불규칙(au→äu) · du läufst, er läuft / ist gelaufen", meaning: "달리다, 걸어가다", example: "Ich bin heute Morgen fünf Kilometer im Park gelaufen.", exampleKo: "나는 오늘 아침 공원에서 5킬로미터를 달렸다." },
    { id: "d4-05", cat: "sein 완료 동사", type: "verb", article: "", word: "schwimmen", extra: "schwimmt / ist geschwommen", meaning: "수영하다", example: "Im Sommer sind die Kinder lange im Meer geschwommen.", exampleKo: "여름에 아이들은 바다에서 오랫동안 수영했다." },
    { id: "d4-06", cat: "sein 완료 동사", type: "verb", article: "", word: "reisen", extra: "reist / ist gereist", meaning: "여행하다", example: "Früher ist mein Vater oft durch Europa gereist.", exampleKo: "예전에 우리 아버지는 유럽 전역을 자주 여행하셨다." },
    { id: "d4-07", cat: "sein 완료 동사", type: "verb", article: "", word: "wandern", extra: "wandert / ist gewandert", meaning: "하이킹하다, 등산하다", example: "Am Wochenende sind wir in den Bergen gewandert.", exampleKo: "주말에 우리는 산에서 하이킹을 했다." },
    { id: "d4-08", cat: "sein 완료 동사", type: "verb", article: "", word: "fallen", extra: "불규칙(a→ä) · du fällst, er fällt / ist gefallen", meaning: "떨어지다, 넘어지다", example: "Mein Handy ist leider auf den Boden gefallen!", exampleKo: "내 휴대폰이 안타깝게도 바닥에 떨어졌다!" },
    { id: "d4-09", cat: "sein 완료 동사", type: "verb", article: "", word: "aufwachen", extra: "wacht auf / ist aufgewacht (분리, 상태변화)", meaning: "잠에서 깨다", example: "Heute bin ich schon um sechs Uhr aufgewacht.", exampleKo: "오늘 나는 벌써 6시에 잠에서 깼다." },
    { id: "d4-10", cat: "sein 완료 동사", type: "verb", article: "", word: "einschlafen", extra: "불규칙(a→ä, 분리) · du schläfst ein, er schläft ein / ist eingeschlafen", meaning: "잠들다", example: "Nach dem langen Tag bin ich sofort eingeschlafen.", exampleKo: "긴 하루 끝에 나는 즉시 잠들었다." },
    { id: "d4-11", cat: "sein 완료 동사", type: "verb", article: "", word: "umziehen", extra: "zieht um / ist umgezogen (분리, 이동)", meaning: "이사하다", example: "Meine Schwester ist letzte Woche nach Berlin umgezogen.", exampleKo: "내 여동생은 지난주에 베를린으로 이사했다." },
    { id: "d4-12", cat: "sein 완료 동사", type: "verb", article: "", word: "ausgehen", extra: "geht aus / ist ausgegangen (분리, 이동)", meaning: "외출하다, 놀러 나가다", example: "Am Freitagabend sind wir mit Freunden ausgegangen.", exampleKo: "금요일 저녁에 우리는 친구들과 놀러 나갔다." },
    { id: "d4-13", cat: "sein 완료 동사", type: "verb", article: "", word: "spazieren gehen", extra: "geht spazieren / ist spazieren gegangen", meaning: "산책하다", example: "Nach dem Essen sind wir eine Stunde spazieren gegangen.", exampleKo: "식사 후에 우리는 한 시간 동안 산책했다." },
    { id: "d4-14", cat: "sein 완료 동사", type: "verb", article: "", word: "sterben", extra: "불규칙(e→i) · du stirbst, er stirbt / ist gestorben (상태변화)", meaning: "죽다, 사망하다", example: "Goethe ist im Jahr 1832 in Weimar gestorben.", exampleKo: "괴테는 1832년 바이마르에서 사망했다." },
    { id: "d4-15", cat: "sein 완료 동사", type: "verb", article: "", word: "wachsen", extra: "불규칙(a→ä) · du/er wächst / ist gewachsen (상태변화)", meaning: "자라다, 성장하다", example: "Dein Sohn ist aber schnell gewachsen!", exampleKo: "네 아들이 정말 빨리 자랐구나!" },
    { id: "d4-16", cat: "sein 완료 동사", type: "verb", article: "", word: "verschwinden", extra: "verschwindet / ist verschwunden (비분리)", meaning: "사라지다", example: "Mein Koffer ist am Flughafen plötzlich verschwunden!", exampleKo: "내 캐리어가 공항에서 갑자기 사라졌다!" },

    // 2. haben 불규칙·혼합·특수 완료 동사 (22)
    { id: "d4-17", cat: "haben 불규칙·특수", type: "verb", article: "", word: "bringen", extra: "불규칙(혼합) · bringt / brachte / hat gebracht (+3격 +4격)", meaning: "가져다주다, 데려다주다", example: "Der Kellner hat uns endlich die Rechnung gebracht.", exampleKo: "웨이터가 마침내 우리에게 계산서를 가져다주었다." },
    { id: "d4-18", cat: "haben 불규칙·특수", type: "verb", article: "", word: "denken", extra: "불규칙(혼합) · denkt / dachte / hat gedacht (an +4격)", meaning: "생각하다", example: "Ich habe gestern oft an dich gedacht.", exampleKo: "나는 어제 네 생각을 자주 했다." },
    { id: "d4-19", cat: "haben 불규칙·특수", type: "verb", article: "", word: "kennen", extra: "불규칙(혼합) · kennt / kannte / hat gekannt (+4격)", meaning: "(사람·장소를) 알다", example: "Ich habe dieses Restaurant vorher noch nicht gekannt.", exampleKo: "나는 이 식당을 이전에는 아직 몰랐다." },
    { id: "d4-20", cat: "haben 불규칙·특수", type: "verb", article: "", word: "wissen", extra: "불규칙(ich/er 같음) · ich/er weiß, du weißt / wusste / hat gewusst (+4격)", meaning: "(사실·정보를) 알다", example: "Das habe ich leider wirklich nicht gewusst!", exampleKo: "그건 내가 유감스럽게도 정말 몰랐어!" },
    { id: "d4-21", cat: "haben 불규칙·특수", type: "verb", article: "", word: "nennen", extra: "불규칙(혼합) · nennt / nannte / hat genannt (+4격)", meaning: "부르다, 이름을 대다", example: "Er hat mir seinen Namen schon einmal genannt.", exampleKo: "그는 나에게 자기 이름을 이미 한 번 말해주었다." },
    { id: "d4-22", cat: "haben 불규칙·특수", type: "verb", article: "", word: "treffen", extra: "불규칙(e→i) · du triffst, er trifft / hat getroffen (+4격)", meaning: "만나다", example: "Wen hast du gestern im Café getroffen?", exampleKo: "어제 카페에서 누구를 만났니?" },
    { id: "d4-23", cat: "haben 불규칙·특수", type: "verb", article: "", word: "bitten", extra: "bittet / hat gebeten (um +4격)", meaning: "부탁하다, 요청하다", example: "Ich habe meinen Freund um Hilfe gebeten.", exampleKo: "나는 내 친구에게 도움을 부탁했다." },
    { id: "d4-24", cat: "haben 불규칙·특수", type: "verb", article: "", word: "liegen", extra: "liegt / hat gelegen", meaning: "놓여 있다, 누워 있다", example: "Das Buch hat die ganze Zeit auf dem Tisch gelegen.", exampleKo: "그 책은 내내 책상 위에 놓여 있었다." },
    { id: "d4-25", cat: "haben 불규칙·특수", type: "verb", article: "", word: "sitzen", extra: "sitzt / hat gesessen", meaning: "앉아 있다", example: "Wir haben zwei Stunden gemütlich im Park gesessen.", exampleKo: "우리는 두 시간 동안 공원에 편안히 앉아 있었다." },
    { id: "d4-26", cat: "haben 불규칙·특수", type: "verb", article: "", word: "stehen", extra: "steht / hat gestanden", meaning: "서 있다", example: "Vor dem Kino haben sehr viele Menschen gestanden.", exampleKo: "영화관 앞에 아주 많은 사람들이 서 있었다." },
    { id: "d4-27", cat: "haben 불규칙·특수", type: "verb", article: "", word: "tragen", extra: "불규칙(a→ä) · du trägst, er trägt / hat getragen (+4격)", meaning: "입다, 들다, 나르다", example: "Er hat meinen schweren Koffer bis zum Zug getragen.", exampleKo: "그는 내 무거운 캐리어를 기차까지 들어 주었다." },
    { id: "d4-28", cat: "haben 불규칙·특수", type: "verb", article: "", word: "waschen", extra: "불규칙(a→ä) · du wäschst, er wäscht / hat gewaschen (+4격)", meaning: "씻다, 세탁하다", example: "Am Samstag habe ich meine ganze Kleidung gewaschen.", exampleKo: "토요일에 나는 옷을 전부 세탁했다." },
    { id: "d4-29", cat: "haben 불규칙·특수", type: "verb", article: "", word: "backen", extra: "불규칙(a→ä) · du bäckst, er bäckt / hat gebacken (+4격)", meaning: "(빵·케이크를) 굽다", example: "Zum Geburtstag hat meine Mutter einen Kuchen gebacken.", exampleKo: "생일에 어머니께서 케이크를 구워 주셨다." },
    { id: "d4-30", cat: "haben 불규칙·특수", type: "verb", article: "", word: "schließen", extra: "schließt / hat geschlossen (+4격)", meaning: "닫다", example: "Der Supermarkt hat heute schon um achtzehn Uhr geschlossen.", exampleKo: "슈퍼마켓은 오늘 벌써 18시에 문을 닫았다." },
    { id: "d4-31", cat: "haben 불규칙·특수", type: "verb", article: "", word: "verlieren", extra: "verliert / hat verloren (비분리, +4격)", meaning: "잃어버리다, (경기에서) 지다", example: "Oh nein, ich habe meinen Schlüssel im Park verloren!", exampleKo: "아 안 돼, 공원에서 열쇠를 잃어버렸어!" },
    { id: "d4-32", cat: "haben 불규칙·특수", type: "verb", article: "", word: "gewinnen", extra: "gewinnt / hat gewonnen (비분리, +4격)", meaning: "이기다, 당첨되다, 얻다", example: "Unsere Mannschaft hat das Spiel endlich gewonnen!", exampleKo: "우리 팀이 드디어 경기에서 이겼다!" },
    { id: "d4-33", cat: "haben 불규칙·특수", type: "verb", article: "", word: "entscheiden", extra: "entscheidet / hat entschieden (비분리)", meaning: "결정하다", example: "Wir haben das gestern Abend zusammen entschieden.", exampleKo: "우리는 어제 저녁에 그것을 함께 결정했다." },
    { id: "d4-34", cat: "haben 불규칙·특수", type: "verb", article: "", word: "gefallen", extra: "불규칙(a→ä, 비분리) · du gefällst, er gefällt / hat gefallen (+3격)", meaning: "마음에 들다", example: "Der Film hat mir wirklich super gefallen!", exampleKo: "그 영화는 정말 내 마음에 쏙 들었다!" },
    { id: "d4-35", cat: "haben 불규칙·특수", type: "verb", article: "", word: "aufräumen", extra: "räumt auf / hat aufgeräumt (분리, +4격)", meaning: "치우다, 정돈하다", example: "Am Morgen habe ich zuerst mein Zimmer aufgeräumt.", exampleKo: "아침에 나는 먼저 내 방을 치웠다." },
    { id: "d4-36", cat: "haben 불규칙·특수", type: "verb", article: "", word: "studieren", extra: "studiert / hat studiert (-ieren: ge- 없음!)", meaning: "(대학 전공을) 공부하다", example: "Mein Bruder hat drei Jahre in Heidelberg studiert.", exampleKo: "내 형은 하이델베르크에서 3년 동안 대학을 다녔다." },
    { id: "d4-37", cat: "haben 불규칙·특수", type: "verb", article: "", word: "fotografieren", extra: "fotografiert / hat fotografiert (-ieren: ge- 없음!)", meaning: "사진을 찍다", example: "Im Urlaub habe ich viele alte Häuser fotografiert.", exampleKo: "휴가 때 나는 오래된 집들을 많이 사진 찍었다." },
    { id: "d4-38", cat: "haben 불규칙·특수", type: "verb", article: "", word: "probieren", extra: "probiert / hat probiert (-ieren, +4격)", meaning: "맛보다, 시도해 보다", example: "Hast du schon einmal deutschen Käsekuchen probiert?", exampleKo: "독일 치즈케이크 한 번 먹어본 적 있니?" },

    // 3. haben 규칙 일상 동사 (12)
    { id: "d4-39", cat: "haben 규칙 동사", type: "verb", article: "", word: "kochen", extra: "kocht / hat gekocht (+4격)", meaning: "요리하다, 끓이다", example: "Heute Abend habe ich für meine Familie gekocht.", exampleKo: "오늘 저녁에 나는 가족을 위해 요리했다." },
    { id: "d4-40", cat: "haben 규칙 동사", type: "verb", article: "", word: "putzen", extra: "putzt / hat geputzt (+4격)", meaning: "청소하다, 닦다", example: "Wir haben am Sonntag die ganze Wohnung geputzt.", exampleKo: "우리는 일요일에 집 전체를 청소했다." },
    { id: "d4-41", cat: "haben 규칙 동사", type: "verb", article: "", word: "spielen", extra: "spielt / hat gespielt (+4격)", meaning: "놀다, 연주하다, 경기하다", example: "Früher habe ich oft Klavier gespielt.", exampleKo: "예전에 나는 피아노를 자주 쳤다." },
    { id: "d4-42", cat: "haben 규칙 동사", type: "verb", article: "", word: "feiern", extra: "feiert / hat gefeiert (+4격)", meaning: "축하하다, 파티하다", example: "Wir haben bis Mitternacht seinen Geburtstag gefeiert.", exampleKo: "우리는 자정까지 그의 생일을 축하하며 파티했다." },
    { id: "d4-43", cat: "haben 규칙 동사", type: "verb", article: "", word: "schenken", extra: "schenkt / hat geschenkt (+3격 +4격)", meaning: "선물하다", example: "Was hast du deiner Mutter zum Geburtstag geschenkt?", exampleKo: "어머니 생신에 무엇을 선물해 드렸니?" },
    { id: "d4-44", cat: "haben 규칙 동사", type: "verb", article: "", word: "schicken", extra: "schickt / hat geschickt (+3격 +4격)", meaning: "보내다", example: "Ich habe dir gerade eine wichtige Nachricht geschickt.", exampleKo: "내가 방금 너에게 중요한 메시지를 보냈어." },
    { id: "d4-45", cat: "haben 규칙 동사", type: "verb", article: "", word: "zeigen", extra: "zeigt / hat gezeigt (+3격 +4격)", meaning: "보여주다, 안내하다", example: "Anna hat mir gestern die ganze Stadt gezeigt.", exampleKo: "안나가 어제 나에게 도시 전체를 구경시켜 주었다." },
    { id: "d4-46", cat: "haben 규칙 동사", type: "verb", article: "", word: "holen", extra: "holt / hat geholt (+4격)", meaning: "(가서) 가져오다, 데려오다", example: "Ich habe schnell frische Brötchen aus der Küche geholt.", exampleKo: "나는 부엌에서 빠르게 신선한 롤빵을 가져왔다." },
    { id: "d4-47", cat: "haben 규칙 동사", type: "verb", article: "", word: "lieben", extra: "liebt / hat geliebt (+4격)", meaning: "사랑하다", example: "Die Gäste haben das deutsche Essen wirklich geliebt!", exampleKo: "손님들은 그 독일 음식을 정말 좋아했다!" },
    { id: "d4-48", cat: "haben 규칙 동사", type: "verb", article: "", word: "lachen", extra: "lacht / hat gelacht", meaning: "웃다", example: "Wir haben im Kino zusammen sehr viel gelacht.", exampleKo: "우리는 영화관에서 함께 아주 많이 웃었다." },
    { id: "d4-49", cat: "haben 규칙 동사", type: "verb", article: "", word: "weinen", extra: "weint / hat geweint", meaning: "울다", example: "Am Ende des Films hat fast jeder ein bisschen geweint.", exampleKo: "영화 끝부분에서 거의 모두가 조금씩 울었다." },
    { id: "d4-50", cat: "haben 규칙 동사", type: "verb", article: "", word: "dauern", extra: "dauert / hat gedauert", meaning: "(시간이) 걸리다, 지속되다", example: "Der Flug nach Frankfurt hat elf Stunden gedauert.", exampleKo: "프랑크푸르트행 비행은 11시간이 걸렸다." },

    // 4. 여행 · 경험 명사 & 과거 시간 부사 (25)
    { id: "d4-51", cat: "여행·과거 표현", type: "noun", article: "die", word: "Reise", plural: "die Reisen", meaning: "여행", example: "Unsere Reise durch Deutschland hat viel Spaß gemacht.", exampleKo: "우리의 독일 여행은 정말 즐거웠다." },
    { id: "d4-52", cat: "여행·과거 표현", type: "noun", article: "der", word: "Urlaub", plural: "die Urlaube", meaning: "휴가", example: "Wo hast du deinen letzten Urlaub gemacht?", exampleKo: "지난 휴가를 어디서 보냈니?" },
    { id: "d4-53", cat: "여행·과거 표현", type: "noun", article: "der", word: "Flug", plural: "die Flüge", meaning: "비행, 항공편", example: "Zum Glück ist unser Flug pünktlich angekommen.", exampleKo: "다행히 우리 항공편이 제시간에 도착했다." },
    { id: "d4-54", cat: "여행·과거 표현", type: "noun", article: "das", word: "Flugzeug", plural: "die Flugzeuge", meaning: "비행기", example: "Im Flugzeug habe ich fünf Stunden gut geschlafen.", exampleKo: "비행기 안에서 나는 5시간 동안 푹 잤다." },
    { id: "d4-55", cat: "여행·과거 표현", type: "noun", article: "das", word: "Hotel", plural: "die Hotels", meaning: "호텔", example: "Wir haben in einem kleinen Hotel am Bahnhof übernachtet.", exampleKo: "우리는 기차역 근처 작은 호텔에서 묵었다." },
    { id: "d4-56", cat: "여행·과거 표현", type: "noun", article: "der", word: "Koffer", plural: "die Koffer", meaning: "여행 가방, 캐리어", example: "Hast du deinen Koffer schon gepackt?", exampleKo: "너 캐리어 벌써 다 쌌니?" },
    { id: "d4-57", cat: "여행·과거 표현", type: "noun", article: "das", word: "Foto", plural: "die Fotos", meaning: "사진", example: "Zeig mir bitte deine Fotos aus Berlin!", exampleKo: "베를린에서 찍은 네 사진들 좀 보여줘!" },
    { id: "d4-58", cat: "여행·과거 표현", type: "noun", article: "das", word: "Geschenk", plural: "die Geschenke", meaning: "선물", example: "Sie hat sich riesig über das Geschenk gefreut.", exampleKo: "그녀는 그 선물을 받고 엄청나게 기뻐했다." },
    { id: "d4-59", cat: "여행·과거 표현", type: "noun", article: "der", word: "Geburtstag", plural: "die Geburtstage", meaning: "생일", example: "Herzlichen Glückwunsch zum Geburtstag!", exampleKo: "생일 진심으로 축하해!" },
    { id: "d4-60", cat: "여행·과거 표현", type: "noun", article: "der", word: "Fehler", plural: "die Fehler", meaning: "실수, 오류", example: "Aus Fehlern habe ich immer am meisten gelernt.", exampleKo: "실수로부터 나는 언제나 가장 많이 배웠다." },
    { id: "d4-61", cat: "여행·과거 표현", type: "noun", article: "das", word: "Problem", plural: "die Probleme", meaning: "문제", example: "Wir haben das Problem zum Glück schnell gelöst.", exampleKo: "우리는 다행히 그 문제를 빠르게 해결했다." },
    { id: "d4-62", cat: "여행·과거 표현", type: "noun", article: "die", word: "Lösung", plural: "die Lösungen", meaning: "해결책, 정답", example: "Endlich haben wir eine gute Lösung gefunden!", exampleKo: "드디어 우리가 좋은 해결책을 찾았다!" },
    { id: "d4-63", cat: "여행·과거 표현", type: "noun", article: "der", word: "Erfolg", plural: "die Erfolge", meaning: "성공, 성과 (Viel Erfolg! 건투를 빌어!)", example: "Das Projekt hat großen Erfolg gebracht.", exampleKo: "그 프로젝트는 큰 성공을 가져왔다." },
    { id: "d4-64", cat: "여행·과거 표현", type: "noun", article: "das", word: "Erlebnis", plural: "die Erlebnisse", meaning: "체험, 잊지 못할 경험", example: "Die Reise nach Wien ist ein tolles Erlebnis gewesen.", exampleKo: "빈으로의 여행은 멋진 경험이었다." },
    { id: "d4-65", cat: "여행·과거 표현", type: "noun", article: "der", word: "Moment", plural: "die Momente", meaning: "순간 (Einen Moment bitte! 잠시만요!)", example: "Diesen schönen Moment habe ich nie vergessen.", exampleKo: "이 아름다운 순간을 나는 결코 잊지 않았다." },
    { id: "d4-66", cat: "여행·과거 표현", type: "noun", article: "das", word: "Meer", plural: "die Meere", meaning: "바다 (ans Meer: 바다로 / am Meer: 바닷가에서)", example: "Letzten Sommer sind wir ans Meer gefahren.", exampleKo: "지난여름에 우리는 바다로 여행을 갔다." },
    { id: "d4-67", cat: "여행·과거 표현", type: "noun", article: "der", word: "Berg", plural: "die Berge", meaning: "산 (in die Berge: 산으로)", example: "Vom Berg haben wir die ganze Stadt gesehen.", exampleKo: "산 위에서 우리는 도시 전체를 보았다." },
    { id: "d4-68", cat: "여행·과거 표현", type: "adv", article: "", word: "gestern", extra: "과거 시간 부사", meaning: "어제", example: "Was hast du gestern Abend gemacht?", exampleKo: "어제 저녁에 뭐 했니?" },
    { id: "d4-69", cat: "여행·과거 표현", type: "adv", article: "", word: "vorgestern", extra: "과거 시간 부사", meaning: "그저께", example: "Vorgestern bin ich erst um Mitternacht angekommen.", exampleKo: "그저께 나는 자정이 되어서야 도착했다." },
    { id: "d4-70", cat: "여행·과거 표현", type: "adv", article: "", word: "schon", extra: "완료 강조 부사", meaning: "벌써, 이미", example: "Hast du die Hausaufgaben schon gemacht?", exampleKo: "너 숙제 벌써 다 했니?" },
    { id: "d4-71", cat: "여행·과거 표현", type: "adv", article: "", word: "noch", extra: "noch nicht: 아직 ~않다", meaning: "아직, 여전히, 더", example: "Nein, ich habe leider noch nicht gegessen.", exampleKo: "아니, 유감스럽게도 아직 밥 못 먹었어." },
    { id: "d4-72", cat: "여행·과거 표현", type: "adv", article: "", word: "gerade", extra: "방금 / 지금 막", meaning: "방금, 지금 막", example: "Der Zug ist gerade abgefahren!", exampleKo: "기차가 방금 막 출발해 버렸어!" },
    { id: "d4-73", cat: "여행·과거 표현", type: "adv", article: "", word: "endlich", extra: "감정 강조 부사", meaning: "드디어, 마침내", example: "Endlich haben wir alle Regeln verstanden!", exampleKo: "드디어 우리가 모든 규칙을 이해했다!" },
    { id: "d4-74", cat: "여행·과거 표현", type: "adv", article: "", word: "früher", extra: "과거 습관 부사", meaning: "예전에, 과거에", example: "Früher habe ich in Busan gewohnt.", exampleKo: "예전에 나는 부산에 살았다." },
    { id: "d4-75", cat: "여행·과거 표현", type: "adv", article: "", word: "einmal", extra: "noch einmal: 한 번 더", meaning: "한 번, 언젠가", example: "Ich bin schon einmal in Berlin gewesen.", exampleKo: "나는 이미 베를린에 한 번 가본 적이 있다." },

    // 5. A1 자연·동물·여가·여행 확장 (25)
    { id: "d4-76", cat: "자연·동물·여행", type: "noun", article: "der", word: "Wald", plural: "die Wälder", meaning: "숲", example: "Am Sonntag sind wir lange im Wald gewandert.", exampleKo: "일요일에 우리는 숲에서 오랫동안 하이킹했다." },
    { id: "d4-77", cat: "자연·동물·여행", type: "noun", article: "der", word: "Fluss", plural: "die Flüsse", meaning: "강", example: "Der Rhein ist ein sehr bekannter Fluss in Deutschland.", exampleKo: "라인강은 독일에서 매우 유명한 강이다." },
    { id: "d4-78", cat: "자연·동물·여행", type: "noun", article: "der", word: "See", plural: "die Seen (호수) / die See (바다)", meaning: "호수 (der) / 바다 (die)", example: "Im Sommer sind wir oft am See geschwommen.", exampleKo: "여름에 우리는 호수에서 자주 수영했다." },
    { id: "d4-79", cat: "자연·동물·여행", type: "noun", article: "der", word: "Strand", plural: "die Strände", meaning: "해변, 백사장", example: "Die Kinder haben den ganzen Tag am Strand gespielt.", exampleKo: "아이들은 하루 종일 해변에서 놀았다." },
    { id: "d4-80", cat: "자연·동물·여행", type: "noun", article: "die", word: "Insel", plural: "die Inseln", meaning: "섬", example: "Letztes Jahr sind wir auf eine kleine Insel geflogen.", exampleKo: "작년에 우리는 작은 섬으로 비행기를 타고 갔다." },
    { id: "d4-81", cat: "자연·동물·여행", type: "noun", article: "die", word: "Blume", plural: "die Blumen", meaning: "꽃", example: "Ich habe meiner Mutter frische Blumen geschenkt.", exampleKo: "나는 어머니께 싱싱한 꽃을 선물했다." },
    { id: "d4-82", cat: "자연·동물·여행", type: "noun", article: "der", word: "Baum", plural: "die Bäume", meaning: "나무", example: "Im Herbst werden die Blätter am Baum gelb und rot.", exampleKo: "가을에는 나무의 잎들이 노랗고 빨갛게 변한다." },
    { id: "d4-83", cat: "자연·동물·여행", type: "noun", article: "das", word: "Tier", plural: "die Tiere", meaning: "동물", example: "Magst du Tiere? Hast du ein Haustier?", exampleKo: "동물 좋아해? 반려동물 키우니?" },
    { id: "d4-84", cat: "자연·동물·여행", type: "noun", article: "der", word: "Hund", plural: "die Hunde", meaning: "개, 강아지", example: "Unser Nachbar geht jeden Morgen mit seinem Hund spazieren.", exampleKo: "우리 이웃은 매일 아침 강아지와 산책한다." },
    { id: "d4-85", cat: "자연·동물·여행", type: "noun", article: "die", word: "Katze", plural: "die Katzen", meaning: "고양이", example: "Unsere Katze schläft am liebsten in der Sonne.", exampleKo: "우리 고양이는 햇볕 아래에서 자는 걸 제일 좋아한다." },
    { id: "d4-86", cat: "자연·동물·여행", type: "noun", article: "der", word: "Vogel", plural: "die Vögel", meaning: "새", example: "Morgens höre ich die Vögel vor dem Fenster singen.", exampleKo: "아침에 나는 창밖에서 새들이 노래하는 소리를 듣는다." },
    { id: "d4-87", cat: "자연·동물·여행", type: "noun", article: "der", word: "Wind", plural: "die Winde", meaning: "바람", example: "Heute weht ein starker Wind am Meer.", exampleKo: "오늘 바닷가에는 강한 바람이 분다." },
    { id: "d4-88", cat: "자연·동물·여행", type: "noun", article: "der", word: "Schnee", plural: "-", meaning: "눈(강설)", example: "Im Winter liegt in den Bergen viel Schnee.", exampleKo: "겨울에는 산에 눈이 많이 쌓인다." },
    { id: "d4-89", cat: "자연·동물·여행", type: "noun", article: "die", word: "Wolke", plural: "die Wolken", meaning: "구름", example: "Heute ist keine einzige Wolke am Himmel.", exampleKo: "오늘 하늘에는 구름 한 점 없다." },
    { id: "d4-90", cat: "자연·동물·여행", type: "noun", article: "der", word: "Himmel", plural: "-", meaning: "하늘", example: "Der Himmel ist heute wunderschön blau.", exampleKo: "오늘 하늘이 정말 아름답게 파랗다." },
    { id: "d4-91", cat: "haben 규칙 동사", type: "verb", article: "", word: "tanzen", extra: "du/er tanzt / hat getanzt", meaning: "춤추다", example: "Auf der Party haben wir die ganze Nacht getanzt.", exampleKo: "파티에서 우리는 밤새도록 춤을 췄다." },
    { id: "d4-92", cat: "haben 불규칙·특수", type: "verb", article: "", word: "singen", extra: "불규칙(과거) · singt / sang / hat gesungen", meaning: "노래하다", example: "Alle Gäste haben zusammen ein Geburtstagslied gesungen.", exampleKo: "모든 손님이 함께 생일 축하 노래를 불렀다." },
    { id: "d4-93", cat: "haben 규칙 동사", type: "verb", article: "", word: "malen", extra: "malt / hat gemalt (+4격)", meaning: "그림을 그리다", example: "Als Kind habe ich sehr gern Tiere gemalt.", exampleKo: "어렸을 때 나는 동물 그리는 것을 아주 좋아했다." },
    { id: "d4-94", cat: "haben 규칙 동사", type: "verb", article: "", word: "rauchen", extra: "raucht / hat geraucht", meaning: "담배를 피우다", example: "Hier im Restaurant darf man nicht rauchen.", exampleKo: "여기 식당 안에서는 흡연하면 안 된다." },
    { id: "d4-95", cat: "haben 규칙 동사", type: "verb", article: "", word: "heiraten", extra: "heiratet / hat geheiratet (+4격)", meaning: "결혼하다", example: "Mein Bruder hat letzten Sommer geheiratet.", exampleKo: "내 형은 지난여름에 결혼했다." },
    { id: "d4-96", cat: "haben 불규칙·특수", type: "verb", article: "", word: "gratulieren", extra: "gratuliert / hat gratuliert (-ieren, +3격)", meaning: "축하하다", example: "Ich gratuliere dir herzlich zur Prüfung!", exampleKo: "시험 합격을 진심으로 축하해!" },
    { id: "d4-97", cat: "haben 규칙 동사", type: "verb", article: "", word: "packen", extra: "packt / hat gepackt (+4격)", meaning: "(짐을) 싸다, 포장하다", example: "Ich habe gestern Abend meinen Koffer gepackt.", exampleKo: "어제 저녁에 나는 캐리어를 쌌다." },
    { id: "d4-98", cat: "haben 규칙 동사", type: "verb", article: "", word: "verpassen", extra: "verpasst / hat verpasst (비분리, +4격)", meaning: "(기차·기회를) 놓치다", example: "Oh nein, wir haben den Bus knapp verpasst!", exampleKo: "아 안 돼, 우리 버스를 간발의 차로 놓쳤어!" },
    { id: "d4-99", cat: "자연·동물·여행", type: "noun", article: "das", word: "Ticket", plural: "die Tickets", meaning: "티켓, 표 (= die Fahrkarte)", example: "Hast du dein Ticket schon online gekauft?", exampleKo: "너 티켓 벌써 온라인으로 샀니?" },
    { id: "d4-100", cat: "자연·동물·여행", type: "noun", article: "das", word: "Gepäck", plural: "-", meaning: "짐, 수하물 (단수 취급)", example: "Ich reise am liebsten mit wenig Gepäck.", exampleKo: "나는 짐을 적게 챙겨서 여행하는 걸 제일 좋아한다." }
  ],

  grammar: {
    notes: [
      {
        title: "1. 현재완료 Perfekt의 문장 괄호 (Satzklammer)",
        bullets: [
          "독일어 일상 대화·메시지·이메일에서 과거의 일을 말할 때는 90% 이상 <b>현재완료(Perfekt)</b>를 씁니다!",
          "<b>공식</b>: 2번 자리에 현재시제로 변화한 조동사(<b><code>haben</code></b> 또는 <b><code>sein</code></b>) + 문장 맨 끝에 과거분사(<b><code>Partizip II</code></b>)!",
          "예: <code>Ich <b>habe</b> gestern Abend Deutsch <b>gelernt</b>.</code> / <code>Gestern <b>bin</b> ich nach Berlin <b>gefahren</b>.</code>"
        ],
        tip: "과거분사(Partizip II)는 주어가 <code>ich, du, wir, sie</code> 누구든 <b>절대 어미가 변하지 않고</b> 문장 맨 끝을 지킵니다!"
      },
      {
        title: "2. 조동사 haben vs sein 완벽 구분 공식",
        table: {
          headers: ["조동사", "적용 조건", "대표 동사 & 예문"],
          rows: [
            ["<b>sein</b> 사용<br>(소수 핵심!)", "① <b>장소 이동</b> (A→B 위치 변화)<br>② <b>상태 변화</b> (잠듦·깸·성장·사망)<br>③ <b>필수 예외 3총사!</b>", "① <code>gehen, kommen, fahren, fliegen, laufen, reisen, umziehen, abfahren, ankommen, ein-/aussteigen</code><br>② <code>aufstehen, aufwachen, einschlafen, werden, wachsen, sterben</code><br>③ <b><code>sein(ist gewesen), bleiben(ist geblieben), passieren(ist passiert)</code></b>"],
            ["<b>haben</b> 사용<br>(나머지 전부!)", "• <b>4격 목적어를 가지는 모든 타동사</b><br>• 모든 화법조동사·재귀동사<br>• 이동 없는 상태·일상 행동", "<code>machen, lernen, essen, trinken, lesen, schreiben, schlafen, arbeiten, wohnen, sitzen, liegen, stehen, helfen, gefallen</code><br>예: <code>Ich <b>habe</b> gut <b>geschlafen</b>.</code> (잠들다 einschlafen만 sein!)"]
          ]
        },
        tip: "함정 주의: <code>bleiben</code>(머무르다)은 움직이지 않아도 <b>무조건 <code>ist geblieben</code></b>! 반대로 <code>sitzen / liegen / stehen</code>(앉아/누워/서 있다)은 표준 독일어에서 <code>hat gesessen / hat gelegen / hat gestanden</code>을 씁니다."
      },
      {
        title: "3. 과거분사 (Partizip II) 만드는 5대 패턴",
        table: {
          headers: ["패턴", "공식", "핵심 예시 (소리 내어 통째로 암기!)"],
          rows: [
            ["① 규칙동사", "<b>ge + 어간 + (e)t</b>", "<code>machen → <b>gemacht</b></code>, <code>lernen → <b>gelernt</b></code>, <code>kaufen → <b>gekauft</b></code>, <code>arbeiten → <b>gearbeitet</b></code>, <code>antworten → <b>geantwortet</b></code>"],
            ["② 불규칙·혼합동사", "<b>ge + (변화어간) + en / t</b>", "<code>essen → <b>gegessen</b></code>, <code>trinken → <b>getrunken</b></code>, <code>lesen → <b>gelesen</b></code>, <code>schreiben → <b>geschrieben</b></code>, <code>sprechen → <b>gesprochen</b></code>, <code>nehmen → <b>genommen</b></code>, <code>gehen → <b>gegangen</b></code>, <code>bringen → <b>gebracht</b></code>, <code>denken → <b>gedacht</b></code>, <code>wissen → <b>gewusst</b></code>"],
            ["③ 분리동사", "<b>분리전철 + ge + ...</b><br>(ge가 전철과 어간 사이에!)", "<code>einkaufen → <b>eingekauft</b></code>, <code>aufmachen → <b>aufgemacht</b></code>, <code>anrufen → <b>angerufen</b></code>, <code>aufstehen → <b>aufgestanden</b></code>, <code>ankommen → <b>angekommen</b></code>, <code>mitbringen → <b>mitgebracht</b></code>"],
            ["④ 비분리동사", "<b>ge 절대 안 붙음!</b><br>(be-, ge-, er-, ver-...)", "<code>besuchen → <b>besucht</b></code>, <code>bezahlen → <b>bezahlt</b></code>, <code>erklären → <b>erklärt</b></code>, <code>verstehen → <b>verstanden</b></code>, <code>vergessen → <b>vergessen</b></code>, <code>bekommen → <b>bekommen</b></code>, <code>verlieren → <b>verloren</b></code>"],
            ["⑤ -ieren 동사", "<b>ge 없이 어간 + t!</b>", "<code>studieren → <b>studiert</b></code>, <code>fotografieren → <b>fotografiert</b></code>, <code>probieren → <b>probiert</b></code>, <code>passieren → <b>passiert</b></code>"]
          ]
        }
      }
    ],
    drills: [
      { id: "g4-01", type: "choice", prompt: "Gestern ______ ich mit dem Zug nach München gefahren.", options: ["habe", "bin", "hat", "ist"], answer: "bin", explain: "fahren은 장소 이동 동사이므로 조동사 sein(ich bin ... gefahren)을 씁니다!" },
      { id: "g4-02", type: "choice", prompt: "Am Sonntag ______ wir den ganzen Tag zu Hause geblieben.", options: ["haben", "sind", "seid", "habt"], answer: "sind", explain: "bleiben(머무르다)은 예외적으로 반드시 sein과 결합하는 대표 동사입니다 (wir sind geblieben)!" },
      { id: "g4-03", type: "choice", prompt: "Was ______ denn hier passiert?", options: ["hat", "ist", "sind", "hast"], answer: "ist", explain: "passieren(발생하다)은 sein 완료이며, -ieren 동사이므로 ge 없이 ist passiert가 됩니다." },
      { id: "g4-04", type: "choice", prompt: "Ich habe gestern Abend eine Pizza ______ und einen Tee ______. (essen, trinken)", options: ["geessen / getrinkt", "gegessen / getrunken", "gegessen / getrinken", "gegesst / getrunkt"], answer: "gegessen / getrunken", explain: "essen의 과거분사는 g가 하나 더 들어간 gegessen, trinken은 불규칙 getrunken입니다!" },
      { id: "g4-05", type: "choice", prompt: "분리동사 einkaufen의 올바른 현재완료 문장은?", options: ["Ich habe gestern geeinkauft.", "Ich bin gestern eingekauft.", "Ich habe gestern eingekauft.", "Ich habe ein gestern gekauft."], answer: "Ich habe gestern eingekauft.", explain: "분리동사는 전철과 어간 사이에 ge가 들어가며(eingekauft), 장보기는 haben과 결합합니다." },
      { id: "g4-06", type: "choice", prompt: "비분리동사 besuchen의 올바른 과거분사는?", options: ["gebesucht", "besucht", "besuchen", "begesucht"], answer: "besucht", explain: "be-로 시작하는 비분리동사는 과거분사에 절대 ge-를 붙이지 않습니다! (hat besucht)" },
      { id: "g4-07", type: "choice", prompt: "Mein Bruder hat drei Jahre in Berlin ______. (studieren)", options: ["gestudiert", "studieren", "studiert", "gestudieren"], answer: "studiert", explain: "-ieren으로 끝나는 모든 동사는 ge- 없이 -t만 붙입니다 → hat studiert." },
      { id: "g4-08", type: "choice", prompt: "Wann ______ du heute Morgen aufgestanden?", options: ["hast", "bist", "hat", "ist"], answer: "bist", explain: "aufstehen(일어나다)은 상태·위치 변화이므로 sein을 씁니다 → Wann bist du aufgestanden?" },
      { id: "g4-09", type: "choice", prompt: "Hast du meinen Satz gut ______? (verstehen)", options: ["geverstanden", "versteht", "verstanden", "verstandet"], answer: "verstanden", explain: "ver- 비분리 불규칙 동사: verstehen → hat verstanden (ge- 없음!)." },
      { id: "g4-10", type: "choice", prompt: "Ich habe in der Nacht acht Stunden super ______. (schlafen)", options: ["geschlafen", "geschlafet", "schlafen", "eingeschlafen"], answer: "geschlafen", explain: "schlafen(자다)은 이동·상태변화가 아니므로 haben + geschlafen을 씁니다. (잠들다 einschlafen만 ist eingeschlafen)" },
      { id: "g4-11", type: "input", prompt: "과거분사(Partizip II)를 쓰세요(lesen): Ich habe gestern ein deutsches Buch ______.", answer: "gelesen", explain: "lesen은 불규칙 동사지만 어간 모음이 유지되어 gelesen이 됩니다." },
      { id: "g4-12", type: "input", prompt: "과거분사를 쓰세요(schreiben): Sie hat mir eine lange Nachricht ______.", answer: "geschrieben", explain: "ei → ie 모음교체 불규칙: schreiben → geschrieben." },
      { id: "g4-13", type: "input", prompt: "과거분사를 쓰세요(sprechen): Wir haben nur auf Deutsch ______.", answer: "gesprochen", explain: "e → o 모음교체 불규칙: sprechen → gesprochen." },
      { id: "g4-14", type: "input", prompt: "과거분사를 쓰세요(nehmen): Er hat die U-Bahn zum Bahnhof ______.", answer: "genommen", explain: "nehmen의 과거분사는 불규칙 genommen입니다!" },
      { id: "g4-15", type: "input", prompt: "과거분사를 쓰세요(anrufen — 분리동사): Ich habe meine Mutter gestern Abend ______.", answer: "angerufen", explain: "분리전철 an + ge + rufen = angerufen!" },
      { id: "g4-16", type: "input", prompt: "과거분사를 쓰세요(mitbringen — 분리·혼합동사): Jonas hat frische Brötchen ______.", answer: "mitgebracht", explain: "bringen → gebracht에 분리전철 mit-가 붙어 mitgebracht가 됩니다." },
      { id: "g4-17", type: "input", prompt: "과거분사를 쓰세요(verlieren — 비분리 불규칙): Ich habe leider meinen Schlüssel ______.", answer: "verloren", explain: "ver- 비분리동사이므로 ge 없이 verloren!" },
      { id: "g4-18", type: "input", prompt: "빈칸 두 곳을 채우세요(gehen, wir): Am Abend ______ wir ins Kino ______. (공백으로 두 단어)", answer: "sind gegangen", explain: "gehen은 이동 동사이므로 wir sind ... gegangen!" },
      { id: "g4-19", type: "input", prompt: "빈칸 두 곳을 채우세요(denken, ich): Gestern ______ ich oft an dich ______. (공백으로 두 단어)", answer: "habe gedacht", explain: "혼합동사 denken → ich habe ... gedacht!" },
      { id: "g4-20", type: "input", prompt: "한→독 작문(Perfekt): 그 영화는 내 마음에 들었다. (Der Film, mir, gefallen 사용)", answer: "Der Film hat mir gefallen.", accept: ["Der Film hat mir gefallen", "Der Film hat mir gefallen."], explain: "gefallen은 ge- 비분리동사이므로 과거분사도 그대로 gefallen이며 haben과 결합합니다!" }
    ]
  },

  readings: [
    {
      id: "r4-1",
      title: "Text 1 · Mein erstes Wochenende in Berlin",
      level: "A1+",
      sentences: [
        { de: "Letztes Wochenende bin ich endlich zum ersten Mal nach Berlin gereist!", ko: "지난 주말에 나는 드디어 처음으로 베를린으로 여행을 다녀왔다!" },
        { de: "Am Freitagmorgen bin ich schon um sechs Uhr aufgestanden und mit dem Zug abgefahren.", ko: "금요일 아침에 나는 벌써 6시에 일어나 기차를 타고 출발했다." },
        { de: "Die Fahrt hat vier Stunden gedauert, aber im Zug habe ich ein spannendes Buch gelesen.", ko: "이동은 4시간이 걸렸지만, 기차 안에서 나는 흥미진진한 책을 한 권 읽었다." },
        { de: "Um elf Uhr bin ich pünktlich am Hauptbahnhof angekommen und meine Freundin Clara hat mich dort abgeholt.", ko: "11시에 나는 정각에 중앙역에 도착했고, 내 친구 클라라가 거기서 나를 마중 나왔다." },
        { de: "Zuerst haben wir meinen schweren Koffer in ihre Wohnung gebracht und zusammen Kaffee getrunken.", ko: "먼저 우리는 내 무거운 캐리어를 그녀의 집에 가져다 놓고 함께 커피를 마셨다." },
        { de: "Am Nachmittag hat Clara mir die ganze Stadt gezeigt und ich habe über hundert Fotos fotografiert!", ko: "오후에 클라라는 나에게 도시 전체를 구경시켜 주었고 나는 사진을 백 장 넘게 찍었다!" },
        { de: "Abends haben wir in einem kleinen Restaurant typisch deutsches Essen probiert. Es hat fantastisch geschmeckt!", ko: "저녁에 우리는 작은 식당에서 전형적인 독일 음식을 맛보았다. 환상적으로 맛있었다!" },
        { de: "Am Sonntagabend bin ich müde, aber glücklich nach Hause zurückgekommen. Dieses Erlebnis habe ich nie vergessen!", ko: "일요일 저녁에 나는 피곤하지만 행복하게 집으로 돌아왔다. 이 경험을 나는 결코 잊지 못했다!" }
      ],
      glossary: {
        "zum ersten Mal": { base: "zum ersten Mal", meaning: "처음으로" },
        "bin ... gereist": { base: "reisen (sein 완료)", meaning: "여행했다" },
        "Fahrt": { base: "die Fahrt, -en", meaning: "(차·기차로의) 이동, 주행" },
        "spannendes": { base: "spannend", meaning: "흥미진진한, 긴장감 있는" },
        "abgeholt": { base: "abholen (분리: hat abgeholt)", meaning: "마중 나가 데려오다, 픽업하다" },
        "gebracht": { base: "bringen (hat gebracht)", meaning: "가져다 두었다" },
        "über hundert": { base: "über + 숫자", meaning: "100개가 넘는" },
        "typisch": { base: "typisch", meaning: "전형적인, 대표적인" },
        "geschmeckt": { base: "schmecken (hat geschmeckt)", meaning: "맛이 났다, 맛있었다" },
        "zurückgekommen": { base: "zurückkommen (ist zurückgekommen)", meaning: "돌아왔다" }
      },
      questions: [
        { q: "Wie ist der Erzähler nach Berlin gereist?", options: ["Mit dem Flugzeug", "Mit dem Zug", "Mit dem Auto"], answer: 1 },
        { q: "Wer hat ihn am Hauptbahnhof abgeholt?", options: ["Seine Schwester", "Sein Bruder", "Seine Freundin Clara"], answer: 2 },
        { q: "Was haben sie am Abend im Restaurant gemacht?", options: ["Sie haben typisch deutsches Essen probiert.", "Sie haben Kuchen gebacken.", "Sie haben einen Film gesehen."], answer: 0 }
      ]
    },
    {
      id: "r4-2",
      title: "Text 2 · Montagmorgen im Büro: Was ist passiert? (실전 대화)",
      level: "A1+",
      sentences: [
        { de: "Lena: Guten Morgen, Felix! Du siehst heute aber müde aus. Hast du schlecht geschlafen?", ko: "레나: 좋은 아침이야, 펠릭스! 너 오늘 정말 피곤해 보인다. 잠을 설쳤어?" },
        { de: "Felix: Ach Lena, frag lieber nicht! Mein Sonntag ist total chaotisch gewesen!", ko: "펠릭스: 아 레나, 차라리 묻지 마! 내 일요일은 완전히 대혼란이었어!" },
        { de: "Lena: Oh je, was ist denn passiert?", ko: "레나: 어머나, 대체 무슨 일이 있었는데?" },
        { de: "Felix: Am Nachmittag bin ich im Park gelaufen. Danach wollte ich meine Wohnungstür aufmachen, aber mein Schlüssel ist verschwunden!", ko: "펠릭스: 오후에 공원에서 달리기를 했거든. 그 후에 현관문을 열려고 했는데 열쇠가 사라진 거야!" },
        { de: "Lena: Nicht dein Ernst! Hast du den Schlüssel im Park verloren?", ko: "레나: 설마 진심이야?! 공원에서 열쇠를 잃어버린 거야?" },
        { de: "Felix: Zuerst habe ich das auch gedacht! Ich bin sofort zurück in den Park gerannt und habe zwei Stunden überall gesucht.", ko: "펠릭스: 처음엔 나도 그런 줄 알았어! 즉시 공원으로 다시 뛰어 돌아가서 두 시간 동안 사방을 뒤졌지." },
        { de: "Lena: Und? Hast du ihn endlich gefunden?", ko: "레나: 그래서? 드디어 찾았어?" },
        { de: "Felix: Nein, im Park nicht! Am Abend habe ich meinen Bruder angerufen, denn er hat meinen Zweitschlüssel.", ko: "펠릭스: 아니, 공원에선 못 찾았어! 저녁에 내 남동생한테 전화했지, 걔가 내 보조 열쇠를 갖고 있거든." },
        { de: "Felix: Wir haben die Tür geöffnet — und rate mal: Mein Schlüssel hat die ganze Zeit auf dem Küchentisch gelegen!", ko: "펠릭스: 우리가 문을 열었는데 — 맞춰 봐: 내 열쇠가 내내 부엌 식탁 위에 놓여 있었던 거야!" }
      ],
      glossary: {
        "siehst ... aus": { base: "aussehen (분리: sieht aus)", meaning: "~처럼 보이다" },
        "frag lieber nicht": { base: "lieber nicht", meaning: "차라리 묻지 마!" },
        "chaotisch": { base: "chaotisch", meaning: "혼란스러운, 엉망진창인" },
        "Nicht dein Ernst!": { base: "회화 감탄 표현", meaning: "설마! 농담이지?!" },
        "gerannt": { base: "rennen (ist gerannt)", meaning: "전력으로 뛰어가다" },
        "überall": { base: "überall", meaning: "어디에나, 사방팔방" },
        "Zweitschlüssel": { base: "der Zweitschlüssel, -", meaning: "보조 열쇠, 여분 열쇠" },
        "rate mal": { base: "raten (맞추다)", meaning: "한번 맞춰 봐!" },
        "die ganze Zeit": { base: "die ganze Zeit", meaning: "줄곧, 내내" }
      },
      questions: [
        { q: "Warum hat Felix zwei Stunden im Park gesucht?", options: ["Er hat dort sein Handy fotografiert.", "Er hat gedacht, er hat seinen Schlüssel verloren.", "Er ist mit seinem Bruder spazieren gegangen."], answer: 1 },
        { q: "Wen hat Felix am Abend angerufen?", options: ["Seine Kollegin Lena", "Die Polizei", "Seinen Bruder"], answer: 2 },
        { q: "Wo hat der Schlüssel wirklich gelegen?", options: ["Im Park unter einem Baum", "Auf dem Küchentisch in seiner Wohnung", "Im Büro auf dem Stuhl"], answer: 1 }
      ]
    }
  ],

  output: {
    writingPrompt: {
      title: "Day 4 작문 과제: Was ich gestern und letztes Wochenende gemacht habe",
      instructions: "7~9문장으로 어제 또는 지난 주말에 실제로 한 일을 모두 현재완료(Perfekt)로 써보세요! sein 완료 동사 3개 이상(aufgestanden, gefahren, gegangen, geblieben 등)과 haben 완료 동사 4개 이상(불규칙·분리·비분리 골고루!)을 조합해 보세요.",
      starters: [
        "Gestern bin ich um ... Uhr aufgestanden und habe zuerst ...",
        "Am Vormittag habe ich intensiv Deutsch gelernt und siebzig Wörter ...",
        "Am Nachmittag bin ich mit ... nach / in ... gefahren / gegangen.",
        "Dort haben wir ... gegessen / getrunken / gesehen.",
        "Am Abend bin ich zu Hause geblieben und habe ...",
        "Der Tag hat mir sehr gut gefallen, denn ..."
      ]
    },
    speakingRoleplay: {
      title: "Day 4 회화 롤플레이 & 2분 독백",
      scenarios: [
        { name: "시나리오 1: 월요일 아침 독일인 동료와 주말 수다 떨기", desc: "서로 주말에 어디에 갔는지(sein 완료), 무엇을 먹었는지·누구를 만났는지·무슨 해프닝이 있었는지(passiert) Perfekt로 대화하기", promptToCopy: "Day 4 회화 롤플레이 시나리오 1 (월요일 아침 주말 안부 Perfekt 대화) 시작하자! 네가 독일인 동료 역할로 'Guten Morgen! Wie war dein Wochenende? Was hast du gemacht?'라고 먼저 물어봐 줘." },
        { name: "시나리오 2: 내 인생 최고의 여행 경험 2분 독백 (Perfekt)", desc: "타이머를 켜고 가장 기억에 남는 여행(어디로 갔고, 얼마나 걸렸고, 무엇을 보고 먹었는지)을 처음부터 끝까지 Perfekt로 2분간 말하기", promptToCopy: "Day 4 '기억에 남는 여행 경험' 2분 Perfekt 독백을 연습했어. 내 문장들을 보낼 테니 haben/sein 선택과 Partizip II 형태를 정밀 첨삭해 줘!" }
      ]
    }
  }
};
