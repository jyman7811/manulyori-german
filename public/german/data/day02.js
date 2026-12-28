window.DEUTSCH_DAYS = window.DEUTSCH_DAYS || {};

window.DEUTSCH_DAYS[2] = {
  day: 2,
  phase: "A1",
  title: "Day 2 · 화법조동사 6개, 소유관사, 명령형(Imperativ)",
  summary: "독일어 회화의 50%를 차지하는 화법조동사 6개와 문장 괄호(Satzklammer), 1/4/3격 소유관사 변화, 그리고 실전 명령형을 정복하고 신규 70단어를 암기합니다.",
  checklist: [
    "Block 1: Day 1 어휘 SRS 복습(40분) + Day 2 신규 70단어 암기(80분)",
    "Block 2: 화법조동사 · 소유관사 · 명령형 정리 + 실전 드릴 20문제 풀기",
    "Block 3: 독해 2편 정독 + ElevenLabs V4 감정 음성 쉐도잉 + DW Nicos Weg A1 6~10화",
    "Block 4: Day 2 작문 제출(채팅 첨삭) + 식당·기차역 롤플레이 + 2분 독백"
  ],

  vocab: [
    // 1. 화법조동사 & 핵심 행동 동사 (20)
    { id: "d2-01", cat: "화법조동사·동사", type: "verb", article: "", word: "können", extra: "불규칙(ich/er 같음) · ich/er kann, du kannst / konnte / hat gekonnt", meaning: "~할 수 있다", example: "Ich kann schon einfache Sätze sprechen.", exampleKo: "나는 벌써 간단한 문장들을 말할 수 있다." },
    { id: "d2-02", cat: "화법조동사·동사", type: "verb", article: "", word: "müssen", extra: "불규칙(ich/er 같음) · ich/er muss, du musst / musste / hat gemusst", meaning: "~해야 한다 (필수·의무)", example: "Heute muss ich siebzig Wörter lernen.", exampleKo: "오늘 나는 단어 70개를 외워야 한다." },
    { id: "d2-03", cat: "화법조동사·동사", type: "verb", article: "", word: "dürfen", extra: "불규칙(ich/er 같음) · ich/er darf, du darfst / durfte / hat gedurft", meaning: "~해도 된다 (허가) / nicht ~하면 안 된다", example: "Darf ich hier kurz sitzen?", exampleKo: "여기 잠깐 앉아도 될까요?" },
    { id: "d2-04", cat: "화법조동사·동사", type: "verb", article: "", word: "wollen", extra: "불규칙(ich/er 같음) · ich/er will, du willst / wollte / hat gewollt", meaning: "~하려고 하다, 원하다 (강한 의지)", example: "Ich will in zwei Monaten B2 erreichen!", exampleKo: "나는 두 달 안에 B2에 도달할 거야!" },
    { id: "d2-05", cat: "화법조동사·동사", type: "verb", article: "", word: "sollen", extra: "불규칙(ich/er 같음) · ich/er soll, du sollst / sollte / hat gesollt", meaning: "~해야 한다 (타인의 권고·지시)", example: "Du sollst jeden Tag laut lesen.", exampleKo: "너는 매일 소리 내어 읽어야 해." },
    { id: "d2-06", cat: "화법조동사·동사", type: "verb", article: "", word: "mögen", extra: "불규칙(ich/er 같음) · ich/er mag, du magst / mochte / hat gemocht (+4격) · möchte(~하고 싶다)", meaning: "좋아하다 / (möchte) ~하고 싶다", example: "Ich mag deutschen Kaffee, aber ich möchte jetzt einen Tee.", exampleKo: "나는 독일 커피를 좋아하지만, 지금은 차를 한 잔 마시고 싶다." },
    { id: "d2-07", cat: "화법조동사·동사", type: "verb", article: "", word: "essen", extra: "불규칙(e→i) · du/er isst / hat gegessen (+4격)", meaning: "먹다", example: "Was möchtest du zu Mittag essen?", exampleKo: "점심으로 무엇을 먹고 싶니?" },
    { id: "d2-08", cat: "화법조동사·동사", type: "verb", article: "", word: "trinken", extra: "불규칙(과거) · trinkt / trank / hat getrunken (+4격)", meaning: "마시다", example: "Trink bitte genug Wasser!", exampleKo: "물을 충분히 마셔!" },
    { id: "d2-09", cat: "화법조동사·동사", type: "verb", article: "", word: "kaufen", extra: "kauft / hat gekauft (+4격)", meaning: "사다", example: "Ich muss noch Brot und Milch kaufen.", exampleKo: "나는 빵이랑 우유를 아직 사야 해." },
    { id: "d2-10", cat: "화법조동사·동사", type: "verb", article: "", word: "bezahlen", extra: "bezahlt / hat bezahlt (비분리, +4격)", meaning: "결제하다, 지불하다", example: "Kann ich bitte mit Karte bezahlen?", exampleKo: "카드로 결제할 수 있을까요?" },
    { id: "d2-11", cat: "화법조동사·동사", type: "verb", article: "", word: "fahren", extra: "불규칙(a→ä) · du fährst, er fährt / ist gefahren", meaning: "(탈것으로) 가다, 운전하다", example: "Wir fahren morgen mit dem Zug nach München.", exampleKo: "우리는 내일 기차를 타고 뮌헨에 간다." },
    { id: "d2-12", cat: "화법조동사·동사", type: "verb", article: "", word: "arbeiten", extra: "du arbeitest, er arbeitet / hat gearbeitet", meaning: "일하다", example: "Mein Bruder arbeitet in einem großen Büro.", exampleKo: "내 남동생(형)은 큰 사무실에서 일한다." },
    { id: "d2-13", cat: "화법조동사·동사", type: "verb", article: "", word: "wohnen", extra: "wohnt / hat gewohnt", meaning: "살다, 거주하다", example: "Wo wohnen deine Eltern?", exampleKo: "너희 부모님은 어디에 사시니?" },
    { id: "d2-14", cat: "화법조동사·동사", type: "verb", article: "", word: "schlafen", extra: "불규칙(a→ä) · du schläfst, er schläft / hat geschlafen", meaning: "자다", example: "Du bist müde — schlaf heute früh!", exampleKo: "너 피곤하잖아 — 오늘은 일찍 자!" },
    { id: "d2-15", cat: "화법조동사·동사", type: "verb", article: "", word: "nehmen", extra: "불규칙(e→imm) · du nimmst, er nimmt / hat genommen (+4격)", meaning: "고르다, 취하다, (교통수단을) 타다", example: "Nimm lieber die U-Bahn, das geht schneller!", exampleKo: "차라리 지하철을 타, 그게 더 빨라!" },
    { id: "d2-16", cat: "화법조동사·동사", type: "verb", article: "", word: "sehen", extra: "불규칙(e→ie) · du siehst, er sieht / hat gesehen (+4격)", meaning: "보다", example: "Siehst du dort meinen Schlüssel?", exampleKo: "저기에 내 열쇠 보이니?" },
    { id: "d2-17", cat: "화법조동사·동사", type: "verb", article: "", word: "finden", extra: "불규칙(과거) · findet / fand / hat gefunden (+4격)", meaning: "찾다, (~라고) 생각하다", example: "Ich finde diese Stadt wunderschön!", exampleKo: "나는 이 도시가 정말 아름답다고 생각해!" },
    { id: "d2-18", cat: "화법조동사·동사", type: "verb", article: "", word: "suchen", extra: "sucht / hat gesucht (+4격)", meaning: "찾다(탐색하다)", example: "Entschuldigung, ich suche den Bahnhof.", exampleKo: "실례지만, 기차역을 찾고 있어요." },
    { id: "d2-19", cat: "화법조동사·동사", type: "verb", article: "", word: "warten", extra: "wartet / hat gewartet (auf +4격)", meaning: "기다리다", example: "Warte bitte kurz auf mich!", exampleKo: "나 좀 잠깐만 기다려 줘!" },
    { id: "d2-20", cat: "화법조동사·동사", type: "verb", article: "", word: "öffnen", extra: "öffnet / hat geöffnet (+4격)", meaning: "열다", example: "Öffnen Sie bitte das Fenster!", exampleKo: "창문을 좀 열어 주세요!" },

    // 2. 음식 · 쇼핑 · 돈 (18)
    { id: "d2-21", cat: "음식·쇼핑", type: "noun", article: "das", word: "Essen", plural: "die Essen", meaning: "음식, 식사", example: "Das Essen hier schmeckt wirklich fantastisch!", exampleKo: "여기 음식 정말 환상적으로 맛있어요!" },
    { id: "d2-22", cat: "음식·쇼핑", type: "noun", article: "das", word: "Brot", plural: "die Brote", meaning: "빵", example: "In Deutschland gibt es sehr gutes Brot.", exampleKo: "독일에는 아주 맛있는 빵이 있다." },
    { id: "d2-23", cat: "음식·쇼핑", type: "noun", article: "das", word: "Brötchen", plural: "die Brötchen", meaning: "작은 빵(롤빵)", example: "Ich möchte zwei Brötchen mit Käse.", exampleKo: "치즈 넣은 작은 빵 두 개 주세요." },
    { id: "d2-24", cat: "음식·쇼핑", type: "noun", article: "der", word: "Käse", plural: "die Käse", meaning: "치즈", example: "Magst du lieber Käse oder Obst?", exampleKo: "치즈가 더 좋아, 아니면 과일이 더 좋아?" },
    { id: "d2-25", cat: "음식·쇼핑", type: "noun", article: "der", word: "Apfel", plural: "die Äpfel", meaning: "사과", example: "Ich kaufe drei rote Äpfel.", exampleKo: "나는 빨간 사과 세 개를 산다." },
    { id: "d2-26", cat: "음식·쇼핑", type: "noun", article: "das", word: "Obst", plural: "-", meaning: "과일 (집합명사)", example: "Wir sollen jeden Tag frisches Obst essen.", exampleKo: "우리는 매일 신선한 과일을 먹어야 한다." },
    { id: "d2-27", cat: "음식·쇼핑", type: "noun", article: "das", word: "Gemüse", plural: "-", meaning: "채소 (집합명사)", example: "Auf dem Markt ist das Gemüse sehr günstig.", exampleKo: "시장에서는 채소가 매우 저렴하다." },
    { id: "d2-28", cat: "음식·쇼핑", type: "noun", article: "der", word: "Tee", plural: "die Tees", meaning: "차(tea)", example: "Möchten Sie einen heißen Tee trinken?", exampleKo: "따뜻한 차 한 잔 드시겠어요?" },
    { id: "d2-29", cat: "음식·쇼핑", type: "noun", article: "die", word: "Milch", plural: "-", meaning: "우유", example: "Ich trinke meinen Kaffee ohne Milch.", exampleKo: "나는 커피를 우유 없이 마신다." },
    { id: "d2-30", cat: "음식·쇼핑", type: "noun", article: "das", word: "Restaurant", plural: "die Restaurants", meaning: "레스토랑, 식당", example: "Heute Abend wollen wir in ein Restaurant gehen.", exampleKo: "오늘 저녁에 우리는 식당에 가려고 한다." },
    { id: "d2-31", cat: "음식·쇼핑", type: "noun", article: "die", word: "Speisekarte", plural: "die Speisekarten", meaning: "메뉴판", example: "Können Sie mir bitte die Speisekarte bringen?", exampleKo: "메뉴판 좀 가져다주시겠어요?" },
    { id: "d2-32", cat: "음식·쇼핑", type: "noun", article: "die", word: "Rechnung", plural: "die Rechnungen", meaning: "계산서, 영수증", example: "Entschuldigung, die Rechnung bitte!", exampleKo: "실례합니다, 계산서 주세요!" },
    { id: "d2-33", cat: "음식·쇼핑", type: "noun", article: "das", word: "Geld", plural: "-", meaning: "돈", example: "Ich habe leider kein Geld dabei.", exampleKo: "유감스럽게도 지금 가진 돈이 없어요." },
    { id: "d2-34", cat: "음식·쇼핑", type: "noun", article: "der", word: "Preis", plural: "die Preise", meaning: "가격", example: "Der Preis ist wirklich fair.", exampleKo: "가격이 정말 합리적이네요." },
    { id: "d2-35", cat: "음식·쇼핑", type: "noun", article: "die", word: "Karte", plural: "die Karten", meaning: "카드, 티켓, 지도", example: "Darf ich hier mit meiner Karte bezahlen?", exampleKo: "여기서 제 카드로 결제해도 되나요?" },
    { id: "d2-36", cat: "음식·쇼핑", type: "noun", article: "der", word: "Supermarkt", plural: "die Supermärkte", meaning: "슈퍼마켓", example: "Der Supermarkt öffnet schon um sieben Uhr.", exampleKo: "그 슈퍼마켓은 벌써 7시에 문을 연다." },
    { id: "d2-37", cat: "음식·쇼핑", type: "noun", article: "das", word: "Geschäft", plural: "die Geschäfte", meaning: "가게, 상점", example: "Am Sonntag sind fast alle Geschäfte geschlossen.", exampleKo: "일요일에는 거의 모든 가게가 닫혀 있다." },
    { id: "d2-38", cat: "음식·쇼핑", type: "noun", article: "die", word: "Tasche", plural: "die Taschen", meaning: "가방, 주머니", example: "Wo ist meine Tasche? Ich kann sie nicht finden!", exampleKo: "내 가방 어디 있지? 못 찾겠어!" },

    // 3. 가족 · 이동 · 도시 (18)
    { id: "d2-39", cat: "가족·도시·교통", type: "noun", article: "die", word: "Mutter", plural: "die Mütter", meaning: "어머니", example: "Ich rufe am Abend meine Mutter an.", exampleKo: "저녁에 나는 어머니께 전화를 건다." },
    { id: "d2-40", cat: "가족·도시·교통", type: "noun", article: "der", word: "Vater", plural: "die Väter", meaning: "아버지", example: "Mein Vater kocht sehr gern.", exampleKo: "우리 아버지는 요리하는 것을 아주 좋아하신다." },
    { id: "d2-41", cat: "가족·도시·교통", type: "noun", article: "die", word: "Eltern", plural: "Pl. (복수만 사용)", meaning: "부모님", example: "Ich besuche am Wochenende meine Eltern.", exampleKo: "주말에 나는 부모님을 찾아뵌다." },
    { id: "d2-42", cat: "가족·도시·교통", type: "noun", article: "der", word: "Bruder", plural: "die Brüder", meaning: "형, 오빠, 남동생", example: "Mein Bruder wohnt jetzt in Hamburg.", exampleKo: "내 형(남동생)은 지금 함부르크에 산다." },
    { id: "d2-43", cat: "가족·도시·교통", type: "noun", article: "die", word: "Schwester", plural: "die Schwestern", meaning: "누나, 언니, 여동생", example: "Ich gebe meiner Schwester ein Buch.", exampleKo: "나는 내 여동생(누나)에게 책을 한 권 준다." },
    { id: "d2-44", cat: "가족·도시·교통", type: "noun", article: "das", word: "Kind", plural: "die Kinder", meaning: "아이", example: "Die Kinder dürfen im Park spielen.", exampleKo: "아이들은 공원에서 놀아도 된다." },
    { id: "d2-45", cat: "가족·도시·교통", type: "noun", article: "die", word: "Stadt", plural: "die Städte", meaning: "도시", example: "München ist eine sehr lebendige Stadt.", exampleKo: "뮌헨은 매우 활기찬 도시다." },
    { id: "d2-46", cat: "가족·도시·교통", type: "noun", article: "die", word: "Straße", plural: "die Straßen", meaning: "거리, 도로", example: "Gehen Sie diese Straße immer geradeaus!", exampleKo: "이 길을 따라 계속 직진하세요!" },
    { id: "d2-47", cat: "가족·도시·교통", type: "noun", article: "der", word: "Platz", plural: "die Plätze", meaning: "광장, 자리", example: "Ist der Platz neben Ihnen noch frei?", exampleKo: "당신 옆자리 아직 비어 있나요?" },
    { id: "d2-48", cat: "가족·도시·교통", type: "noun", article: "der", word: "Bahnhof", plural: "die Bahnhöfe", meaning: "기차역", example: "Wie komme ich am schnellsten zum Bahnhof?", exampleKo: "기차역에 가장 빨리 어떻게 가나요?" },
    { id: "d2-49", cat: "가족·도시·교통", type: "noun", article: "der", word: "Zug", plural: "die Züge", meaning: "기차", example: "Unser Zug fährt um zehn Uhr ab!", exampleKo: "우리 기차는 10시에 출발해!" },
    { id: "d2-50", cat: "가족·도시·교통", type: "noun", article: "der", word: "Bus", plural: "die Busse", meaning: "버스", example: "Ich warte schon zehn Minuten auf den Bus.", exampleKo: "나는 벌써 10분째 버스를 기다리고 있다." },
    { id: "d2-51", cat: "가족·도시·교통", type: "noun", article: "die", word: "U-Bahn", plural: "die U-Bahnen", meaning: "지하철", example: "Mit der U-Bahn bin ich in fünf Minuten dort.", exampleKo: "지하철을 타면 5분 만에 거기 도착해." },
    { id: "d2-52", cat: "가족·도시·교통", type: "noun", article: "das", word: "Auto", plural: "die Autos", meaning: "자동차", example: "In der Innenstadt braucht man kein Auto.", exampleKo: "도심에서는 자동차가 필요 없다." },
    { id: "d2-53", cat: "가족·도시·교통", type: "noun", article: "das", word: "Fahrrad", plural: "die Fahrräder", meaning: "자전거", example: "Viele Deutsche fahren mit dem Fahrrad zur Arbeit.", exampleKo: "많은 독일인들이 자전거를 타고 출근한다." },
    { id: "d2-54", cat: "가족·도시·교통", type: "noun", article: "der", word: "Weg", plural: "die Wege", meaning: "길, 경로", example: "Können Sie mir bitte den Weg zeigen?", exampleKo: "저에게 길을 좀 알려주시겠어요?" },
    { id: "d2-55", cat: "가족·도시·교통", type: "noun", article: "der", word: "Schlüssel", plural: "die Schlüssel", meaning: "열쇠", example: "Vergiss deinen Schlüssel nicht!", exampleKo: "네 열쇠 잊어버리지 마!" },
    { id: "d2-56", cat: "가족·도시·교통", type: "noun", article: "das", word: "Handy", plural: "die Handys", meaning: "휴대폰", example: "Hier darf man sein Handy nicht benutzen.", exampleKo: "여기서는 휴대폰을 사용하면 안 된다." },

    // 4. 필수 형용사 · 부사 · 회화 표현 (14)
    { id: "d2-57", cat: "형용사·부사", type: "adv", article: "", word: "gern", extra: "비교: lieber / am liebsten", meaning: "기꺼이, 즐겨 (~하길 좋아하다)", example: "Ich lese sehr gern deutsche Romane.", exampleKo: "나는 독일 소설 읽는 것을 아주 좋아한다." },
    { id: "d2-58", cat: "형용사·부사", type: "adj", article: "", word: "teuer", extra: "반대: billig / günstig", meaning: "비싼", example: "Das Restaurant ist gut, aber ziemlich teuer.", exampleKo: "그 식당은 좋지만 꽤 비싸다." },
    { id: "d2-59", cat: "형용사·부사", type: "adj", article: "", word: "billig", extra: "비슷: günstig (저렴한)", meaning: "싼", example: "Die Tickets sind heute überraschend billig!", exampleKo: "티켓이 오늘 놀라울 정도로 싸네!" },
    { id: "d2-60", cat: "형용사·부사", type: "adj", article: "", word: "groß", extra: "반대: klein", meaning: "큰, 키가 큰", example: "Unsere neue Wohnung ist sehr groß.", exampleKo: "우리 새 아파트는 아주 크다." },
    { id: "d2-61", cat: "형용사·부사", type: "adj", article: "", word: "klein", extra: "반대: groß", meaning: "작은", example: "Ich habe nur eine kleine Frage.", exampleKo: "아주 작은 질문 하나만 있어요." },
    { id: "d2-62", cat: "형용사·부사", type: "adj", article: "", word: "gut", extra: "비교: besser / am besten", meaning: "좋은, 잘", example: "Das ist eine wirklich gute Idee!", exampleKo: "그거 정말 좋은 아이디어다!" },
    { id: "d2-63", cat: "형용사·부사", type: "adj", article: "", word: "schlecht", extra: "반대: gut", meaning: "나쁜, 형편없는", example: "Heute ist das Wetter leider schlecht.", exampleKo: "오늘은 날씨가 유감스럽게도 안 좋다." },
    { id: "d2-64", cat: "형용사·부사", type: "adj", article: "", word: "müde", extra: "형용사", meaning: "피곤한", example: "Nach acht Stunden bin ich ein bisschen müde.", exampleKo: "8시간 공부하고 나니 조금 피곤하다." },
    { id: "d2-65", cat: "형용사·부사", type: "adj", article: "", word: "hungrig", extra: "회화: Ich habe Hunger.", meaning: "배고픈", example: "Bist du schon hungrig? Wollen wir essen?", exampleKo: "벌써 배고파? 밥 먹을까?" },
    { id: "d2-66", cat: "형용사·부사", type: "adj", article: "", word: "frei", extra: "반대: besetzt (사용 중)", meaning: "비어 있는, 자유로운", example: "Entschuldigung, ist hier noch frei?", exampleKo: "실례합니다, 여기 아직 비어 있나요?" },
    { id: "d2-67", cat: "형용사·부사", type: "adv", article: "", word: "hier", extra: "장소 부사", meaning: "여기", example: "Bleib bitte kurz hier!", exampleKo: "잠깐 여기 있어 줘!" },
    { id: "d2-68", cat: "형용사·부사", type: "adv", article: "", word: "dort", extra: "장소 부사", meaning: "저기, 거기", example: "Dort links ist schon der Supermarkt.", exampleKo: "저기 왼쪽에 벌써 슈퍼마켓이 있어요." },
    { id: "d2-69", cat: "형용사·부사", type: "adv", article: "", word: "jetzt", extra: "시간 부사", meaning: "지금", example: "Wir müssen jetzt sofort losgehen!", exampleKo: "우리 지금 당장 출발해야 해!" },
    { id: "d2-70", cat: "형용사·부사", type: "adv", article: "", word: "sofort", extra: "시간 부사", meaning: "즉시, 당장", example: "Ich komme sofort!", exampleKo: "나 지금 바로 갈게!" },

    // 5. A1 음식·음료·가족 확장 (25)
    { id: "d2-71", cat: "음식·쇼핑", type: "noun", article: "das", word: "Fleisch", plural: "-", meaning: "고기", example: "Ich esse nicht oft Fleisch, lieber Gemüse.", exampleKo: "나는 고기는 자주 먹지 않고 채소를 더 좋아한다." },
    { id: "d2-72", cat: "음식·쇼핑", type: "noun", article: "der", word: "Fisch", plural: "die Fische", meaning: "생선, 물고기", example: "In Hamburg gibt es sehr frischen Fisch.", exampleKo: "함부르크에는 아주 신선한 생선이 있다." },
    { id: "d2-73", cat: "음식·쇼핑", type: "noun", article: "das", word: "Ei", plural: "die Eier", meaning: "달걀, 알", example: "Zum Frühstück esse ich gern ein Ei.", exampleKo: "아침 식사로 나는 달걀 하나 먹는 것을 좋아한다." },
    { id: "d2-74", cat: "음식·쇼핑", type: "noun", article: "das", word: "Salz", plural: "die Salze", meaning: "소금", example: "Kannst du mir bitte das Salz geben?", exampleKo: "소금 좀 건네줄 수 있니?" },
    { id: "d2-75", cat: "음식·쇼핑", type: "noun", article: "der", word: "Zucker", plural: "-", meaning: "설탕", example: "Ich trinke meinen Tee immer ohne Zucker.", exampleKo: "나는 차를 항상 설탕 없이 마신다." },
    { id: "d2-76", cat: "음식·쇼핑", type: "noun", article: "die", word: "Butter", plural: "-", meaning: "버터", example: "Wir brauchen noch Brot und Butter.", exampleKo: "우리는 빵과 버터가 더 필요하다." },
    { id: "d2-77", cat: "음식·쇼핑", type: "noun", article: "das", word: "Öl", plural: "die Öle", meaning: "기름, 오일", example: "Für den Salat nehme ich gutes Olivenöl.", exampleKo: "샐러드에는 좋은 올리브유를 쓴다." },
    { id: "d2-78", cat: "음식·쇼핑", type: "noun", article: "die", word: "Kartoffel", plural: "die Kartoffeln", meaning: "감자", example: "Deutsche essen wirklich sehr gern Kartoffeln.", exampleKo: "독일인들은 정말 감자를 아주 좋아한다." },
    { id: "d2-79", cat: "음식·쇼핑", type: "noun", article: "der", word: "Reis", plural: "-", meaning: "쌀, 밥", example: "Zu Hause koche ich meistens Reis.", exampleKo: "집에서 나는 주로 밥을 짓는다." },
    { id: "d2-80", cat: "음식·쇼핑", type: "noun", article: "die", word: "Nudel", plural: "die Nudeln", meaning: "면, 파스타 (주로 복수)", example: "Die Kinder essen am liebsten Nudeln mit Tomatensoße.", exampleKo: "아이들은 토마토소스 파스타를 제일 좋아한다." },
    { id: "d2-81", cat: "음식·쇼핑", type: "noun", article: "die", word: "Suppe", plural: "die Suppen", meaning: "수프, 국", example: "Wenn es kalt ist, möchte ich eine heiße Suppe.", exampleKo: "추울 때는 뜨거운 수프가 먹고 싶다." },
    { id: "d2-82", cat: "음식·쇼핑", type: "noun", article: "der", word: "Salat", plural: "die Salate", meaning: "샐러드", example: "Ich nehme bitte einen kleinen Salat.", exampleKo: "작은 샐러드 하나 주세요." },
    { id: "d2-83", cat: "음식·쇼핑", type: "noun", article: "der", word: "Kuchen", plural: "die Kuchen", meaning: "케이크", example: "Am Sonntag essen wir Kaffee und Kuchen.", exampleKo: "일요일에 우리는 커피와 케이크를 먹는다." },
    { id: "d2-84", cat: "음식·쇼핑", type: "noun", article: "die", word: "Tomate", plural: "die Tomaten", meaning: "토마토", example: "Die Tomaten auf dem Markt sind rot und süß.", exampleKo: "시장의 토마토들은 빨갛고 달다." },
    { id: "d2-85", cat: "음식·쇼핑", type: "noun", article: "die", word: "Banane", plural: "die Bananen", meaning: "바나나", example: "Morgens esse ich schnell eine Banane.", exampleKo: "아침에 나는 빠르게 바나나 하나를 먹는다." },
    { id: "d2-86", cat: "음식·쇼핑", type: "noun", article: "das", word: "Bier", plural: "die Biere", meaning: "맥주", example: "Möchtest du ein Bier oder lieber einen Saft?", exampleKo: "맥주 마실래, 아니면 주스가 더 좋아?" },
    { id: "d2-87", cat: "음식·쇼핑", type: "noun", article: "der", word: "Wein", plural: "die Weine", meaning: "와인, 포도주", example: "Zum Abendessen trinken wir ein Glas Wein.", exampleKo: "저녁 식사에 우리는 와인 한 잔을 마신다." },
    { id: "d2-88", cat: "음식·쇼핑", type: "noun", article: "der", word: "Saft", plural: "die Säfte", meaning: "주스", example: "Ich hätte gern einen Apfelsaft, bitte.", exampleKo: "사과주스 한 잔 주세요." },
    { id: "d2-89", cat: "음식·쇼핑", type: "noun", article: "die", word: "Flasche", plural: "die Flaschen", meaning: "병", example: "Bring bitte eine Flasche Wasser mit!", exampleKo: "물 한 병 좀 챙겨 와!" },
    { id: "d2-90", cat: "음식·쇼핑", type: "noun", article: "das", word: "Glas", plural: "die Gläser", meaning: "유리잔, 유리", example: "Darf ich ein Glas Wasser haben?", exampleKo: "물 한 잔 받을 수 있을까요?" },
    { id: "d2-91", cat: "가족·도시·교통", type: "noun", article: "der", word: "Sohn", plural: "die Söhne", meaning: "아들", example: "Ihr Sohn geht schon in die Schule.", exampleKo: "그녀의 아들은 벌써 학교에 다닌다." },
    { id: "d2-92", cat: "가족·도시·교통", type: "noun", article: "die", word: "Tochter", plural: "die Töchter", meaning: "딸", example: "Meine Tochter lernt gerade Klavier spielen.", exampleKo: "내 딸은 지금 피아노 치는 법을 배우고 있다." },
    { id: "d2-93", cat: "가족·도시·교통", type: "noun", article: "die", word: "Oma", plural: "die Omas", meaning: "할머니 (= die Großmutter)", example: "Am Wochenende besuchen wir unsere Oma.", exampleKo: "주말에 우리는 할머니를 찾아뵙는다." },
    { id: "d2-94", cat: "가족·도시·교통", type: "noun", article: "der", word: "Opa", plural: "die Opas", meaning: "할아버지 (= der Großvater)", example: "Mein Opa erzählt immer tolle Geschichten.", exampleKo: "우리 할아버지는 항상 멋진 이야기를 들려주신다." },
    { id: "d2-95", cat: "가족·도시·교통", type: "noun", article: "das", word: "Baby", plural: "die Babys", meaning: "아기", example: "Sei bitte leise, das Baby schläft schon!", exampleKo: "아기가 벌써 자니까 조용히 해 줘!" }
  ],

  grammar: {
    notes: [
      {
        title: "1. 화법조동사 6개 (Modalverben) — 현재 변화 & 문장 괄호",
        bullets: [
          "<b>절대 규칙 1</b>: 단수 1인칭(<code>ich</code>)과 3인칭(<code>er/sie/es</code>)은 <b>형태가 100% 같고 어미(-e/-t)가 없습니다!</b>",
          "<b>절대 규칙 2 (Satzklammer)</b>: 화법조동사는 <b>2번 자리</b>, 본동사 원형(Infinitiv)은 <b>문장 맨 끝</b>에 옵니다. 예: <code>Ich <b>muss</b> heute viel <b>lernen</b>.</code>",
          "<b>의미 주의</b>: <code>nicht müssen</code> = 할 필요 없다(불필요) vs <code>nicht dürfen</code> = <b>하면 안 된다(금지!)</b>"
        ],
        table: {
          headers: ["인칭", "können (능력)", "müssen (필수)", "dürfen (허가)", "wollen (의지)", "sollen (권고)", "mögen / möchte"],
          rows: [
            ["ich", "<b>kann</b>", "<b>muss</b>", "<b>darf</b>", "<b>will</b>", "<b>soll</b>", "<b>mag</b> / möchte"],
            ["du", "kannst", "musst", "darfst", "willst", "sollst", "magst / möchtest"],
            ["er / sie / es", "<b>kann</b>", "<b>muss</b>", "<b>darf</b>", "<b>will</b>", "<b>soll</b>", "<b>mag</b> / möchte"],
            ["wir / sie / Sie", "können", "müssen", "dürfen", "wollen", "sollen", "mögen / möchten"],
            ["ihr", "könnt", "müsst", "dürft", "wollt", "sollt", "mögt / möchtet"]
          ]
        },
        tip: "회화에서 '원하다'를 공손하게 말할 때는 <code>will</code>(직설적)보다 <code>möchte</code>(~하고 싶어요)를 쓰세요! 예: <code>Ich möchte bitte einen Kaffee.</code>"
      },
      {
        title: "2. 소유관사 (Possessivartikel) — ein / kein과 어미 변화 100% 동일!",
        bullets: [
          "소유자 어간: <code>ich→mein</code>, <code>du→dein</code>, <code>er/es→sein</code>, <code>sie(그녀)→ihr</code>, <code>wir→unser</code>, <code>ihr→euer</code>, <code>sie(그들)→ihr</code>, <code>Sie→Ihr</code>",
          "어미는 <b>뒤에 오는 명사의 성·수·격</b>에 맞춰 <code>ein/kein</code>과 완전히 똑같이 붙습니다!",
          "<b>주의 (`euer`)</b>: 뒤에 어미가 붙으면 가운데 <code>e</code>가 탈락합니다! → <code>eure Tasche</code> (❌ euere), <code>euren Bruder</code>, <code>eurem Freund</code>"
        ],
        table: {
          headers: ["격 (Kasus)", "남성 (der Bruder)", "여성 (die Tasche)", "중성 (das Handy)", "복수 (die Eltern)"],
          rows: [
            ["1격 Nominativ", "mein Bruder", "mein<b>e</b> Tasche", "mein Handy", "mein<b>e</b> Eltern"],
            ["4격 Akkusativ", "mein<b>en</b> Bruder", "mein<b>e</b> Tasche", "mein Handy", "mein<b>e</b> Eltern"],
            ["3격 Dativ", "mein<b>em</b> Bruder", "mein<b>er</b> Tasche", "mein<b>em</b> Handy", "mein<b>en</b> Eltern"]
          ]
        },
        tip: "예시 체크: '그녀의 오빠(남성)를 본다' → 소유자는 그녀(<code>ihr-</code>) + 명사는 남성 4격(<code>-en</code>) = <code>Ich sehe <b>ihren</b> Bruder.</code>"
      },
      {
        title: "3. 명령형 (Imperativ) — du · ihr · Sie 3가지 형태",
        bullets: [
          "<b>Sie형 (존댓말)</b>: 동사 원형 + <code>Sie</code>! 예: <code>Sprechen Sie bitte langsam!</code> / <code>Seien Sie pünktlich!</code>",
          "<b>ihr형 (너희들)</b>: 현재형에서 <code>ihr</code>만 빼면 끝! 예: <code>Kommt schnell!</code> / <code>Lest den Text!</code>",
          "<b>du형 (친한 1명)</b>: 현재형에서 <code>-st</code>와 <code>du</code>를 제거합니다. 단, <b><code>e→i/ie</code> 변모음은 유지</b>(<code>Sprich! Lies! Nimm! Iss! Hilf!</code>), <b><code>a→ä</code> 움라우트는 탈락</b>(<code>Fahr! Schlaf!</code>)!"
        ],
        table: {
          headers: ["동사 원형", "du형 (반말)", "ihr형 (너희)", "Sie형 (존댓말)"],
          rows: [
            ["kommen (규칙)", "<b>Komm!</b>", "Kommt!", "Kommen Sie!"],
            ["warten (-t/-d 어간)", "<b>Warte!</b>", "Wartet!", "Warten Sie!"],
            ["sprechen (e→i 유지)", "<b>Sprich!</b>", "Sprecht!", "Sprechen Sie!"],
            ["lesen (e→ie 유지)", "<b>Lies!</b>", "Lest!", "Lesen Sie!"],
            ["nehmen (e→i 유지)", "<b>Nimm!</b>", "Nehmt!", "Nehmen Sie!"],
            ["fahren (ä→a 탈락!)", "<b>Fahr!</b>", "Fahrt!", "Fahren Sie!"],
            ["sein (완전 불규칙)", "<b>Sei!</b>", "Seid!", "Seien Sie!"]
          ]
        },
        tip: "부탁할 때는 문장 끝에 <code>bitte</code>나 <code>doch mal</code>을 붙이면 명령이 훨씬 부드러운 권유가 됩니다! 예: <code>Hilf mir bitte kurz!</code>"
      }
    ],
    drills: [
      { id: "g2-01", type: "choice", prompt: "Er ______ sehr gut Deutsch sprechen. (können)", options: ["könnt", "kanst", "kann", "kannen"], answer: "kann", explain: "화법조동사 er/sie/es는 ich와 동일하며 어미가 붙지 않습니다 → er kann." },
      { id: "g2-02", type: "choice", prompt: "Hier ______ man nicht rauchen! (금지: ~하면 안 된다)", options: ["muss", "darf", "will", "mag"], answer: "darf", explain: "금지(~하면 안 된다)는 nicht dürfen입니다! nicht müssen은 '할 필요 없다'입니다." },
      { id: "g2-03", type: "choice", prompt: "Der Arzt sagt, ich ______ viel Wasser trinken. (권고·지시)", options: ["soll", "kann", "darf", "mag"], answer: "soll", explain: "의사 등 타인의 권고·지시를 전달할 때는 sollen을 씁니다 (ich soll)." },
      { id: "g2-04", type: "choice", prompt: "어순이 올바른 문장을 고르세요. (나는 오늘 빵을 사야 한다)", options: ["Ich muss kaufen heute Brot.", "Ich heute muss Brot kaufen.", "Ich muss heute Brot kaufen.", "Heute ich muss Brot kaufen."], answer: "Ich muss heute Brot kaufen.", explain: "Satzklammer! 화법조동사 muss가 2번 자리, 원형 kaufen이 문장 맨 끝입니다." },
      { id: "g2-05", type: "choice", prompt: "Ich suche ______ Schlüssel. (der Schlüssel, 나의)", options: ["mein", "meine", "meinen", "meinem"], answer: "meinen", explain: "suchen + 4격, der Schlüssel은 남성 명사이므로 4격은 meinen입니다." },
      { id: "g2-06", type: "choice", prompt: "Er hilft ______ Mutter in der Küche. (die Mutter, 그의)", options: ["sein", "seine", "seinen", "seiner"], answer: "seiner", explain: "helfen + 3격, die Mutter는 여성 명사이므로 여성 3격 어미 -er → seiner." },
      { id: "g2-07", type: "choice", prompt: "Wo ist ______ Tasche? (die Tasche, 너희들의 — euer)", options: ["euer", "euere", "eure", "euren"], answer: "eure", explain: "euer에 어미 -e가 붙으면 가운데 e가 탈락해 eure가 됩니다!" },
      { id: "g2-08", type: "choice", prompt: "Sie gibt ______ Bruder das Geld. (der Bruder, 그녀의)", options: ["ihr", "ihre", "ihren", "ihrem"], answer: "ihrem", explain: "geben + 3격(사람). 소유자 그녀(ihr-) + 남성 3격(-em) = ihrem." },
      { id: "g2-09", type: "choice", prompt: "du형 명령형이 올바른 것은? (nehmen: 지하철을 타!)", options: ["Nehm die U-Bahn!", "Nimmst die U-Bahn!", "Nimm die U-Bahn!", "Nehme die U-Bahn!"], answer: "Nimm die U-Bahn!", explain: "e→i 모음변화 동사는 du형 명령형에서 변모음을 유지합니다 (du nimmst → Nimm!)." },
      { id: "g2-10", type: "choice", prompt: "du형 명령형이 올바른 것은? (fahren: 천천히 운전해!)", options: ["Fähr langsam!", "Fahr langsam!", "Fährst langsam!", "Fahrt langsam!"], answer: "Fahr langsam!", explain: "a→ä 움라우트는 du형 명령형에서 탈락합니다! (du fährst → Fahr!)." },
      { id: "g2-11", type: "input", prompt: "빈칸에 알맞은 화법조동사를 쓰세요(wollen): Wir ______ morgen nach München fahren.", answer: "wollen", explain: "wir(복수 1인칭)는 원형과 동일한 wollen입니다." },
      { id: "g2-12", type: "input", prompt: "빈칸에 알맞은 화법조동사를 쓰세요(müssen): Du ______ heute früh schlafen.", answer: "musst", explain: "müssen의 du형은 musst입니다." },
      { id: "g2-13", type: "input", prompt: "빈칸에 알맞은 화법조동사를 쓰세요(dürfen): ______ ich hier mit Karte bezahlen? (대문자 시작)", answer: "Darf", accept: ["Darf", "darf"], explain: "dürfen의 ich형은 darf입니다." },
      { id: "g2-14", type: "input", prompt: "빈칸에 알맞은 소유관사를 쓰세요: Ich besuche heute ______ Eltern. (die Eltern, 나의)", answer: "meine", explain: "복수 4격 소유관사는 meine입니다." },
      { id: "g2-15", type: "input", prompt: "빈칸에 알맞은 소유관사를 쓰세요: Wir fahren mit ______ Auto. (das Auto, 우리의 — mit + 3격)", answer: "unserem", accept: ["unserem", "unsrem"], explain: "mit + 3격, 중성(das Auto) 3격 어미 -em → unserem." },
      { id: "g2-16", type: "input", prompt: "빈칸에 알맞은 소유관사를 쓰세요: Kannst du ______ Freund helfen? (der Freund, 너의)", answer: "deinem", explain: "helfen + 3격, 남성 3격 어미 -em → deinem." },
      { id: "g2-17", type: "input", prompt: "du형 명령형을 쓰세요(sprechen): ______ bitte etwas langsamer! (대문자 시작)", answer: "Sprich", accept: ["Sprich", "sprich"], explain: "du sprichst → -st 제거, e→i 유지 → Sprich!" },
      { id: "g2-18", type: "input", prompt: "du형 명령형을 쓰세요(lesen): ______ diesen Satz laut! (대문자 시작)", answer: "Lies", accept: ["Lies", "lies"], explain: "du liest → e→ie 유지 → Lies!" },
      { id: "g2-19", type: "input", prompt: "du형 명령형을 쓰세요(sein): ______ bitte pünktlich! (대문자 시작)", answer: "Sei", accept: ["Sei", "sei"], explain: "sein의 du형 명령형은 불규칙 Sei!입니다." },
      { id: "g2-20", type: "input", prompt: "한→독 작문: 나는 카드로 결제하고 싶어요. (möchte, mit Karte, bezahlen 사용)", answer: "Ich möchte mit Karte bezahlen.", accept: ["Ich möchte mit Karte bezahlen", "Ich möchte mit Karte bezahlen.", "Ich möchte bitte mit Karte bezahlen.", "Ich möchte bitte mit Karte bezahlen"], explain: "화법조동사 möchte가 2번 자리, 원형 bezahlen이 문장 맨 끝으로 옵니다." }
    ]
  },

  readings: [
    {
      id: "r2-1",
      title: "Text 1 · Ein hektischer Samstag in München",
      level: "A1+",
      sentences: [
        { de: "Am Samstag will Lukas endlich entspannen, aber er muss noch viele Dinge erledigen!", ko: "토요일에 루카스는 드디어 쉬려고 하지만, 아직 처리해야 할 일이 아주 많다!" },
        { de: "Zuerst braucht er frisches Obst, Brot und Milch für das Wochenende.", ko: "먼저 그는 주말에 먹을 신선한 과일과 빵, 우유가 필요하다." },
        { de: "Deshalb geht er schon um acht Uhr in den Supermarkt.", ko: "그래서 그는 벌써 8시에 슈퍼마켓에 간다." },
        { de: "An der Kasse sucht er plötzlich seine Karte, aber seine Tasche ist leer!", ko: "계산대에서 그는 갑자기 카드를 찾지만, 가방이 비어 있다!" },
        { de: "Oh nein! Wo ist mein Geld? Habe ich meinen Schlüssel und meine Karte zu Hause vergessen?", ko: "아, 안 돼! 내 돈 어디 있지? 집에서 열쇠랑 카드를 깜빡했나?" },
        { de: "Zum Glück kommt gerade seine Schwester Anna vorbei.", ko: "다행히 마침 그의 여동생 안나가 지나간다." },
        { de: "Sie lacht und sagt: Kein Problem, Lukas! Ich bezahle heute dein Essen.", ko: "그녀는 웃으며 말한다: 괜찮아, 루카스! 오늘 네 음식은 내가 결제할게." },
        { de: "Aber dafür musst du heute Abend für unsere Eltern kochen!", ko: "하지만 대신 오늘 저녁에 우리 부모님을 위해 네가 요리해야 해!" },
        { de: "Lukas antwortet sofort: Abgemacht! Nimm jetzt schon mal meine Tasche, wir fahren mit der U-Bahn nach Hause!", ko: "루카스가 즉시 대답한다: 좋아, 약속해! 우선 내 가방 좀 들어, 우리 지하철 타고 집에 가자!" }
      ],
      glossary: {
        "hektischer": { base: "hektisch", meaning: "정신없는, 분주한" },
        "will": { base: "wollen (화법조동사)", meaning: "~하려고 하다, 원하다" },
        "entspannen": { base: "entspannen", meaning: "긴장을 풀다, 쉬다" },
        "erledigen": { base: "erledigen (+4격)", meaning: "(일을) 처리하다, 끝내다" },
        "Deshalb": { base: "deshalb (1번 자리 부사)", meaning: "그래서, 그러므로 (뒤에 도치!)" },
        "Kasse": { base: "die Kasse, -n", meaning: "계산대" },
        "plötzlich": { base: "plötzlich", meaning: "갑자기" },
        "leer": { base: "leer", meaning: "비어 있는" },
        "vergessen": { base: "vergessen (P.II: vergessen)", meaning: "잊어버리다, 깜빡하다" },
        "Glück": { base: "zum Glück", meaning: "다행히도!" },
        "dafür": { base: "dafür", meaning: "그 대신에, 그에 대해" },
        "Abgemacht": { base: "Abgemacht!", meaning: "약속! 합의 완료! (회화 필수)" },
        "Nimm": { base: "nehmen (du 명령형)", meaning: "들어! 받아! 취해!" }
      },
      questions: [
        { q: "Warum hat Lukas an der Kasse ein Problem?", options: ["Der Supermarkt ist schon geschlossen.", "Er hat seine Karte und sein Geld nicht in seiner Tasche.", "Er findet kein frisches Obst."], answer: 1 },
        { q: "Was muss Lukas für seine Schwester Anna machen?", options: ["Er muss ihr ein Buch kaufen.", "Er muss heute Abend für ihre Eltern kochen.", "Er muss mit dem Auto fahren."], answer: 1 },
        { q: "Wie fahren Lukas und Anna nach Hause?", options: ["Mit dem Bus", "Mit dem Fahrrad", "Mit der U-Bahn"], answer: 2 }
      ]
    },
    {
      id: "r2-2",
      title: "Text 2 · Im Restaurant und am Bahnhof (실전 대화)",
      level: "A1+",
      sentences: [
        { de: "Gast: Entschuldigung! Können Sie mir bitte die Speisekarte bringen?", ko: "손님: 실례합니다! 메뉴판 좀 가져다주시겠어요?" },
        { de: "Kellnerin: Sehr gern! Hier ist die Karte. Möchten Sie zuerst etwas trinken?", ko: "직원: 기꺼이요! 여기 메뉴판입니다. 먼저 마실 것 좀 주문하시겠어요?" },
        { de: "Gast: Ja, ich möchte bitte einen heißen Tee und ein Wasser. Und zum Essen nehme ich die Gemüsesuppe.", ko: "손님: 네, 따뜻한 차 한 잔과 물 한 잔 주세요. 그리고 식사는 채소 수프로 할게요." },
        { de: "Kellnerin: Eine gute Wahl! Ich bringe das Essen sofort.", ko: "직원: 탁월한 선택이세요! 음식 바로 가져다드릴게요." },
        { de: "Gast: Danke! Ach, darf ich später mit Karte bezahlen? Mein Zug fährt nämlich schon um 14 Uhr!", ko: "손님: 감사합니다! 아, 나중에 카드로 결제해도 되나요? 제 기차가 14시에 바로 출발하거든요!" },
        { de: "Kellnerin: Klar, kein Problem! Aber warten Sie nicht zu lange, der Bahnhof ist zehn Minuten zu Fuß entfernt.", ko: "직원: 물론이죠, 문제없어요! 하지만 너무 오래 기다리진 마세요, 기차역이 걸어서 10분 거리에 있거든요." },
        { de: "Gast: Oh, danke für den Tipp! Können Sie mir kurz den Weg erklären?", ko: "손님: 아, 꿀팁 감사해요! 길 좀 짧게 설명해 주시겠어요?" },
        { de: "Kellnerin: Gern! Gehen Sie hier rechts aus der Tür, laufen Sie diese Straße geradeaus und nehmen Sie dann die zweite Straße links. Dort sehen Sie sofort den großen Bahnhof!", ko: "직원: 네! 여기 문에서 오른쪽으로 나가셔서, 이 길을 따라 직진하시고, 두 번째 골목에서 왼쪽으로 도세요. 거기서 바로 큰 기차역이 보이실 거예요!" }
      ],
      glossary: {
        "Speisekarte": { base: "die Speisekarte, -n", meaning: "메뉴판" },
        "Gemüsesuppe": { base: "die Gemüsesuppe, -n", meaning: "채소 수프 (Gemüse + Suppe 합성어)" },
        "Wahl": { base: "die Wahl, -en", meaning: "선택 (Eine gute Wahl! 좋은 선택!)" },
        "nämlich": { base: "nämlich", meaning: "왜냐하면 ~거든요 (문장 중간 이유 설명)" },
        "entfernt": { base: "entfernt sein", meaning: "(얼마만큼) 떨어져 있다" },
        "Tipp": { base: "der Tipp, -s", meaning: "팁, 조언" },
        "erklären": { base: "erklären (+3격 +4격)", meaning: "설명하다" },
        "geradeaus": { base: "geradeaus", meaning: "곧장, 직진해서" },
        "nehmen": { base: "nehmen (Sie 명령형: nehmen Sie)", meaning: "(길/교통수단을) 선택하다, 타다" }
      },
      questions: [
        { q: "Was bestellt der Gast zum Essen?", options: ["Ein Brötchen mit Käse", "Die Gemüsesuppe", "Frisches Obst"], answer: 1 },
        { q: "Warum hat der Gast nicht so viel Zeit?", options: ["Sein Zug fährt schon um 14 Uhr.", "Er muss seine Eltern besuchen.", "Er hat einen Termin beim Arzt."], answer: 0 },
        { q: "Wie kommt der Gast zum Bahnhof?", options: ["Links raus, dann die erste Straße rechts.", "Rechts raus, geradeaus, dann die zweite Straße links.", "Mit dem Bus direkt vor dem Restaurant."], answer: 1 }
      ]
    }
  ],

  output: {
    writingPrompt: {
      title: "Day 2 작문 과제: Was ich heute machen muss und am Wochenende machen will",
      instructions: "6~8문장으로 오늘 꼭 해야 하는 일(müssen/sollen), 주말에 하고 싶은 일(wollen/möchten/können), 그리고 친구나 자신에게 보내는 응원 한마디(명령형 1개!)를 써보세요. 소유관사(mein/dein/unser 등)도 2개 이상 넣어보세요!",
      starters: [
        "Heute muss ich ... und ...",
        "Ich will in zwei Monaten ..., deshalb ...",
        "Am Wochenende möchte ich gern mit meinem Freund / meiner Familie ...",
        "Ich kann schon ..., aber ich soll noch mehr ...",
        "Vergiss nicht: ...! / Gib nicht auf, lern jeden Tag!"
      ]
    },
    speakingRoleplay: {
      title: "Day 2 회화 롤플레이 & 2분 독백",
      scenarios: [
        { name: "시나리오 1: 뮌헨 식당 주문 + 카드 결제 + 기차역 길 묻기", desc: "화법조동사(möchte/kann/darf)로 음식 주문하고 계산한 뒤, 기차역 가는 길 묻기", promptToCopy: "Day 2 회화 롤플레이 시나리오 1 (뮌헨 식당 주문 + 기차역 길 묻기) 시작하자! 네가 식당 직원 역할로 먼저 독일어로 인사하고 자리 안내해 줘." },
        { name: "시나리오 2: 나의 목표와 규칙 2분 독백 (Monolog)", desc: "타이머를 켜고 내가 60일간 해야 할 것(müssen), 하고 싶은 것(wollen), 하면 안 되는 것(nicht dürfen)을 독일어로 2분간 말하기", promptToCopy: "Day 2 '60일 동안 해야 할 것/하면 안 되는 것' 2분 독백을 연습했어. 내가 말한 문장을 보낼 테니 화법조동사 어순과 소유관사를 중심으로 교정해 줘!" }
      ]
    }
  }
};
