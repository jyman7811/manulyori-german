window.DEUTSCH_DAYS = window.DEUTSCH_DAYS || {};

window.DEUTSCH_DAYS[3] = {
  day: 3,
  phase: "A1",
  title: "Day 3 · 분리·비분리동사, 부정(nicht/kein), 시간·장소 전치사",
  summary: "독일어 동사 구조의 핵심인 분리·비분리동사, 한국인이 가장 많이 헷갈리는 nicht vs kein 부정 위치, 그리고 필수 3격·4격 전치사와 시간 표현(am/im/um)을 정복합니다.",
  checklist: [
    "Block 1: Day 1~2 어휘 SRS 복습(40분) + Day 3 신규 70단어 암기(80분)",
    "Block 2: 분리·비분리동사 · nicht/kein · 필수 전치사 정리 + 드릴 20문제 풀기",
    "Block 3: 독해 2편 정독 + ElevenLabs V4 쉐도잉 + DW Nicos Weg A1 11~14화",
    "Block 4: Day 3 주간 계획 작문(채팅 첨삭) + 전화 파티 초대 롤플레이 + 2분 독백"
  ],

  vocab: [
    // 1. 필수 분리동사 & 비분리동사 (22)
    { id: "d3-01", cat: "분리·비분리동사", type: "verb", article: "", word: "einkaufen", extra: "kauft ein / hat eingekauft (분리)", meaning: "장보다, 쇼핑하다", example: "Am Samstag kaufe ich früh im Supermarkt ein.", exampleKo: "토요일에 나는 일찍 슈퍼마켓에서 장을 본다." },
    { id: "d3-02", cat: "분리·비분리동사", type: "verb", article: "", word: "anrufen", extra: "ruft an / hat angerufen (분리, +4격)", meaning: "전화하다", example: "Ich rufe dich heute Abend um acht Uhr an!", exampleKo: "오늘 저녁 8시에 너한테 전화할게!" },
    { id: "d3-03", cat: "분리·비분리동사", type: "verb", article: "", word: "mitkommen", extra: "kommt mit / ist mitgekommen (분리)", meaning: "함께 가다, 따라오다", example: "Wir gehen ins Kino — kommst du mit?", exampleKo: "우리 영화관 가는데 — 너도 같이 갈래?" },
    { id: "d3-04", cat: "분리·비분리동사", type: "verb", article: "", word: "mitbringen", extra: "bringt mit / hat mitgebracht (분리, +4격)", meaning: "가져오다, 챙겨 오다", example: "Soll ich etwas zu trinken mitbringen?", exampleKo: "마실 것 좀 챙겨 갈까?" },
    { id: "d3-05", cat: "분리·비분리동사", type: "verb", article: "", word: "abfahren", extra: "불규칙(a→ä, 분리) · du fährst ab, er fährt ab / ist abgefahren", meaning: "(기차·버스가) 출발하다", example: "Der Zug nach Hamburg fährt pünktlich um neun Uhr ab.", exampleKo: "함부르크행 기차는 9시 정각에 출발한다." },
    { id: "d3-06", cat: "분리·비분리동사", type: "verb", article: "", word: "ankommen", extra: "kommt an / ist angekommen (분리)", meaning: "도착하다", example: "Wann kommst du am Bahnhof an?", exampleKo: "너 기차역에 몇 시에 도착해?" },
    { id: "d3-07", cat: "분리·비분리동사", type: "verb", article: "", word: "einsteigen", extra: "steigt ein / ist eingestiegen (분리)", meaning: "(탈것에) 타다, 승차하다", example: "Schnell, steig jetzt in den Bus ein!", exampleKo: "빨리, 지금 버스에 타!" },
    { id: "d3-08", cat: "분리·비분리동사", type: "verb", article: "", word: "aussteigen", extra: "steigt aus / ist ausgestiegen (분리)", meaning: "(탈것에서) 내리다, 하차하다", example: "An der nächsten Station musst du aussteigen.", exampleKo: "다음 역에서 내려야 해." },
    { id: "d3-09", cat: "분리·비분리동사", type: "verb", article: "", word: "umsteigen", extra: "steigt um / ist umgestiegen (분리)", meaning: "갈아타다, 환승하다", example: "Am Hauptbahnhof steige ich in die U-Bahn um.", exampleKo: "중앙역에서 나는 지하철로 갈아탄다." },
    { id: "d3-10", cat: "분리·비분리동사", type: "verb", article: "", word: "aufmachen", extra: "macht auf / hat aufgemacht (분리, +4격)", meaning: "열다 (= öffnen)", example: "Mach bitte kurz das Fenster auf, es ist warm hier!", exampleKo: "여기 더우니까 창문 좀 잠깐 열어 줘!" },
    { id: "d3-11", cat: "분리·비분리동사", type: "verb", article: "", word: "zumachen", extra: "macht zu / hat zugemacht (분리, +4격)", meaning: "닫다 (= schließen)", example: "Es regnet! Mach bitte die Tür zu.", exampleKo: "비 와! 문 좀 닫아 줘." },
    { id: "d3-12", cat: "분리·비분리동사", type: "verb", article: "", word: "fernsehen", extra: "불규칙(e→ie, 분리) · du siehst fern, er sieht fern / hat ferngesehen", meaning: "TV를 보다", example: "Abends sehe ich nicht oft fern.", exampleKo: "저녁에 나는 TV를 자주 보지 않는다." },
    { id: "d3-13", cat: "분리·비분리동사", type: "verb", article: "", word: "zurückkommen", extra: "kommt zurück / ist zurückgekommen (분리)", meaning: "돌아오다", example: "Am Sonntag komme ich aus Berlin zurück.", exampleKo: "일요일에 나는 베를린에서 돌아온다." },
    { id: "d3-14", cat: "분리·비분리동사", type: "verb", article: "", word: "vorstellen", extra: "stellt vor / hat vorgestellt (분리)", meaning: "소개하다 (sich vorstellen: 자기소개하다)", example: "Darf ich dir meine Freundin vorstellen?", exampleKo: "네게 내 여자친구를 소개해도 될까?" },
    { id: "d3-15", cat: "분리·비분리동사", type: "verb", article: "", word: "einladen", extra: "불규칙(a→ä, 분리) · du lädst ein, er lädt ein / hat eingeladen (+4격)", meaning: "초대하다", example: "Ich lade dich herzlich zu meiner Party ein!", exampleKo: "내 파티에 너를 진심으로 초대해!" },
    { id: "d3-16", cat: "분리·비분리동사", type: "verb", article: "", word: "besuchen", extra: "besucht / hat besucht (비분리, +4격)", meaning: "방문하다, 찾아가다", example: "Im Sommer besuchen wir unsere Großeltern.", exampleKo: "여름에 우리는 조부모님을 찾아뵌다." },
    { id: "d3-17", cat: "분리·비분리동사", type: "verb", article: "", word: "bekommen", extra: "bekommt / hat bekommen (비분리, +4격)", meaning: "받다 (⚠️ 영어 become 아님!)", example: "Zum Geburtstag bekomme ich viele Nachrichten.", exampleKo: "생일에 나는 많은 메시지를 받는다." },
    { id: "d3-18", cat: "분리·비분리동사", type: "verb", article: "", word: "beginnen", extra: "beginnt / hat begonnen (비분리)", meaning: "시작하다 (= anfangen)", example: "Der Film beginnt genau um zwanzig Uhr.", exampleKo: "영화는 정확히 20시에 시작한다." },
    { id: "d3-19", cat: "분리·비분리동사", type: "verb", article: "", word: "vergessen", extra: "불규칙(e→i, 비분리) · du/er vergisst / hat vergessen (+4격)", meaning: "잊어버리다, 깜빡하다", example: "Er vergisst leider nie sein Handy, aber oft den Schlüssel.", exampleKo: "그는 휴대폰은 절대 안 잊어버리는데 열쇠는 자주 깜빡한다." },
    { id: "d3-20", cat: "분리·비분리동사", type: "verb", article: "", word: "verkaufen", extra: "verkauft / hat verkauft (비분리, +4격)", meaning: "팔다", example: "Mein Nachbar verkauft sein altes Fahrrad.", exampleKo: "내 이웃은 오래된 자전거를 판다." },
    { id: "d3-21", cat: "분리·비분리동사", type: "verb", article: "", word: "erklären", extra: "erklärt / hat erklärt (비분리, +3격 +4격)", meaning: "설명하다", example: "Die Lehrerin erklärt uns die Grammatik sehr klar.", exampleKo: "선생님은 우리에게 문법을 아주 명확하게 설명해 주신다." },
    { id: "d3-22", cat: "분리·비분리동사", type: "verb", article: "", word: "erzählen", extra: "erzählt / hat erzählt (비분리, +3격 +4격)", meaning: "이야기하다, 들려주다", example: "Erzähl mir bitte von deiner Reise!", exampleKo: "네 여행에 대해 나한테 이야기해 줘!" },

    // 2. 집 · 취미 · 약속 · 장소 (20)
    { id: "d3-23", cat: "집·취미·장소", type: "noun", article: "das", word: "Haus", plural: "die Häuser", meaning: "집, 주택 (zu Hause: 집에 / nach Hause: 집으로)", example: "Am Sonntag bleibe ich gern zu Hause.", exampleKo: "일요일에 나는 집에 있는 것을 좋아한다." },
    { id: "d3-24", cat: "집·취미·장소", type: "noun", article: "die", word: "Küche", plural: "die Küchen", meaning: "부엌, 주방", example: "In der Küche riecht es nach frischem Kaffee.", exampleKo: "부엌에서 신선한 커피 향이 난다." },
    { id: "d3-25", cat: "집·취미·장소", type: "noun", article: "das", word: "Bad", plural: "die Bäder", meaning: "욕실, 화장실", example: "Unsere Wohnung hat ein kleines, aber modernes Bad.", exampleKo: "우리 집에는 작지만 현대적인 욕실이 있다." },
    { id: "d3-26", cat: "집·취미·장소", type: "noun", article: "das", word: "Bett", plural: "die Betten", meaning: "침대", example: "Ich gehe heute früh ins Bett.", exampleKo: "나는 오늘 일찍 자러 간다." },
    { id: "d3-27", cat: "집·취미·장소", type: "noun", article: "der", word: "Stuhl", plural: "die Stühle", meaning: "의자", example: "Wir brauchen noch zwei Stühle für unsere Gäste.", exampleKo: "손님들을 위해 의자 두 개가 더 필요하다." },
    { id: "d3-28", cat: "집·취미·장소", type: "noun", article: "das", word: "Fenster", plural: "die Fenster", meaning: "창문", example: "Ich mache morgens sofort das Fenster auf.", exampleKo: "나는 아침에 즉시 창문을 연다." },
    { id: "d3-29", cat: "집·취미·장소", type: "noun", article: "die", word: "Tür", plural: "die Türen", meaning: "문", example: "Mach bitte die Tür zu, es zieht!", exampleKo: "바람 들어오니까 문 좀 닫아 줘!" },
    { id: "d3-30", cat: "집·취미·장소", type: "noun", article: "das", word: "Licht", plural: "die Lichter", meaning: "빛, 전등", example: "Mach bitte das Licht an, es ist schon dunkel.", exampleKo: "벌써 어두우니까 불 좀 켜 줘." },
    { id: "d3-31", cat: "집·취미·장소", type: "noun", article: "der", word: "Park", plural: "die Parks", meaning: "공원", example: "Im Frühling gehe ich oft im Park spazieren.", exampleKo: "봄에 나는 자주 공원에서 산책한다." },
    { id: "d3-32", cat: "집·취미·장소", type: "noun", article: "das", word: "Kino", plural: "die Kinos", meaning: "영화관", example: "Wollen wir am Freitagabend ins Kino gehen?", exampleKo: "금요일 저녁에 영화관 갈래?" },
    { id: "d3-33", cat: "집·취미·장소", type: "noun", article: "der", word: "Film", plural: "die Filme", meaning: "영화", example: "Ich sehe gern deutsche Filme mit Untertiteln.", exampleKo: "나는 자막 있는 독일 영화 보는 것을 좋아한다." },
    { id: "d3-34", cat: "집·취미·장소", type: "noun", article: "die", word: "Musik", plural: "-", meaning: "음악", example: "Beim Lernen höre ich keine Musik.", exampleKo: "공부할 때 나는 음악을 듣지 않는다." },
    { id: "d3-35", cat: "집·취미·장소", type: "noun", article: "das", word: "Lied", plural: "die Lieder", meaning: "노래", example: "Dieses deutsche Lied gefällt mir wirklich gut!", exampleKo: "이 독일 노래 내 마음에 정말 쏙 들어!" },
    { id: "d3-36", cat: "집·취미·장소", type: "noun", article: "der", word: "Sport", plural: "-", meaning: "스포츠, 운동", example: "Nach dem Lernen mache ich eine halbe Stunde Sport.", exampleKo: "공부 후에 나는 30분 운동을 한다." },
    { id: "d3-37", cat: "집·취미·장소", type: "noun", article: "das", word: "Hobby", plural: "die Hobbys", meaning: "취미", example: "Sprachen lernen ist mein größtes Hobby.", exampleKo: "언어 배우기는 나의 가장 큰 취미다." },
    { id: "d3-38", cat: "집·취미·장소", type: "noun", article: "die", word: "Party", plural: "die Partys", meaning: "파티", example: "Am Samstagabend fängt die Party um sieben Uhr an.", exampleKo: "토요일 저녁에 파티는 7시에 시작한다." },
    { id: "d3-39", cat: "집·취미·장소", type: "noun", article: "der", word: "Gast", plural: "die Gäste", meaning: "손님", example: "Wir erwarten heute zehn Gäste.", exampleKo: "우리는 오늘 손님 열 명을 기다리고 있다." },
    { id: "d3-40", cat: "집·취미·장소", type: "noun", article: "der", word: "Arzt", plural: "die Ärzte", meaning: "의사 (여: die Ärztin)", example: "Am Montagmorgen muss ich zum Arzt gehen.", exampleKo: "월요일 아침에 나는 병원에(의사에게) 가야 한다." },
    { id: "d3-41", cat: "집·취미·장소", type: "noun", article: "die", word: "Schule", plural: "die Schulen", meaning: "학교", example: "Die Schule beginnt um acht Uhr.", exampleKo: "학교는 8시에 시작한다." },
    { id: "d3-42", cat: "집·취미·장소", type: "noun", article: "die", word: "Universität", plural: "die Universitäten (줄임: die Uni)", meaning: "대학교", example: "Meine Schwester studiert an der Universität in Köln.", exampleKo: "내 여동생은 쾰른 대학교에서 공부한다." },

    // 3. 요일 · 계절 · 날씨 (14)
    { id: "d3-43", cat: "요일·계절·날씨", type: "noun", article: "der", word: "Montag", plural: "die Montage", meaning: "월요일 (am Montag)", example: "Am Montag fängt die neue Woche an.", exampleKo: "월요일에 새로운 주가 시작된다." },
    { id: "d3-44", cat: "요일·계절·날씨", type: "noun", article: "der", word: "Dienstag", plural: "die Dienstage", meaning: "화요일", example: "Am Dienstag habe ich einen wichtigen Termin.", exampleKo: "화요일에 나는 중요한 약속이 있다." },
    { id: "d3-45", cat: "요일·계절·날씨", type: "noun", article: "der", word: "Mittwoch", plural: "die Mittwoche", meaning: "수요일", example: "Am Mittwoch wiederhole ich alle Verben.", exampleKo: "수요일에 나는 모든 동사를 복습한다." },
    { id: "d3-46", cat: "요일·계절·날씨", type: "noun", article: "der", word: "Donnerstag", plural: "die Donnerstage", meaning: "목요일", example: "Am Donnerstag lerne ich das Perfekt.", exampleKo: "목요일에 나는 현재완료(Perfekt)를 배운다." },
    { id: "d3-47", cat: "요일·계절·날씨", type: "noun", article: "der", word: "Freitag", plural: "die Freitage", meaning: "금요일", example: "Am Freitagabend treffe ich meine Freunde.", exampleKo: "금요일 저녁에 나는 친구들을 만난다." },
    { id: "d3-48", cat: "요일·계절·날씨", type: "noun", article: "der", word: "Samstag", plural: "die Samstage", meaning: "토요일", example: "Am Samstag kaufe ich für die ganze Woche ein.", exampleKo: "토요일에 나는 일주일 치 장을 본다." },
    { id: "d3-49", cat: "요일·계절·날씨", type: "noun", article: "der", word: "Sonntag", plural: "die Sonntage", meaning: "일요일", example: "Am Sonntag sind die Supermärkte in Deutschland zu.", exampleKo: "일요일에는 독일의 슈퍼마켓들이 문을 닫는다." },
    { id: "d3-50", cat: "요일·계절·날씨", type: "noun", article: "der", word: "Frühling", plural: "die Frühlinge", meaning: "봄 (im Frühling)", example: "Im Frühling scheint oft die Sonne.", exampleKo: "봄에는 자주 해가 비춘다." },
    { id: "d3-51", cat: "요일·계절·날씨", type: "noun", article: "der", word: "Sommer", plural: "die Sommer", meaning: "여름 (im Sommer)", example: "Im Sommer fahre ich gern ans Meer.", exampleKo: "여름에 나는 바다로 여행 가는 걸 좋아한다." },
    { id: "d3-52", cat: "요일·계절·날씨", type: "noun", article: "der", word: "Herbst", plural: "die Herbste", meaning: "가을 (im Herbst)", example: "Im Herbst ist das Wetter oft windig und kühl.", exampleKo: "가을에는 날씨가 자주 바람 불고 서늘하다." },
    { id: "d3-53", cat: "요일·계절·날씨", type: "noun", article: "der", word: "Winter", plural: "die Winter", meaning: "겨울 (im Winter)", example: "Im Winter trinke ich viel heißen Tee.", exampleKo: "겨울에 나는 따뜻한 차를 많이 마신다." },
    { id: "d3-54", cat: "요일·계절·날씨", type: "noun", article: "das", word: "Wetter", plural: "-", meaning: "날씨", example: "Wie ist das Wetter heute in Berlin?", exampleKo: "오늘 베를린 날씨는 어때?" },
    { id: "d3-55", cat: "요일·계절·날씨", type: "noun", article: "die", word: "Sonne", plural: "-", meaning: "태양, 해", example: "Endlich scheint die Sonne wieder!", exampleKo: "드디어 해가 다시 비치네!" },
    { id: "d3-56", cat: "요일·계절·날씨", type: "noun", article: "der", word: "Regen", plural: "-", meaning: "비", example: "Bei Regen bleibe ich lieber in meinem Zimmer.", exampleKo: "비가 올 때는 내 방에 있는 게 더 좋다." },

    // 4. 필수 전치사 · 부정어 · 부사 (14)
    { id: "d3-57", cat: "전치사·부정·부사", type: "adj", article: "", word: "mit", extra: "3격 전치사 (+Dativ)", meaning: "~와 함께, ~(수단)으로", example: "Ich fahre jeden Tag mit der U-Bahn.", exampleKo: "나는 매일 지하철을 타고 다닌다." },
    { id: "d3-58", cat: "전치사·부정·부사", type: "adj", article: "", word: "nach", extra: "3격 전치사 (+Dativ)", meaning: "~후에 / ~(도시·나라·집)으로", example: "Nach dem Unterricht gehe ich nach Hause.", exampleKo: "수업 후에 나는 집으로 간다." },
    { id: "d3-59", cat: "전치사·부정·부사", type: "adj", article: "", word: "zu", extra: "3격 전치사 (+Dativ: zum / zur)", meaning: "~(장소·사람)에게로", example: "Am Abend gehe ich zu meinem Freund.", exampleKo: "저녁에 나는 내 친구 집에 간다." },
    { id: "d3-60", cat: "전치사·부정·부사", type: "adj", article: "", word: "bei", extra: "3격 전치사 (+Dativ: beim)", meaning: "~(사람·직장) 곁에, ~에서", example: "Ich wohne noch bei meinen Eltern.", exampleKo: "나는 아직 부모님 댁에서 산다." },
    { id: "d3-61", cat: "전치사·부정·부사", type: "adj", article: "", word: "aus", extra: "3격 전치사 (+Dativ)", meaning: "~(나라·안)으로부터, 출신의", example: "Meine Nachbarin kommt aus der Schweiz.", exampleKo: "내 이웃은 스위스 출신이다." },
    { id: "d3-62", cat: "전치사·부정·부사", type: "adj", article: "", word: "von", extra: "3격 전치사 (+Dativ: vom)", meaning: "~로부터, ~의", example: "Ich komme gerade vom Bahnhof.", exampleKo: "나는 방금 기차역에서 오는 길이다." },
    { id: "d3-63", cat: "전치사·부정·부사", type: "adj", article: "", word: "seit", extra: "3격 전치사 (+Dativ)", meaning: "~이래로, ~째 (지금까지 계속)", example: "Ich lerne seit drei Tagen intensiv Deutsch.", exampleKo: "나는 3일째 집중적으로 독일어를 공부하고 있다." },
    { id: "d3-64", cat: "전치사·부정·부사", type: "adj", article: "", word: "für", extra: "4격 전치사 (+Akkusativ)", meaning: "~을 위하여, ~(기간) 동안", example: "Dieses Geschenk ist für meinen Vater.", exampleKo: "이 선물은 우리 아버지를 위한 것이다." },
    { id: "d3-65", cat: "전치사·부정·부사", type: "adj", article: "", word: "ohne", extra: "4격 전치사 (+Akkusativ)", meaning: "~없이", example: "Ohne Kaffee kann ich morgens nicht aufstehen!", exampleKo: "커피 없이는 아침에 일어날 수가 없어!" },
    { id: "d3-66", cat: "전치사·부정·부사", type: "adv", article: "", word: "nicht", extra: "동사·형용사·정관사/소유관사 부정", meaning: "~이 아니다", example: "Ich rufe dich heute nicht an.", exampleKo: "나는 오늘 너에게 전화하지 않는다." },
    { id: "d3-67", cat: "전치사·부정·부사", type: "adj", article: "", word: "kein", extra: "부정관사·무관사 명사 부정 (keine/keinen...)", meaning: "어떤 ~도 없는", example: "Heute habe ich leider keine Zeit für dich.", exampleKo: "오늘은 유감스럽게도 널 위한 시간이 없어." },
    { id: "d3-68", cat: "전치사·부정·부사", type: "adv", article: "", word: "nie", extra: "빈도 0% (반대: immer)", meaning: "결코 ~않다", example: "Ich vergesse nie den Artikel eines Wortes!", exampleKo: "나는 단어의 관사를 절대 잊지 않는다!" },
    { id: "d3-69", cat: "전치사·부정·부사", type: "adv", article: "", word: "selten", extra: "반대: oft", meaning: "드물게, 거의 ~않다", example: "Ich sehe sehr selten fern.", exampleKo: "나는 TV를 아주 드물게 본다." },
    { id: "d3-70", cat: "전치사·부정·부사", type: "adj", article: "", word: "pünktlich", extra: "반대: unpünktlich / zu spät", meaning: "제시간에, 시간을 잘 지키는", example: "Komm bitte pünktlich zur Party!", exampleKo: "파티에 제시간에 맞춰 와!" },

    // 5. A1 집·도시·필수 분리동사 확장 (25)
    { id: "d3-71", cat: "집·취미·장소", type: "noun", article: "das", word: "Sofa", plural: "die Sofas", meaning: "소파", example: "Abends lese ich gern auf dem Sofa.", exampleKo: "저녁에 나는 소파에서 책 읽는 것을 좋아한다." },
    { id: "d3-72", cat: "집·취미·장소", type: "noun", article: "der", word: "Schrank", plural: "die Schränke", meaning: "장롱, 수납장", example: "Die Jacke hängt im Schrank.", exampleKo: "그 재킷은 옷장 안에 걸려 있다." },
    { id: "d3-73", cat: "집·취미·장소", type: "noun", article: "der", word: "Kühlschrank", plural: "die Kühlschränke", meaning: "냉장고", example: "Die Milch steht im Kühlschrank.", exampleKo: "우유는 냉장고 안에 있다." },
    { id: "d3-74", cat: "집·취미·장소", type: "noun", article: "die", word: "Lampe", plural: "die Lampen", meaning: "램프, 전등", example: "Die Lampe über dem Tisch ist sehr hell.", exampleKo: "식탁 위 전등은 아주 밝다." },
    { id: "d3-75", cat: "집·취미·장소", type: "noun", article: "der", word: "Fernseher", plural: "die Fernseher", meaning: "텔레비전(기기)", example: "In meinem Zimmer habe ich keinen Fernseher.", exampleKo: "내 방에는 TV가 없다." },
    { id: "d3-76", cat: "집·취미·장소", type: "noun", article: "der", word: "Balkon", plural: "die Balkone", meaning: "발코니, 베란다", example: "Im Sommer frühstücken wir auf dem Balkon.", exampleKo: "여름에 우리는 발코니에서 아침을 먹는다." },
    { id: "d3-77", cat: "집·취미·장소", type: "noun", article: "der", word: "Garten", plural: "die Gärten", meaning: "정원, 마당", example: "Im Garten wachsen viele rote Blumen.", exampleKo: "정원에는 빨간 꽃들이 많이 자란다." },
    { id: "d3-78", cat: "집·취미·장소", type: "noun", article: "der", word: "Keller", plural: "die Keller", meaning: "지하실, 창고", example: "Mein Fahrrad steht unten im Keller.", exampleKo: "내 자전거는 아래 지하실에 세워져 있다." },
    { id: "d3-79", cat: "집·취미·장소", type: "noun", article: "die", word: "Miete", plural: "die Mieten", meaning: "집세, 월세", example: "Die Miete in München ist leider sehr hoch.", exampleKo: "뮌헨의 집세는 아쉽게도 매우 비싸다." },
    { id: "d3-80", cat: "분리·비분리동사", type: "verb", article: "", word: "mieten", extra: "mietet / hat gemietet (+4격)", meaning: "임대하다, 세 들다", example: "Wir möchten eine kleine Wohnung im Zentrum mieten.", exampleKo: "우리는 시내 중심에 작은 아파트를 세 얻고 싶다." },
    { id: "d3-81", cat: "집·취미·장소", type: "noun", article: "die", word: "Post", plural: "-", meaning: "우체국, 우편물", example: "Ich muss heute noch kurz zur Post gehen.", exampleKo: "오늘 나는 우체국에 잠깐 들러야 한다." },
    { id: "d3-82", cat: "집·취미·장소", type: "noun", article: "die", word: "Bank", plural: "die Banken (은행) / die Bänke (벤치)", meaning: "은행 / 공원 벤치", example: "Die Bank macht um achtzehn Uhr zu.", exampleKo: "은행은 18시에 문을 닫는다." },
    { id: "d3-83", cat: "집·취미·장소", type: "noun", article: "die", word: "Polizei", plural: "-", meaning: "경찰, 경찰서", example: "Im Notfall ruft man sofort die Polizei an.", exampleKo: "비상시에는 즉시 경찰에 전화한다." },
    { id: "d3-84", cat: "집·취미·장소", type: "noun", article: "die", word: "Bäckerei", plural: "die Bäckereien", meaning: "빵집, 베이커리", example: "Morgens kaufe ich frische Brötchen in der Bäckerei.", exampleKo: "아침에 나는 빵집에서 신선한 롤빵을 산다." },
    { id: "d3-85", cat: "집·취미·장소", type: "noun", article: "das", word: "Schwimmbad", plural: "die Schwimmbäder", meaning: "수영장", example: "Am Samstag gehen wir zusammen ins Schwimmbad.", exampleKo: "토요일에 우리는 함께 수영장에 간다." },
    { id: "d3-86", cat: "집·취미·장소", type: "noun", article: "die", word: "Bibliothek", plural: "die Bibliotheken", meaning: "도서관", example: "In der Bibliothek kann ich sehr ruhig lernen.", exampleKo: "도서관에서는 아주 조용하게 공부할 수 있다." },
    { id: "d3-87", cat: "집·취미·장소", type: "noun", article: "das", word: "Zentrum", plural: "die Zentren", meaning: "중심가, 시내 중심", example: "Vom Bahnhof sind es fünf Minuten bis ins Zentrum.", exampleKo: "기차역에서 시내 중심까지는 5분 거리다." },
    { id: "d3-88", cat: "분리·비분리동사", type: "verb", article: "", word: "abholen", extra: "holt ab / hat abgeholt (분리, +4격)", meaning: "마중 나가다, 픽업하다", example: "Ich hole dich um sechs Uhr am Bahnhof ab.", exampleKo: "6시에 기차역으로 너를 마중 나갈게." },
    { id: "d3-89", cat: "분리·비분리동사", type: "verb", article: "", word: "mitnehmen", extra: "불규칙(e→imm, 분리) · du nimmst mit, er nimmt mit / hat mitgenommen (+4격)", meaning: "가지고 가다, 데려가다", example: "Nimm bitte deinen Regenschirm mit!", exampleKo: "우산 꼭 챙겨 가!" },
    { id: "d3-90", cat: "분리·비분리동사", type: "verb", article: "", word: "anmachen", extra: "macht an / hat angemacht (분리, +4격)", meaning: "(불·기기를) 켜다", example: "Es ist dunkel — mach bitte das Licht an.", exampleKo: "어두우니까 불 좀 켜 줘." },
    { id: "d3-91", cat: "분리·비분리동사", type: "verb", article: "", word: "ausmachen", extra: "macht aus / hat ausgemacht (분리, +4격)", meaning: "(불·기기를) 끄다", example: "Vergiss nicht, das Licht auszumachen!", exampleKo: "불 끄는 거 잊지 마!" },
    { id: "d3-92", cat: "분리·비분리동사", type: "verb", article: "", word: "aufhören", extra: "hört auf / hat aufgehört (분리, mit +3격)", meaning: "그만두다, 멈추다", example: "Wann hört der Regen endlich auf?", exampleKo: "비가 언제쯤 드디어 그칠까?" },
    { id: "d3-93", cat: "분리·비분리동사", type: "verb", article: "", word: "einziehen", extra: "불규칙(분리) · zieht ein / ist eingezogen", meaning: "(새집에) 입주하다", example: "Am ersten Mai ziehen wir in die neue Wohnung ein.", exampleKo: "5월 1일에 우리는 새 아파트로 입주한다." },
    { id: "d3-94", cat: "전치사·부정·부사", type: "prep", article: "", word: "über", extra: "3격(정지) / 4격(이동·주제)", meaning: "~위에, ~에 대하여", example: "Wir sprechen heute über unsere Reise.", exampleKo: "오늘 우리는 우리의 여행에 대해 이야기한다." },
    { id: "d3-95", cat: "전치사·부정·부사", type: "prep", article: "", word: "unter", extra: "3격(정지) / 4격(이동)", meaning: "~아래에, ~미만", example: "Die Katze schläft ruhig unter dem Tisch.", exampleKo: "고양이가 식탁 아래에서 조용히 자고 있다." }
  ],

  grammar: {
    notes: [
      {
        title: "1. 분리동사(Trennbare) vs 비분리동사(Untrennbare)",
        bullets: [
          "<b>분리 전철 (강세 O)</b>: <code>ab-, an-, auf-, aus-, ein-, fern-, mit-, um-, vor-, zu-, zurück-</code> → 현재형·명령형에서 <b>어간은 2번 자리, 전철은 문장 맨 끝!</b><br>예: <code>Ich <b>kaufe</b> am Samstag im Supermarkt <b>ein</b>.</code> / <code>Ruf mich bitte <b>an</b>!</code>",
          "<b>화법조동사 + 분리동사</b>: 화법조동사가 2번 자리에 오면, 분리동사는 <b>분리되지 않고 원형 그대로 맨 끝!</b><br>예: <code>Ich <b>muss</b> heute <b>einkaufen</b>.</code> (❌ Ich muss ein heute kaufen.)",
          "<b>비분리 전철 8개 암기 (강세 X — 절대 분리 안 됨!)</b>: <b><code>be- ge- er- ver- zer- ent- emp- miss-</code></b><br>예: <code>Ich <b>besuche</b> meine Eltern.</code> / <code>Er <b>vergisst</b> oft seinen Schlüssel.</code> / <code>Der Film <b>beginnt</b> um 20 Uhr.</code>"
        ],
        tip: "구분 팁: <code>an-, ein-, auf-, mit-</code>처럼 단독 전치사/부사로도 쓰이는 전철은 거의 다 <b>분리동사</b>! <code>be-, ver-, er-</code>처럼 혼자선 뜻이 없는 전철은 100% <b>비분리동사</b>입니다."
      },
      {
        title: "2. 부정어 nicht vs kein 완벽 구분 & nicht 위치 공식",
        bullets: [
          "<b><code>kein-</code> 사용</b>: <b>부정관사(<code>ein/eine</code>)가 붙거나 관사가 없는 명사</b>를 부정할 때! (성·수·격 어미 변화 필수)<br>예: <code>Hast du einen Bruder? → Nein, ich habe <b>keinen</b> Bruder.</code> / <code>Ich habe <b>keine</b> Zeit.</code>",
          "<b><code>nicht</code> 사용</b>: <b>동사, 형용사, 부사, 전치사구, 고유명사, 정관사(<code>der/die/das</code>)·소유관사(<code>mein</code>) 명사</b>를 부정할 때!<br>예: <code>Das ist <b>nicht</b> mein Handy.</code> / <code>Das Essen ist <b>nicht</b> teuer.</code>",
          "<b><code>nicht</code> 위치 핵심 규칙</b>: 형용사·부사·전치사구 <b>바로 앞</b>! 문장 전체(동사)를 부정할 때는 <b>문장 끝</b>, 단 <b>괄호(분리전철·원형) 바로 앞!</b><br>예: <code>Ich rufe dich heute <b>nicht an</b>.</code> / <code>Ich kann morgen <b>nicht kommen</b>.</code>"
        ]
      },
      {
        title: "3. 필수 시간·장소 전치사 (am/im/um · 3격 7개 · 4격 핵심)",
        table: {
          headers: ["구분", "전치사 & 공식", "예시"],
          rows: [
            ["시간 3대 공식", "<b>am</b> (요일·하루때) · <b>im</b> (월·계절) · <b>um</b> (시각)", "<b>am</b> Montag, <b>am</b> Abend (예외: in der Nacht) / <b>im</b> Sommer / <b>um</b> 8 Uhr"],
            ["필수 3격 전치사 7개", "<b>aus · bei · mit · nach · seit · von · zu</b><br>(축약: zum, zur, beim, vom)", "<b>mit</b> der U-Bahn / <b>seit</b> drei Tagen / <b>bei</b> meinen Eltern / <b>zum</b> Arzt"],
            ["필수 4격 전치사", "<b>für · ohne · durch · gegen · um</b>", "<b>für</b> meinen Vater / <b>ohne</b> Kaffee / <b>durch</b> den Park"],
            ["방향 (어디로?)", "<b>nach</b> (도시·나라·집) · <b>zu</b> (사람·시설) · <b>in+4격</b> (내부)", "<b>nach</b> Berlin, <b>nach</b> Hause / <b>zum</b> Bahnhof, <b>zu</b> Anna / <b>ins</b> Kino"]
          ]
        },
        tip: "리듬 암기: <b>\"aus - bei - mit - nach - seit - von - zu, immer mit dem Dativ du!\"</b> 이 7개 뒤에는 무조건 3격이 옵니다!"
      }
    ],
    drills: [
      { id: "g3-01", type: "choice", prompt: "어순이 올바른 문장을 고르세요. (나는 오늘 저녁 너에게 전화한다 — anrufen)", options: ["Ich anrufe dich heute Abend.", "Ich rufe an dich heute Abend.", "Ich rufe dich heute Abend an.", "Heute Abend ich rufe dich an."], answer: "Ich rufe dich heute Abend an.", explain: "분리동사 anrufen: 정동사 rufe는 2번 자리, 분리전철 an은 문장 맨 끝!" },
      { id: "g3-02", type: "choice", prompt: "화법조동사 + 분리동사 올바른 문장은? (나는 내일 장을 봐야 한다 — einkaufen)", options: ["Ich muss morgen kaufen ein.", "Ich muss morgen einkaufen.", "Ich ein muss morgen kaufen.", "Ich muss ein morgen kaufen."], answer: "Ich muss morgen einkaufen.", explain: "화법조동사와 함께 쓰이면 분리동사는 분리되지 않고 원형(einkaufen) 그대로 문장 끝에 옵니다." },
      { id: "g3-03", type: "choice", prompt: "다음 중 비분리동사(분리되지 않는 동사)는?", options: ["einladen", "abfahren", "besuchen", "aufmachen"], answer: "besuchen", explain: "be-로 시작하는 besuchen은 비분리동사입니다! (ich besuche, ❌ ich suche be)" },
      { id: "g3-04", type: "choice", prompt: "Hast du heute Zeit? — Nein, ich habe ______ Zeit. (die Zeit)", options: ["nicht", "kein", "keine", "keinen"], answer: "keine", explain: "무관사 여성 명사(Zeit)의 부정은 keine입니다." },
      { id: "g3-05", type: "choice", prompt: "Ist das dein Schlüssel? — Nein, das ist ______ mein Schlüssel.", options: ["kein", "keinen", "keine", "nicht"], answer: "nicht", explain: "소유관사(mein)가 붙은 명사를 부정할 때는 kein이 아니라 nicht를 씁니다!" },
      { id: "g3-06", type: "choice", prompt: "nicht의 위치가 가장 자연스러운 문장은? (나는 오늘 너에게 전화하지 않는다)", options: ["Ich nicht rufe dich heute an.", "Ich rufe nicht dich heute an.", "Ich rufe dich heute nicht an.", "Ich rufe dich heute an nicht."], answer: "Ich rufe dich heute nicht an.", explain: "동사 전체 부정 시 nicht는 문장 끝의 분리전철(an) 바로 앞에 옵니다." },
      { id: "g3-07", type: "choice", prompt: "______ Samstag treffen wir uns ______ 19 Uhr ______ Sommer. (순서대로)", options: ["Im / am / um", "Am / um / im", "Um / am / im", "Am / im / um"], answer: "Am / um / im", explain: "요일 = am Samstag, 시각 = um 19 Uhr, 계절 = im Sommer!" },
      { id: "g3-08", type: "choice", prompt: "Ich fahre jeden Morgen mit ______ Bus zur Uni. (der Bus)", options: ["den", "der", "dem", "das"], answer: "dem", explain: "mit는 3격 전치사! 남성(der Bus)의 3격은 dem입니다." },
      { id: "g3-09", type: "choice", prompt: "Dieses Geschenk ist für ______ Bruder. (der Bruder, 나의)", options: ["mein", "meinen", "meinem", "meiner"], answer: "meinen", explain: "für는 4격 전치사! 남성(der Bruder)의 4격은 meinen입니다." },
      { id: "g3-10", type: "choice", prompt: "Morgen fahre ich ______ Berlin und am Abend gehe ich ______ Arzt.", options: ["zu / nach", "nach / zum", "in / nach", "bei / zum"], answer: "nach / zum", explain: "도시로 갈 때는 nach Berlin, 의사/시설로 갈 때는 zu dem → zum Arzt!" },
      { id: "g3-11", type: "input", prompt: "빈칸을 채우세요(einsteigen, du형): Wann ______ du in den Zug ______? (공백으로 두 단어)", answer: "steigst ein", explain: "du steigst가 2번 자리, 분리전철 ein이 문장 맨 끝입니다." },
      { id: "g3-12", type: "input", prompt: "빈칸을 채우세요(einladen, er형): Er ______ alle Freunde zur Party ______. (공백으로 두 단어)", answer: "lädt ein", explain: "einladen은 a→ä 불규칙 변화(er lädt ... ein)입니다!" },
      { id: "g3-13", type: "input", prompt: "빈칸을 채우세요(vergessen, er형 — 비분리): Er ______ oft seinen Termin.", answer: "vergisst", explain: "vergessen은 비분리동사 + e→i 변모음 → er vergisst." },
      { id: "g3-14", type: "input", prompt: "빈칸에 알맞은 부정어를 쓰세요: Ich trinke ______ Kaffee. (der Kaffee)", answer: "keinen", explain: "무관사 남성 명사(Kaffee)의 4격 부정은 keinen입니다." },
      { id: "g3-15", type: "input", prompt: "빈칸에 알맞은 부정어를 쓰세요: Der Film ist heute ______ interessant.", answer: "nicht", explain: "형용사(interessant) 앞에는 nicht를 씁니다." },
      { id: "g3-16", type: "input", prompt: "빈칸에 알맞은 시간 전치사를 쓰세요: ______ Winter trinke ich viel Tee. (대문자 시작)", answer: "Im", accept: ["Im", "im"], explain: "계절 앞에는 im (in dem)을 씁니다 → Im Winter." },
      { id: "g3-17", type: "input", prompt: "빈칸에 알맞은 관사를 쓰세요: Ich wohne noch bei ______ Eltern. (die Eltern, 나의 — bei + 3격)", answer: "meinen", explain: "bei는 3격 전치사, 복수 3격 소유관사는 meinen입니다." },
      { id: "g3-18", type: "input", prompt: "빈칸에 알맞은 전치사를 쓰세요: ______ Kaffee kann ich morgens nicht arbeiten! (~없이, 대문자 시작)", answer: "Ohne", accept: ["Ohne", "ohne"], explain: "'~없이'는 4격 전치사 ohne입니다." },
      { id: "g3-19", type: "input", prompt: "du형 명령형(분리동사 aufmachen): ______ bitte das Fenster ______! (공백으로 두 단어)", answer: "Mach auf", accept: ["Mach auf", "mach auf", "Mache auf"], explain: "분리동사 명령형도 전철은 문장 끝으로! Mach bitte das Fenster auf!" },
      { id: "g3-20", type: "input", prompt: "한→독 작문: 수업 후에 나는 집으로 간다. (Nach dem Unterricht, nach Hause 사용)", answer: "Nach dem Unterricht gehe ich nach Hause.", accept: ["Nach dem Unterricht gehe ich nach Hause", "Nach dem Unterricht gehe ich nach Hause."], explain: "V2 도치(Nach dem Unterricht + gehe + ich) + 집으로 = nach Hause!" }
    ]
  },

  readings: [
    {
      id: "r3-1",
      title: "Text 1 · Ein perfekter Sonntag trotz Regen",
      level: "A1+",
      sentences: [
        { de: "Am Sonntagmorgen wache ich erst um neun Uhr auf und mache sofort das Fenster auf.", ko: "일요일 아침에 나는 9시가 되어서야 깨어나 즉시 창문을 연다." },
        { de: "Oh nein! Draußen gibt es heute keine Sonne, sondern nur Regen.", ko: "아, 안 돼! 바깥에는 오늘 해가 전혀 없고 비만 내린다." },
        { de: "Im Herbst ist das Wetter in Deutschland oft so, aber das macht mir nichts aus!", ko: "가을에는 독일 날씨가 자주 이렇지만, 난 전혀 신경 쓰이지 않아!" },
        { de: "Bei Regen gehe ich nicht in den Park, sondern bleibe gemütlich zu Hause.", ko: "비가 올 때는 공원에 가지 않고 아늑하게 집에 머문다." },
        { de: "Zuerst koche ich in der Küche einen starken Kaffee, denn ohne Kaffee beginnt mein Tag nicht richtig.", ko: "먼저 부엌에서 진한 커피를 내린다, 왜냐하면 커피 없이는 내 하루가 제대로 시작되지 않거든." },
        { de: "Um elf Uhr ruft mein Freund Jonas mich an und fragt: Hast du heute Lust auf einen Film?", ko: "11시에 내 친구 요나스가 내게 전화를 걸어 묻는다: 오늘 영화 볼 생각 있어?" },
        { de: "Ich antworte sofort: Ja, klar! Komm einfach zu mir, aber vergiss deine Jacke nicht!", ko: "나는 즉시 대답한다: 응, 물론이지! 그냥 우리 집으로 와, 근데 재킷 잊지 마!" },
        { de: "Jonas steigt um zwölf Uhr in die U-Bahn ein, steigt am Marktplatz um und kommt pünktlich bei mir an.", ko: "요나스는 12시에 지하철을 타고, 마르크트 광장에서 환승해서 제시간에 우리 집에 도착한다." },
        { de: "Er bringt frische Brötchen mit, wir sehen zusammen einen tollen deutschen Film und erzählen viel von unserer Woche.", ko: "그는 신선한 롤빵을 챙겨 오고, 우리는 함께 멋진 독일 영화를 보며 우리 한 주에 대해 많은 이야기를 나눈다." }
      ],
      glossary: {
        "wache": { base: "aufwachen (분리동사)", meaning: "잠에서 깨다 (wache ... auf)" },
        "erst": { base: "erst (시간 강조)", meaning: "~가 되어서야 비로소" },
        "Draußen": { base: "draußen", meaning: "바깥에 (반대: drinnen)" },
        "sondern": { base: "nicht/kein A, sondern B", meaning: "A가 아니라 B" },
        "gemütlich": { base: "gemütlich", meaning: "아늑한, 편안한 (독일인 최애 단어!)" },
        "Lust": { base: "Lust haben auf +4격", meaning: "~하고 싶은 마음이 있다" },
        "Jacke": { base: "die Jacke, -n", meaning: "재킷, 겉옷" },
        "steigt": { base: "einsteigen / umsteigen (분리)", meaning: "승차하다 / 환승하다" },
        "bringt": { base: "mitbringen (분리동사)", meaning: "가져오다, 챙겨 오다 (bringt ... mit)" },
        "erzählen": { base: "erzählen von +3격 (비분리)", meaning: "~에 대해 이야기하다" }
      },
      questions: [
        { q: "Wie ist das Wetter am Sonntagmorgen?", options: ["Die Sonne scheint und es ist warm.", "Es regnet und es gibt keine Sonne.", "Es schneit im Winter."], answer: 1 },
        { q: "Was macht der Erzähler bei diesem Wetter?", options: ["Er geht im Park spazieren.", "Er bleibt gemütlich zu Hause.", "Er fährt mit dem Fahrrad zur Uni."], answer: 1 },
        { q: "Was bringt Jonas mit?", options: ["Einen heißen Tee", "Einen neuen Film", "Frische Brötchen"], answer: 2 }
      ]
    },
    {
      id: "r3-2",
      title: "Text 2 · Am Telefon: Einladung zur Party (전화 대화)",
      level: "A1+",
      sentences: [
        { de: "Mia: Hallo, hier ist Mia! Störe ich gerade?", ko: "미아: 여보세요, 나 미아야! 지금 방해하는 거 아니지?" },
        { de: "Tim: Hey Mia! Nein, gar nicht! Ich lerne zwar Deutsch, aber ich mache sowieso gerade eine Pause.", ko: "팀: 어 미아! 아니, 전혀! 독일어 공부 중이긴 한데 어차피 지금 막 쉬는 시간이었어." },
        { de: "Mia: Super! Hör zu: Am Samstag feiere ich meinen Geburtstag und lade dich herzlich zu meiner Party ein!", ko: "미아: 잘됐다! 들어봐: 토요일에 내 생일 파티를 하는데 너를 진심으로 초대하고 싶어!" },
        { de: "Tim: Oh, wie schön! Ich komme sehr gern mit! Wann fängt die Party an?", ko: "팀: 우와, 정말 좋다! 나 꼭 갈게! 파티 몇 시에 시작해?" },
        { de: "Mia: Sie beginnt um neunzehn Uhr bei mir zu Hause. Du musst kein Geschenk mitbringen!", ko: "미아: 19시에 우리 집에서 시작해. 선물은 안 챙겨 와도 돼!" },
        { de: "Tim: Ach, ohne Geschenk komme ich doch nicht! Vielleicht bringe ich Kuchen oder Musik mit.", ko: "팀: 에이, 선물 없이 어떻게 가! 아마 케이크나 음악을 챙겨 갈게." },
        { de: "Mia: Das ist so lieb von dir! Weißt du noch den Weg zu meiner Wohnung?", ko: "미아: 정말 다정하네! 우리 집 오는 길 아직 기억나?" },
        { de: "Tim: Kannst du es mir kurz erklären? Ich fahre von der Uni mit der U-Bahn.", ko: "팀: 짧게 설명해 줄 수 있어? 나 대학교에서 지하철 타고 갈 거야." },
        { de: "Mia: Ganz leicht! Steig am Hauptbahnhof in die Linie drei um und steig an der Station Stadtpark aus. Von dort sind es nur zwei Minuten zu Fuß!", ko: "미아: 아주 쉬워! 중앙역에서 3호선으로 갈아타고 슈타트파르크 역에서 내려. 거기서 걸어서 딱 2분이야!" }
      ],
      glossary: {
        "Störe": { base: "stören (+4격)", meaning: "방해하다 (Störe ich? 방해되나요?)" },
        "zwar": { base: "zwar ..., aber ...", meaning: "비록 ~하긴 하지만" },
        "sowieso": { base: "sowieso", meaning: "어차피 (독일 회화 필수어!)" },
        "Hör": { base: "zuhören (분리동사 명령형: Hör zu!)", meaning: "귀 기울여 듣다 (들어봐!)" },
        "feiere": { base: "feiern (+4격)", meaning: "축하하다, 파티하다" },
        "herzlich": { base: "herzlich", meaning: "진심으로, 따뜻하게" },
        "Kuchen": { base: "der Kuchen, -", meaning: "케이크" },
        "lieb": { base: "Das ist lieb von dir!", meaning: "너 정말 친절하다/다정하다!" },
        "Linie": { base: "die Linie, -n", meaning: "(지하철·버스) 노선, ~호선" }
      },
      questions: [
        { q: "Warum ruft Mia Tim an?", options: ["Sie braucht Hilfe beim Einkaufen.", "Sie lädt ihn zu ihrer Geburtstagsparty ein.", "Sie hat ihren Schlüssel vergessen."], answer: 1 },
        { q: "Wann und wo beginnt die Party?", options: ["Am Freitag um 18 Uhr im Park.", "Am Samstag um 19 Uhr bei Mia zu Hause.", "Am Sonntag um 19 Uhr in einem Restaurant."], answer: 1 },
        { q: "Wo muss Tim aus der U-Bahn aussteigen?", options: ["Am Hauptbahnhof", "An der Universität", "An der Station Stadtpark"], answer: 2 }
      ]
    }
  ],

  output: {
    writingPrompt: {
      title: "Day 3 작문 과제: Mein Plan für diese Woche und das Wochenende",
      instructions: "6~8문장으로 이번 주 계획과 주말 계획을 써보세요! 요일·시각 표현(am / um / im), 분리동사 2개 이상(einkaufen, anrufen, aufstehen 등), 비분리동사 1개 이상(besuchen, beginnen 등), 그리고 nicht와 kein을 각각 1번 이상 꼭 넣어보세요!",
      starters: [
        "Am Montag / Am Mittwoch fange ich um ... Uhr mit ... an.",
        "Nach dem Lernen kaufe ich ... ein / rufe ich ... an.",
        "Abends sehe ich nicht oft fern, denn ich habe keine Zeit für ...",
        "Am Wochenende besuche ich ... / lade ich ... ein.",
        "Mit der U-Bahn / Mit dem Bus fahre ich zu ... und komme um ... Uhr zurück."
      ]
    },
    speakingRoleplay: {
      title: "Day 3 회화 롤플레이 & 2분 독백",
      scenarios: [
        { name: "시나리오 1: 전화로 친구 초대 & 지하철 환승 길 안내", desc: "친구에게 전화(anrufen)해 주말 모임에 초대(einladen)하고, 무엇을 챙겨 올지(mitbringen), 어디서 환승(umsteigen)·하차(aussteigen)할지 안내하기", promptToCopy: "Day 3 회화 롤플레이 시나리오 1 (전화 파티 초대 + 길 안내) 시작하자! 네가 전화 받는 독일인 친구 역할로 'Hallo, hier ist Jonas!' 하면서 먼저 받아줘." },
        { name: "시나리오 2: 나의 계절별 루틴 & 절대 안 하는 것 2분 독백", desc: "타이머를 켜고 봄·여름·가을·겨울(im Frühling/Sommer...)마다 하는 일과 내가 안 하는 것(nicht / kein / nie)을 2분간 독일어로 말하기", promptToCopy: "Day 3 '계절별 루틴 & 안 하는 것' 2분 독백을 연습했어. 내 문장들을 보낼 테니 분리동사 어순, nicht/kein 위치, 전치사 격변화를 집중 첨삭해 줘!" }
      ]
    }
  }
};
