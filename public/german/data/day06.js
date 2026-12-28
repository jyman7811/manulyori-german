window.DEUTSCH_DAYS = window.DEUTSCH_DAYS || {};

window.DEUTSCH_DAYS[6] = {
  day: 6,
  phase: "A1",
  title: "Day 6 · 실전 회화 문법(es gibt · 시각/날짜 · 정중 요청) & 일상 롤플레이 3종",
  summary: "독일 현지 생활에서 매일 부딪히는 쇼핑·호텔 체크인·길 찾기·예약 변경을 위해 es gibt(+4격), 비공식 시각·서수 날짜 읽기, 3격 회화 동사 4인방, 그리고 초정중 표현(Ich hätte gern / Könnten Sie...)을 완성합니다.",
  checklist: [
    "Block 1: 누적 SRS 복습(40분) + Day 6 의류·방향·호텔·직장·생활 동사 70단어 암기(80분)",
    "Block 2: es gibt · 시각/날짜 서수 · 3격 회화 동사 · 정중 요청 정리 + 드릴 20문제",
    "Block 3: 실전 상황 대화 3편(옷가게 · 호텔 프런트 · 길 찾기/일정 변경) 정독 & V4 감정 쉐도잉",
    "Block 4: 호텔 예약 이메일(Goethe A1 실전형) 작문 + 일상 롤플레이 3종 연속 격파"
  ],

  vocab: [
    // 1. 옷 · 색깔 · 쇼핑 (18)
    { id: "d6-01", cat: "의류·색상·쇼핑", type: "noun", article: "die", word: "Kleidung", plural: "-", meaning: "옷, 의류 (집합명사)", example: "Wo kann ich hier warme Winterkleidung kaufen?", exampleKo: "여기서 따뜻한 겨울옷을 어디서 살 수 있나요?" },
    { id: "d6-02", cat: "의류·색상·쇼핑", type: "noun", article: "die", word: "Jacke", plural: "die Jacken", meaning: "재킷, 점퍼", example: "Diese blaue Jacke gefällt mir sehr gut!", exampleKo: "이 파란 재킷이 아주 마음에 들어요!" },
    { id: "d6-03", cat: "의류·색상·쇼핑", type: "noun", article: "die", word: "Hose", plural: "die Hosen", meaning: "바지", example: "Die Hose ist leider zu klein. Haben Sie Größe L?", exampleKo: "바지가 아쉽게도 너무 작네요. L 사이즈 있나요?" },
    { id: "d6-04", cat: "의류·색상·쇼핑", type: "noun", article: "das", word: "Hemd", plural: "die Hemden", meaning: "셔츠", example: "Im Büro trägt er fast immer ein weißes Hemd.", exampleKo: "사무실에서 그는 거의 항상 흰 셔츠를 입는다." },
    { id: "d6-05", cat: "의류·색상·쇼핑", type: "noun", article: "der", word: "Pullover", plural: "die Pullover", meaning: "스웨터, 니트", example: "Der warme Pullover passt dir perfekt!", exampleKo: "그 따뜻한 스웨터가 너한테 완벽하게 맞는다!" },
    { id: "d6-06", cat: "의류·색상·쇼핑", type: "noun", article: "das", word: "Kleid", plural: "die Kleider", meaning: "원피스, 드레스", example: "Zur Party trägt sie ein elegantes rotes Kleid.", exampleKo: "파티에 그녀는 우아한 빨간 드레스를 입는다." },
    { id: "d6-07", cat: "의류·색상·쇼핑", type: "noun", article: "der", word: "Mantel", plural: "die Mäntel", meaning: "코트, 외투", example: "Was kostet dieser schwarze Mantel dort?", exampleKo: "저기 있는 이 검은 코트는 얼마인가요?" },
    { id: "d6-08", cat: "의류·색상·쇼핑", type: "noun", article: "der", word: "Schuh", plural: "die Schuhe", meaning: "신발, 구두", example: "Diese Schuhe sind super bequem zum Wandern.", exampleKo: "이 신발은 하이킹하기에 정말 편하다." },
    { id: "d6-09", cat: "의류·색상·쇼핑", type: "noun", article: "die", word: "Größe", plural: "die Größen", meaning: "사이즈, 크기", example: "Welche Größe tragen Sie normalerweise?", exampleKo: "보통 어떤 사이즈를 입으시나요?" },
    { id: "d6-10", cat: "의류·색상·쇼핑", type: "noun", article: "die", word: "Farbe", plural: "die Farben", meaning: "색깔", example: "Gibt es den Pullover auch in einer anderen Farbe?", exampleKo: "이 스웨터 다른 색깔로도 있나요?" },
    { id: "d6-11", cat: "의류·색상·쇼핑", type: "adj", article: "", word: "schwarz", extra: "색상 형용사", meaning: "검은색의", example: "Ich trinke meinen Kaffee immer schwarz.", exampleKo: "나는 커피를 항상 블랙으로 마신다." },
    { id: "d6-12", cat: "의류·색상·쇼핑", type: "adj", article: "", word: "weiß", extra: "색상 형용사", meaning: "흰색의", example: "Die Wände in meinem Zimmer sind ganz weiß.", exampleKo: "내 방 벽은 온통 흰색이다." },
    { id: "d6-13", cat: "의류·색상·쇼핑", type: "adj", article: "", word: "rot", extra: "색상 형용사", meaning: "빨간색의", example: "An der roten Ampel musst du stehen bleiben!", exampleKo: "빨간 신호등에서는 멈춰 서야 해!" },
    { id: "d6-14", cat: "의류·색상·쇼핑", type: "adj", article: "", word: "blau", extra: "색상 형용사", meaning: "파란색의", example: "Heute ist der Himmel strahlend blau.", exampleKo: "오늘 하늘이 눈부시게 파랗다." },
    { id: "d6-15", cat: "의류·색상·쇼핑", type: "adj", article: "", word: "grün", extra: "색상 형용사", meaning: "초록색의", example: "In Berlin gibt es sehr viele grüne Parks.", exampleKo: "베를린에는 푸른 공원이 아주 많다." },
    { id: "d6-16", cat: "의류·색상·쇼핑", type: "adj", article: "", word: "gelb", extra: "색상 형용사", meaning: "노란색의", example: "Die Postautos in Deutschland sind gelb.", exampleKo: "독일의 우체국 차들은 노란색이다." },
    { id: "d6-17", cat: "의류·색상·쇼핑", type: "adj", article: "", word: "günstig", extra: "반대: teuer", meaning: "저렴한, 가성비 좋은", example: "Im Angebot ist die Jacke heute besonders günstig.", exampleKo: "할인 행사 중이라 그 재킷은 오늘 특히 저렴하다." },
    { id: "d6-18", cat: "의류·색상·쇼핑", type: "adj", article: "", word: "kostenlos", extra: "비슷: gratis", meaning: "무료의", example: "Ist das WLAN hier im Hotel kostenlos?", exampleKo: "여기 호텔 와이파이는 무료인가요?" },

    // 2. 방향 · 도시 시설 · 호텔 · 서류 (18)
    { id: "d6-19", cat: "방향·호텔·서류", type: "adv", article: "", word: "links", extra: "반대: rechts", meaning: "왼쪽으로, 왼쪽에", example: "Biegen Sie an der nächsten Straße links ab!", exampleKo: "다음 길에서 왼쪽으로 꺾으세요!" },
    { id: "d6-20", cat: "방향·호텔·서류", type: "adv", article: "", word: "rechts", extra: "반대: links", meaning: "오른쪽으로, 오른쪽에", example: "Die Apotheke liegt direkt rechts neben der Bank.", exampleKo: "약국은 은행 바로 오른쪽 옆에 있습니다." },
    { id: "d6-21", cat: "방향·호텔·서류", type: "adv", article: "", word: "geradeaus", extra: "방향 부사", meaning: "곧장, 직진해서", example: "Gehen Sie etwa zweihundert Meter immer geradeaus.", exampleKo: "약 200미터 정도 계속 직진하세요." },
    { id: "d6-22", cat: "방향·호텔·서류", type: "noun", article: "die", word: "Ecke", plural: "die Ecken", meaning: "모퉁이, 코너 (um die Ecke: 바로 근처에)", example: "Ein guter Bäcker ist gleich hier um die Ecke.", exampleKo: "좋은 빵집이 바로 여기 코너 돌면 있어요." },
    { id: "d6-23", cat: "방향·호텔·서류", type: "noun", article: "die", word: "Ampel", plural: "die Ampeln", meaning: "신호등", example: "Gehen Sie an der zweiten Ampel nach rechts.", exampleKo: "두 번째 신호등에서 오른쪽으로 가세요." },
    { id: "d6-24", cat: "방향·호텔·서류", type: "noun", article: "die", word: "Kreuzung", plural: "die Kreuzungen", meaning: "교차로, 사거리", example: "An der großen Kreuzung gibt es viel Verkehr.", exampleKo: "큰 사거리에는 교통량이 많다." },
    { id: "d6-25", cat: "방향·호텔·서류", type: "noun", article: "die", word: "Haltestelle", plural: "die Haltestellen", meaning: "(버스·트램) 정류장", example: "Wo ist bitte die nächste Bushaltestelle?", exampleKo: "가장 가까운 버스 정류장이 어디인가요?" },
    { id: "d6-26", cat: "방향·호텔·서류", type: "noun", article: "der", word: "Flughafen", plural: "die Flughäfen", meaning: "공항", example: "Die S-Bahn fährt direkt zum Flughafen.", exampleKo: "S-Bahn(광역전철)이 공항까지 바로 간다." },
    { id: "d6-27", cat: "방향·호텔·서류", type: "noun", article: "die", word: "Rezeption", plural: "die Rezeptionen", meaning: "(호텔) 프런트, 접수처", example: "Bitte geben Sie den Schlüssel an der Rezeption ab.", exampleKo: "열쇠는 프런트에 반납해 주세요." },
    { id: "d6-28", cat: "방향·호텔·서류", type: "noun", article: "die", word: "Reservierung", plural: "die Reservierungen", meaning: "예약", example: "Guten Tag, ich habe eine Reservierung auf den Namen Park.", exampleKo: "안녕하세요, 박(Park)이라는 이름으로 예약했습니다." },
    { id: "d6-29", cat: "방향·호텔·서류", type: "noun", article: "das", word: "Frühstück", plural: "die Frühstücke", meaning: "아침 식사", example: "Ab wann gibt es morgen Frühstück?", exampleKo: "내일 아침 식사는 몇 시부터 나오나요?" },
    { id: "d6-30", cat: "방향·호텔·서류", type: "noun", article: "der", word: "Aufzug", plural: "die Aufzüge", meaning: "엘리베이터", example: "Der Aufzug ist leider kaputt, nehmen Sie die Treppe.", exampleKo: "엘리베이터가 고장 났으니 계단을 이용하세요." },
    { id: "d6-31", cat: "방향·호텔·서류", type: "noun", article: "die", word: "Treppe", plural: "die Treppen", meaning: "계단", example: "Die Treppe zum zweiten Stock ist dort links.", exampleKo: "3층(독일식 2층)으로 가는 계단은 저기 왼쪽에 있습니다." },
    { id: "d6-32", cat: "방향·호텔·서류", type: "noun", article: "der", word: "Stock", plural: "단수 사용 (im 1. Stock = 한국 2층!)", meaning: "층 (⚠️ Erdgeschoss=1층, 1. Stock=2층)", example: "Ihr Zimmer liegt im dritten Stock.", exampleKo: "손님 객실은 (독일식) 3층[한국식 4층]에 있습니다." },
    { id: "d6-33", cat: "방향·호텔·서류", type: "noun", article: "der", word: "Ausweis", plural: "die Ausweise", meaning: "신분증", example: "Darf ich bitte kurz Ihren Ausweis sehen?", exampleKo: "잠시 신분증 좀 볼 수 있을까요?" },
    { id: "d6-34", cat: "방향·호텔·서류", type: "noun", article: "der", word: "Pass", plural: "die Pässe", meaning: "여권 (= der Reisepass)", example: "Vor der Reise musst du deinen Pass kontrollieren.", exampleKo: "여행 전에 여권을 확인해야 한다." },
    { id: "d6-35", cat: "방향·호텔·서류", type: "noun", article: "das", word: "Formular", plural: "die Formulare", meaning: "양식, 신청서", example: "Füllen Sie bitte zuerst dieses Formular aus.", exampleKo: "먼저 이 신청서를 작성해 주세요." },
    { id: "d6-36", cat: "방향·호텔·서류", type: "noun", article: "die", word: "Unterschrift", plural: "die Unterschriften", meaning: "서명", example: "Hier unten fehlt noch Ihre Unterschrift.", exampleKo: "여기 아래에 아직 고객님 서명이 빠졌습니다." },

    // 3. 직장 · 디지털 · 사람 (16)
    { id: "d6-37", cat: "직장·디지털·사람", type: "noun", article: "das", word: "Büro", plural: "die Büros", meaning: "사무실", example: "Am Mittwoch arbeite ich nicht im Büro, sondern zu Hause.", exampleKo: "수요일에 나는 사무실이 아니라 집에서 일한다." },
    { id: "d6-38", cat: "직장·디지털·사람", type: "noun", article: "die", word: "Firma", plural: "die Firmen", meaning: "회사, 기업", example: "Bei welcher Firma arbeiten Sie zurzeit?", exampleKo: "현재 어느 회사에서 일하고 계신가요?" },
    { id: "d6-39", cat: "직장·디지털·사람", type: "noun", article: "der", word: "Beruf", plural: "die Berufe", meaning: "직업 (Was sind Sie von Beruf?)", example: "Was bist du eigentlich von Beruf?", exampleKo: "실은 너 직업이 뭐야?" },
    { id: "d6-40", cat: "직장·디지털·사람", type: "noun", article: "der", word: "Chef", plural: "die Chefs (여: die Chefin)", meaning: "상사, 사장", example: "Unser neuer Chef ist sehr offen und hilfsbereit.", exampleKo: "우리 새 상사는 매우 개방적이고 잘 도와준다." },
    { id: "d6-41", cat: "직장·디지털·사람", type: "noun", article: "der", word: "Kollege", plural: "die Kollegen (4·3격 -n! 여: die Kollegin)", meaning: "직장 동료", example: "Ich frage meinen Kollegen um Rat.", exampleKo: "나는 직장 동료에게 조언을 구한다." },
    { id: "d6-42", cat: "직장·디지털·사람", type: "noun", article: "der", word: "Kunde", plural: "die Kunden (4·3격 -n! 여: die Kundin)", meaning: "고객, 손님", example: "Heute Nachmittag habe ich ein Gespräch mit einem Kunden.", exampleKo: "오늘 오후에 고객과 미팅이 있다." },
    { id: "d6-43", cat: "직장·디지털·사람", type: "noun", article: "der", word: "Lehrer", plural: "die Lehrer (여: die Lehrerin)", meaning: "교사, 선생님", example: "Unser Deutschlehrer spricht immer sehr deutlich.", exampleKo: "우리 독일어 선생님은 항상 매우 또렷하게 말씀하신다." },
    { id: "d6-44", cat: "직장·디지털·사람", type: "noun", article: "der", word: "Student", plural: "die Studenten (4·3격 -en! 여: die Studentin)", meaning: "대학생", example: "Für Studenten gibt es hier zwanzig Prozent Rabatt.", exampleKo: "대학생에게는 여기서 20퍼센트 할인이 있다." },
    { id: "d6-45", cat: "직장·디지털·사람", type: "noun", article: "der", word: "Nachbar", plural: "die Nachbarn (여: die Nachbarin)", meaning: "이웃", example: "Mein Nachbar nimmt oft Pakete für mich an.", exampleKo: "내 이웃은 자주 나를 대신해 택배를 받아준다." },
    { id: "d6-46", cat: "직장·디지털·사람", type: "noun", article: "der", word: "Computer", plural: "die Computer", meaning: "컴퓨터", example: "Mein Computer funktioniert seit heute Morgen nicht mehr!", exampleKo: "내 컴퓨터가 오늘 아침부터 더 이상 작동하지 않아!" },
    { id: "d6-47", cat: "직장·디지털·사람", type: "noun", article: "das", word: "Internet", plural: "-", meaning: "인터넷 (im Internet)", example: "Ich habe das Ticket günstig im Internet gebucht.", exampleKo: "나는 인터넷에서 표를 저렴하게 예매했다." },
    { id: "d6-48", cat: "직장·디지털·사람", type: "noun", article: "die", word: "E-Mail", plural: "die E-Mails", meaning: "이메일", example: "Könnten Sie mir bitte eine kurze E-Mail schreiben?", exampleKo: "저에게 짧은 이메일 한 통 보내주시겠어요?" },
    { id: "d6-49", cat: "직장·디지털·사람", type: "noun", article: "das", word: "Passwort", plural: "die Passwörter", meaning: "비밀번호", example: "Wie lautet bitte das Passwort für das WLAN?", exampleKo: "와이파이 비밀번호가 어떻게 되나요?" },
    { id: "d6-50", cat: "직장·디지털·사람", type: "noun", article: "die", word: "Nummer", plural: "die Nummern", meaning: "번호", example: "Haben Sie meine neue Handynummer schon?", exampleKo: "제 새 휴대폰 번호 벌써 가지고 계신가요?" },
    { id: "d6-51", cat: "직장·디지털·사람", type: "noun", article: "die", word: "Adresse", plural: "die Adressen", meaning: "주소", example: "Schreiben Sie bitte Ihre genaue Adresse auf.", exampleKo: "정확한 주소를 적어 주세요." },
    { id: "d6-52", cat: "직장·디지털·사람", type: "noun", article: "der", word: "Name", plural: "die Namen (Vorname 이름 / Nachname 성)", meaning: "이름, 성명", example: "Könnten Sie Ihren Namen bitte buchstabieren?", exampleKo: "성함 철자를 좀 불러주시겠어요?" },

    // 4. 실전 생활·회화 동사 (18)
    { id: "d6-53", cat: "실전 생활 동사", type: "verb", article: "", word: "passen", extra: "passt / hat gepasst (+3격!)", meaning: "(사이즈·시간이) 맞다, 어울리다", example: "Passt Ihnen der Termin am Donnerstag um zehn Uhr?", exampleKo: "목요일 10시 약속 시간 괜찮으신가요?" },
    { id: "d6-54", cat: "실전 생활 동사", type: "verb", article: "", word: "gehören", extra: "gehört / hat gehört (비분리, +3격!)", meaning: "~의 소유이다", example: "Wem gehört diese schwarze Tasche hier?", exampleKo: "여기 이 검은 가방 누구 건가요?" },
    { id: "d6-55", cat: "실전 생활 동사", type: "verb", article: "", word: "schmecken", extra: "schmeckt / hat geschmeckt (+3격!)", meaning: "맛이 나다, 입맛에 맞다", example: "Wie schmeckt Ihnen die Suppe?", exampleKo: "수프 맛이 어떠신가요?" },
    { id: "d6-56", cat: "실전 생활 동사", type: "verb", article: "", word: "danken", extra: "dankt / hat gedankt (+3격!)", meaning: "감사하다", example: "Ich danke Ihnen herzlich für Ihre schnelle Hilfe!", exampleKo: "빠른 도움에 진심으로 감사드립니다!" },
    { id: "d6-57", cat: "실전 생활 동사", type: "verb", article: "", word: "kosten", extra: "kostet / hat gekostet", meaning: "(가격이) ~이다", example: "Wie viel kostet eine Nacht mit Frühstück?", exampleKo: "조식 포함 1박에 얼마인가요?" },
    { id: "d6-58", cat: "실전 생활 동사", type: "verb", article: "", word: "bestellen", extra: "bestellt / hat bestellt (비분리, +4격)", meaning: "주문하다", example: "Haben Sie schon bestellt?", exampleKo: "벌써 주문하셨나요?" },
    { id: "d6-59", cat: "실전 생활 동사", type: "verb", article: "", word: "reservieren", extra: "reserviert / hat reserviert (-ieren, +4격)", meaning: "예약하다", example: "Ich möchte gern einen Tisch für vier Personen reservieren.", exampleKo: "4인 테이블 하나를 예약하고 싶습니다." },
    { id: "d6-60", cat: "실전 생활 동사", type: "verb", article: "", word: "anprobieren", extra: "probiert an / hat anprobiert (분리, +4격)", meaning: "(옷·신발을) 입어/신어 보다", example: "Wo kann ich diesen Mantel bitte anprobieren?", exampleKo: "이 코트를 어디서 입어볼 수 있나요?" },
    { id: "d6-61", cat: "실전 생활 동사", type: "verb", article: "", word: "umtauschen", extra: "tauscht um / hat umgetauscht (분리, +4격)", meaning: "교환하다", example: "Kann ich die Hose gegen eine größere Größe umtauschen?", exampleKo: "이 바지를 더 큰 사이즈로 교환할 수 있을까요?" },
    { id: "d6-62", cat: "실전 생활 동사", type: "verb", article: "", word: "ausfüllen", extra: "füllt aus / hat ausgefüllt (분리, +4격)", meaning: "(서류·칸을) 기입하다, 작성하다", example: "Ich habe das Formular schon komplett ausgefüllt.", exampleKo: "나는 신청서를 이미 전부 작성했다." },
    { id: "d6-63", cat: "실전 생활 동사", type: "verb", article: "", word: "unterschreiben", extra: "unterschreibt / hat unterschrieben (비분리!)", meaning: "서명하다", example: "Unterschreiben Sie bitte hier unten rechts!", exampleKo: "여기 오른쪽 아래에 서명해 주세요!" },
    { id: "d6-64", cat: "실전 생활 동사", type: "verb", article: "", word: "anmelden", extra: "meldet an / hat angemeldet (분리)", meaning: "등록하다, 신청하다 (전입신고하다)", example: "Ich möchte mich für den B2-Kurs anmelden.", exampleKo: "저는 B2 강좌에 등록하고 싶습니다." },
    { id: "d6-65", cat: "실전 생활 동사", type: "verb", article: "", word: "buchstabieren", extra: "buchstabiert / hat buchstabiert (-ieren)", meaning: "철자를 한 글자씩 말하다", example: "Wie schreibt man das? Könnten Sie das buchstabieren?", exampleKo: "어떻게 쓰나요? 철자를 불러주시겠어요?" },
    { id: "d6-66", cat: "실전 생활 동사", type: "verb", article: "", word: "wiederholen", extra: "wiederholt / hat wiederholt (비분리! +4격)", meaning: "다시 말하다, 반복하다, 복습하다", example: "Entschuldigung, könnten Sie den Satz bitte wiederholen?", exampleKo: "실례지만, 그 문장을 다시 한번 말씀해 주시겠어요?" },
    { id: "d6-67", cat: "실전 생활 동사", type: "verb", article: "", word: "funktionieren", extra: "funktioniert / hat funktioniert (-ieren)", meaning: "작동하다, 잘 되다", example: "Die Heizung in meinem Zimmer funktioniert leider nicht.", exampleKo: "제 방 난방기가 아쉽게도 작동하지 않습니다." },
    { id: "d6-68", cat: "실전 생활 동사", type: "verb", article: "", word: "reparieren", extra: "repariert / hat repariert (-ieren, +4격)", meaning: "수리하다, 고치다", example: "Wann können Sie mein Fahrrad reparieren?", exampleKo: "제 자전거를 언제 수리해 주실 수 있나요?" },
    { id: "d6-69", cat: "실전 생활 동사", type: "verb", article: "", word: "frühstücken", extra: "frühstückt / hat gefrühstückt (비분리!)", meaning: "아침 식사를 하다", example: "Im Hotel haben wir um acht Uhr gemütlich gefrühstückt.", exampleKo: "호텔에서 우리는 8시에 여유롭게 아침을 먹었다." },
    { id: "d6-70", cat: "실전 생활 동사", type: "verb", article: "", word: "übernachten", extra: "übernachtet / hat übernachtet (비분리!)", meaning: "숙박하다, 하룻밤 묵다", example: "Wir haben zwei Nächte in einem Hotel am Meer übernachtet.", exampleKo: "우리는 바닷가 호텔에서 2박을 묵었다." },

    // 4. A1 생활용품·직장·쇼핑·소통 확장 (25)
    { id: "d6-71", cat: "생활·직장·쇼핑", type: "noun", article: "die", word: "Brille", plural: "die Brillen", meaning: "안경", example: "Ohne meine Brille kann ich den Text nicht lesen.", exampleKo: "안경 없이는 그 글을 읽을 수 없다." },
    { id: "d6-72", cat: "생활·직장·쇼핑", type: "noun", article: "der", word: "Regenschirm", plural: "die Regenschirme", meaning: "우산", example: "Es regnet! Hast du einen Regenschirm dabei?", exampleKo: "비 와! 우산 챙겨 왔니?" },
    { id: "d6-73", cat: "생활·직장·쇼핑", type: "noun", article: "das", word: "Handtuch", plural: "die Handtücher", meaning: "수건, 타월", example: "Im Hotel liegen frische Handtücher im Bad.", exampleKo: "호텔 욕실에는 깨끗한 수건이 놓여 있다." },
    { id: "d6-74", cat: "생활·직장·쇼핑", type: "noun", article: "die", word: "Seife", plural: "die Seifen", meaning: "비누", example: "Wir brauchen noch Seife aus dem Supermarkt.", exampleKo: "슈퍼마켓에서 비누도 사야 한다." },
    { id: "d6-75", cat: "생활·직장·쇼핑", type: "noun", article: "der", word: "Kugelschreiber", plural: "die Kugelschreiber", meaning: "볼펜 (줄임: der Kuli)", example: "Haben Sie bitte einen Kugelschreiber für die Unterschrift?", exampleKo: "서명할 볼펜 하나 있을까요?" },
    { id: "d6-76", cat: "생활·직장·쇼핑", type: "noun", article: "der", word: "Drucker", plural: "die Drucker", meaning: "프린터", example: "Der Drucker im Büro funktioniert heute leider nicht.", exampleKo: "사무실 프린터가 오늘 아쉽게도 작동하지 않는다." },
    { id: "d6-77", cat: "생활·직장·쇼핑", type: "noun", article: "das", word: "Telefon", plural: "die Telefone", meaning: "전화기, 전화", example: "Entschuldigung, das Telefon klingelt gerade!", exampleKo: "죄송합니다, 지금 전화가 울리네요!" },
    { id: "d6-78", cat: "생활·직장·쇼핑", type: "noun", article: "der", word: "Anruf", plural: "die Anrufe", meaning: "전화(통화), 연락", example: "Vielen Dank für Ihren schnellen Anruf!", exampleKo: "빠르게 전화 주셔서 정말 감사합니다!" },
    { id: "d6-79", cat: "생활·직장·쇼핑", type: "noun", article: "die", word: "Information", plural: "die Informationen", meaning: "정보, 안내 (줄임: die Info)", example: "Wo bekomme ich Informationen über den Zug?", exampleKo: "기차에 대한 정보는 어디서 얻을 수 있나요?" },
    { id: "d6-80", cat: "생활·직장·쇼핑", type: "noun", article: "die", word: "Hilfe", plural: "die Hilfen", meaning: "도움", example: "Vielen Dank für deine große Hilfe!", exampleKo: "크게 도와줘서 정말 고마워!" },
    { id: "d6-81", cat: "생활·직장·쇼핑", type: "noun", article: "die", word: "Kasse", plural: "die Kassen", meaning: "계산대, 매표소", example: "An der Kasse müssen wir kurz warten.", exampleKo: "계산대에서 우리는 잠깐 기다려야 한다." },
    { id: "d6-82", cat: "생활·직장·쇼핑", type: "noun", article: "das", word: "Angebot", plural: "die Angebote", meaning: "특가, 제안, 상품", example: "Diese Jacke ist heute im Angebot!", exampleKo: "이 재킷 오늘 할인 행사 중이에요!" },
    { id: "d6-83", cat: "생활·직장·쇼핑", type: "noun", article: "die", word: "Quittung", plural: "die Quittungen", meaning: "영수증 (교환·환불용)", example: "Bewahren Sie die Quittung bitte für den Umtausch auf.", exampleKo: "교환을 위해 영수증을 꼭 보관해 주세요." },
    { id: "d6-84", cat: "생활·직장·쇼핑", type: "noun", article: "das", word: "Konto", plural: "die Konten", meaning: "은행 계좌, 계정", example: "In Deutschland brauche ich zuerst ein Bankkonto.", exampleKo: "독일에서는 먼저 은행 계좌가 필요하다." },
    { id: "d6-85", cat: "생활·직장·쇼핑", type: "noun", article: "das", word: "Bargeld", plural: "-", meaning: "현금", example: "In kleinen Cafés braucht man in Deutschland oft Bargeld.", exampleKo: "독일의 작은 카페에서는 자주 현금이 필요하다." },
    { id: "d6-86", cat: "생활·직장·쇼핑", type: "noun", article: "der", word: "Job", plural: "die Jobs", meaning: "일자리, 아르바이트, 직장", example: "Mein neuer Job in der Firma macht mir viel Spaß.", exampleKo: "회사의 새 일이 아주 재미있다." },
    { id: "d6-87", cat: "생활·직장·쇼핑", type: "noun", article: "das", word: "Praktikum", plural: "die Praktika", meaning: "인턴십, 실습", example: "Im Sommer macht meine Schwester ein Praktikum in Berlin.", exampleKo: "여름에 내 여동생은 베를린에서 인턴십을 한다." },
    { id: "d6-88", cat: "실전 생활 동사", type: "verb", article: "", word: "verdienen", extra: "verdient / hat verdient (비분리, +4격)", meaning: "(돈을) 벌다, (~할) 가치가 있다", example: "In diesem Beruf verdient man ganz gut.", exampleKo: "이 직업은 수입이 꽤 괜찮다." },
    { id: "d6-89", cat: "실전 생활 동사", type: "verb", article: "", word: "benutzen", extra: "benutzt / hat benutzt (비분리, +4격)", meaning: "사용하다, 이용하다", example: "Darf ich hier kurz das WLAN benutzen?", exampleKo: "여기서 잠깐 와이파이를 써도 될까요?" },
    { id: "d6-90", cat: "실전 생활 동사", type: "verb", article: "", word: "drucken", extra: "druckt / hat gedruckt (+4격)", meaning: "인쇄하다, 출력하다", example: "Kannst du bitte das Formular zweimal drucken?", exampleKo: "그 서식 두 장만 출력해 줄 수 있니?" },
    { id: "d6-91", cat: "실전 생활 동사", type: "verb", article: "", word: "senden", extra: "sendet / hat gesendet (+3격 +4격)", meaning: "보내다, 전송하다", example: "Ich sende Ihnen die Dokumente heute per E-Mail.", exampleKo: "오늘 이메일로 서류를 보내 드리겠습니다." },
    { id: "d6-92", cat: "실전 생활 동사", type: "verb", article: "", word: "empfehlen", extra: "불규칙(e→ie, 비분리) · du empfiehlst, er empfiehlt / hat empfohlen (+3격 +4격)", meaning: "추천하다", example: "Welches Gericht können Sie mir heute empfehlen?", exampleKo: "오늘 어떤 요리를 추천해 주실 수 있나요?" },
    { id: "d6-93", cat: "생활·직장·쇼핑", type: "adj", article: "", word: "braun", extra: "색깔 형용사", meaning: "갈색의", example: "Die braunen Schuhe passen perfekt zu der Hose.", exampleKo: "그 갈색 구두는 바지와 완벽하게 어울린다." },
    { id: "d6-94", cat: "생활·직장·쇼핑", type: "adj", article: "", word: "grau", extra: "색깔 형용사", meaning: "회색의", example: "Im November ist der Himmel oft grau.", exampleKo: "11월에는 하늘이 자주 잿빛(회색)이다." },
    { id: "d6-95", cat: "생활·직장·쇼핑", type: "adj", article: "", word: "geöffnet", extra: "반대: geschlossen", meaning: "열려 있는, 영업 중인", example: "Die Bäckerei ist schon ab sechs Uhr geöffnet.", exampleKo: "빵집은 벌써 아침 6시부터 영업한다." }
  ],

  grammar: {
    notes: [
      {
        title: "1. '~이 있다' 구문: es gibt + 무조건 4격(Akkusativ)!",
        bullets: [
          "어느 장소·도시에 무엇이 존재한다고 말할 때 <b><code>es gibt + 4격</code></b>을 씁니다.",
          "뒤에 오는 명사가 단수이든 복수이든 <b>동사는 언제나 단수 <code>es gibt</code></b> 고정입니다! (❌ es geben)",
          "특히 <b>남성 단수 명사</b>가 올 때 <code>ein/kein</code>이 아니라 반드시 <b><code>einen / keinen</code></b>이 되는 점에 주의하세요!<br>예: <code>Hier gibt es <b>einen</b> Supermarkt, aber <b>keinen</b> Bahnhof.</code>"
        ]
      },
      {
        title: "2. 현지 시각 읽기(비공식) & 서수 날짜(am -ten / -sten)",
        table: {
          headers: ["구분", "핵심 공식", "실전 예시"],
          rows: [
            ["비공식 시각<br>(회화 필수!)", "• <b>Viertel nach 8</b> = 8시 15분<br>• <b>halb 9</b> = <b>8시 30분!</b> (9시 반 아님!)<br>• <b>Viertel vor 9</b> = 8시 45분<br>• <b>kurz vor / nach 9</b> = 9시 직전/직후", "8:25 = <code>fünf vor halb neun</code> (8시 반 5분 전)<br>8:35 = <code>fünf nach halb neun</code> (8시 반 5분 후)<br>공식 방송/기차역: <code>acht Uhr dreißig (8:30)</code>"],
            ["날짜와 서수<br>(Ordinalzahlen)", "• 1~19일: 숫자 + <b>-te</b> (예외: <b>erste, dritte, siebte, achte</b>)<br>• 20일 이상: 숫자 + <b>-ste</b> (<code>zwanzigste</code>)<br>• <b>~일에 = <code>am</code> + 서수<code>-n</code>!</b>", "오늘은 5월 1일이다 = <code>Heute ist <b>der erste</b> Mai.</code><br>5월 1일에 = <code><b>am ersten</b> Mai</code><br>10월 3일에 = <code><b>am dritten</b> Oktober</code><br>12월 24일에 = <code><b>am vierundzwanzigsten</b> Dezember</code>"]
          ]
        }
      },
      {
        title: "3. 3격 회화 동사 4인방 & 초정중 요청 표현",
        bullets: [
          "<b>사람에게 3격(mir / dir / Ihnen)을 쓰는 생활 필수 4인방</b>:<br>• <code>Die Jacke <b>gefällt mir</b>.</code> (마음에 든다)<br>• <code>Die Hose <b>passt mir</b> nicht.</code> (사이즈·일정이 맞다)<br>• <code>Das Essen <b>schmeckt Ihnen</b> hoffentlich!</code> (맛이 맞다)<br>• <code><b>Wem gehört</b> der Pass? — Er <b>gehört mir</b>!</code> (~의 소유다)",
          "<b>독일인이 매일 쓰는 마법의 초정중 표현 (접속법 2식 맛보기)</b>:<br>• <code><b>Ich hätte gern</b> ein Einzelzimmer.</code> (~을 원합니다 — möchte보다 더 세련됨!)<br>• <code><b>Könnten Sie</b> mir bitte helfen?</code> (~해주실 수 있을까요? — Können Sie보다 훨씬 정중!)"
        ]
      }
    ],
    drills: [
      { id: "g6-01", type: "choice", prompt: "In meiner Straße gibt es ______ Supermarkt, aber ______ Park. (der Supermarkt, der Park)", options: ["ein / kein", "einen / keinen", "einem / keinem", "der / kein"], answer: "einen / keinen", explain: "es gibt 뒤에는 무조건 4격! 두 명사 모두 남성이므로 einen / keinen입니다." },
      { id: "g6-02", type: "choice", prompt: "Hier im Zentrum ______ es viele gute Restaurants.", options: ["geben", "gibt", "sind", "habt"], answer: "gibt", explain: "뒤에 복수(viele Restaurants)가 와도 es gibt는 항상 단수형 gibt로 고정됩니다!" },
      { id: "g6-03", type: "choice", prompt: "독일어 회화에서 'Es ist Viertel vor zehn'은 몇 시인가요?", options: ["9시 45분", "10시 15분", "9시 15분", "10시 45분"], answer: "9시 45분", explain: "Viertel(15분) + vor(~전) + zehn(10시) = 10시 15분 전 = 9시 45분입니다!" },
      { id: "g6-04", type: "choice", prompt: "독일어 회화에서 'Es ist halb elf'는 몇 시인가요?", options: ["11시 30분", "10시 30분", "10시 05분", "11시 05분"], answer: "10시 30분", explain: "halb + 다음 시간(11) = 10시 30분입니다!" },
      { id: "g6-05", type: "choice", prompt: "Mein Geburtstag ist am ______ Mai. (3일 — 3.)", options: ["dreiten", "dritten", "dritte", "dreisten"], answer: "dritten", explain: "3의 서수는 불규칙 dritt-이며, 전치사 am(an dem) 뒤에서는 항상 -en이 붙어 am dritten Mai가 됩니다!" },
      { id: "g6-06", type: "choice", prompt: "Der Kurs beginnt am ______ Januar. (20일 — 20.)", options: ["zwanzigsten", "zwanzigten", "zwanzigste", "zwanzig"], answer: "zwanzigsten", explain: "20 이상의 숫자는 서수에 -st-가 붙고 am 뒤에서 -en이 더해져 am zwanzigsten이 됩니다." },
      { id: "g6-07", type: "choice", prompt: "Der Pullover ist zu klein. Er passt ______ leider nicht! (나에게)", options: ["ich", "mich", "mir", "mein"], answer: "mir", explain: "passen(~에게 맞다)은 3격 동사이므로 ich의 3격 mir를 씁니다." },
      { id: "g6-08", type: "choice", prompt: "Wem gehört dieses Handy? — Es gehört ______! (우리에게)", options: ["wir", "uns", "unser", "euch"], answer: "uns", explain: "gehören(~의 소유다)은 3격 동사이며, wir의 3격은 uns입니다." },
      { id: "g6-09", type: "choice", prompt: "가장 정중하게 '성함 철자를 불러주시겠어요?'라고 묻는 표현은?", options: ["Buchstabier deinen Namen!", "Könnten Sie Ihren Namen bitte buchstabieren?", "Sie müssen den Namen buchstabieren.", "Buchstabieren wir den Namen!"], answer: "Könnten Sie Ihren Namen bitte buchstabieren?", explain: "Könnten Sie bitte ... + 동사원형? 은 초정중 요청의 대표 표현입니다." },
      { id: "g6-10", type: "choice", prompt: "다음 중 비분리동사(현재완료에 ge-가 붙지 않는 동사)끼리 묶인 것은?", options: ["anprobieren / umtauschen", "ausfüllen / anmelden", "unterschreiben / wiederholen", "einkaufen / aufmachen"], answer: "unterschreiben / wiederholen", explain: "unterschreiben(hat unterschrieben)과 wiederholen(hat wiederholt)은 대표적인 비분리동사입니다!" },
      { id: "g6-11", type: "input", prompt: "빈칸을 채우세요: Ist das WLAN kostenlos? — Ja, hier ______ ______ kostenloses WLAN! (두 단어)", answer: "gibt es", explain: "Hier(1) 뒤에 도치되어 gibt(2) + es(3)가 옵니다." },
      { id: "g6-12", type: "input", prompt: "서수 날짜를 완성하세요(1일): Das neue Jahr beginnt am ______ Januar.", answer: "ersten", explain: "1의 서수는 불규칙 erst-이며 am 뒤에서 ersten이 됩니다." },
      { id: "g6-13", type: "input", prompt: "빈칸에 알맞은 인칭대명사를 쓰세요(당신에게, 존칭 Sie): Passt ______ der Termin am Freitag um 14 Uhr? (대문자 시작)", answer: "Ihnen", explain: "passen + 3격. 존칭 Sie의 3격은 대문자 Ihnen입니다." },
      { id: "g6-14", type: "input", prompt: "빈칸을 채우세요(초정중 주문 '~을 원합니다'): Ich ______ gern einen Tisch für zwei Personen. (haben 활용)", answer: "hätte", explain: "Ich hätte gern ... 은 독일 식당·호텔에서 가장 세련된 주문/요청 표현입니다!" },
      { id: "g6-15", type: "input", prompt: "분리동사 anprobieren을 현재형으로 넣으세요: Ich ______ diesen Mantel kurz ______. (두 단어)", answer: "probiere an", explain: "an|probieren은 분리동사! (현재형: ich probiere ... an / 완료형: hat anprobiert)" },
      { id: "g6-16", type: "input", prompt: "분리동사 ausfüllen의 과거분사를 쓰세요: Haben Sie das Formular schon ______?", answer: "ausgefüllt", explain: "분리동사 규칙 변화: aus + ge + füllt = ausgefüllt!" },
      { id: "g6-17", type: "input", prompt: "-ieren 동사 reservieren의 과거분사를 쓰세요: Ich habe ein Zimmer im Hotel ______.", answer: "reserviert", explain: "-ieren 동사는 ge- 없이 -t만 붙입니다 → reserviert!" },
      { id: "g6-18", type: "input", prompt: "빈칸에 알맞은 방향 부사를 쓰세요: Gehen Sie an der Ampel nicht links und nicht rechts, sondern immer ______! (직진)", answer: "geradeaus", explain: "'곧장, 직진해서'는 geradeaus입니다." },
      { id: "g6-19", type: "input", prompt: "빈칸에 알맞은 의문사를 쓰세요: ______ gehört dieser Koffer? (누구의 것 / 누구에게)", answer: "Wem", accept: ["Wem", "wem"], explain: "gehören은 3격 동사이므로 Wem gehört ...? 로 묻습니다." },
      { id: "g6-20", type: "input", prompt: "한→독 작문: 그 문장을 다시 말씀해 주실 수 있을까요? (Könnten Sie, den Satz, bitte, wiederholen 사용)", answer: "Könnten Sie den Satz bitte wiederholen?", accept: ["Könnten Sie den Satz bitte wiederholen?", "Könnten Sie den Satz bitte wiederholen", "Könnten Sie bitte den Satz wiederholen?", "Könnten Sie bitte den Satz wiederholen"], explain: "Könnten(1) + Sie(2) + den Satz + bitte + wiederholen(문장 끝 원형)?" }
    ]
  },

  readings: [
    {
      id: "r6-1",
      title: "Situation 1 · Im Kleidungsgeschäft: Anprobieren & Umtauschen",
      level: "A1+",
      sentences: [
        { de: "Verkäufer: Guten Tag! Kann ich Ihnen helfen, oder schauen Sie sich nur um?", ko: "점원: 안녕하세요! 도와드릴까요, 아니면 그냥 둘러보시는 중인가요?" },
        { de: "Kundin: Guten Tag! Ich suche einen warmen Mantel für den Winter. Dieser blaue Mantel hier gefällt mir sehr gut!", ko: "손님: 안녕하세요! 겨울용 따뜻한 코트를 찾고 있어요. 여기 이 파란 코트가 아주 마음에 드네요!" },
        { de: "Verkäufer: Ja, die Farbe steht Ihnen bestimmt ausgezeichnet! Welche Größe tragen Sie normalerweise?", ko: "점원: 네, 그 색상이 손님께 틀림없이 아주 잘 어울릴 거예요! 보통 어떤 사이즈를 입으시나요?" },
        { de: "Kundin: Normalerweise trage ich Größe M. Wo kann ich den Mantel bitte anprobieren?", ko: "손님: 보통 M 사이즈를 입어요. 코트를 어디서 입어볼 수 있나요?" },
        { de: "Verkäufer: Die Umkleidekabinen sind dort hinten links, gleich neben der Treppe.", ko: "점원: 탈의실은 저기 뒤쪽 왼편, 계단 바로 옆에 있습니다." },
        { de: "Kundin: Hm, der Mantel in Größe M passt mir an den Schultern leider nicht ganz. Gibt es ihn auch in Größe L?", ko: "손님: 음, M 사이즈 코트는 아쉽게도 어깨가 저한테 완전히 맞지 않네요. L 사이즈로도 있나요?" },
        { de: "Verkäufer: Einen Moment, ich schaue sofort nach... Ja, hier ist Größe L, und er ist heute sogar zwanzig Prozent günstiger!", ko: "점원: 잠시만요, 바로 확인해 볼게요... 네, 여기 L 사이즈가 있고 오늘 심지어 20퍼센트 더 저렴합니다!" },
        { de: "Kundin: Perfekt, Größe L passt wunderbar! Ich nehme ihn. Kann ich ihn innerhalb von vierzehn Tagen umtauschen, falls etwas nicht stimmt?", ko: "손님: 완벽해요, L 사이즈가 아주 잘 맞네요! 이걸로 할게요. 혹시 문제가 있으면 14일 이내에 교환할 수 있나요?" },
        { de: "Verkäufer: Selbstverständlich, mit dem Kassenbon ist das gar kein Problem!", ko: "점원: 당연하죠, 영수증만 있으면 전혀 문제없습니다!" }
      ],
      glossary: {
        "schauen ... um": { base: "sich umschauen (분리)", meaning: "주변을 둘러보다" },
        "steht Ihnen": { base: "stehen (+3격: 잘 어울리다)", meaning: "(색상·스타일이) ~에게 잘 어울리다!" },
        "Umkleidekabinen": { base: "die Umkleidekabine, -n", meaning: "탈의실, 피팅룸" },
        "schaue ... nach": { base: "nachschauen (분리)", meaning: "확인해 보다, 찾아보다" },
        "innerhalb von": { base: "innerhalb von +3격", meaning: "~(기간) 이내에" },
        "Kassenbon": { base: "der Kassenbon, -s", meaning: "영수증" }
      },
      questions: [
        { q: "Warum nimmt die Kundin nicht Größe M?", options: ["Die Farbe gefällt ihr nicht.", "Der Mantel passt ihr an den Schultern nicht ganz.", "Er ist viel zu teuer."], answer: 1 },
        { q: "Wo sind die Umkleidekabinen?", options: ["Im dritten Stock rechts", "Draußen vor der Tür", "Hinten links neben der Treppe"], answer: 2 },
        { q: "Was braucht die Kundin, wenn sie den Mantel später umtauschen will?", options: ["Ihren Reisepass", "Den Kassenbon", "Ein Formular"], answer: 1 }
      ]
    },
    {
      id: "r6-2",
      title: "Situation 2 · An der Hotelrezeption: Check-in & WLAN",
      level: "A1+",
      sentences: [
        { de: "Gast: Guten Abend! Ich habe eine Reservierung für drei Nächte auf den Namen Choi.", ko: "손님: 안녕하세요! 최(Choi)라는 이름으로 3박 예약했습니다." },
        { de: "Rezeptionist: Guten Abend und herzlich willkommen! Könnten Sie Ihren Familiennamen bitte kurz buchstabieren?", ko: "프런트 직원: 안녕하세요, 진심으로 환영합니다! 성(姓) 철자를 잠시 불러주시겠어요?" },
        { de: "Gast: Gern: C - H - O - I. Ich habe letzte Woche im Internet gebucht.", ko: "손님: 네: C - H - O - I 입니다. 지난주에 인터넷으로 예약했어요." },
        { de: "Rezeptionist: Wunderbar, ich habe Ihre Buchung gefunden! Ein Einzelzimmer mit Frühstück bis zum fünfzehnten März, richtig?", ko: "프런트 직원: 좋습니다, 예약 내역 찾았습니다! 3월 15일까지 조식 포함 싱글룸 맞으시죠?" },
        { de: "Gast: Genau, das stimmt! Darf ich fragen, ab wann es morgens Frühstück gibt?", ko: "손님: 정확해요, 맞습니다! 아침 식사는 몇 시부터 나오는지 여쭤봐도 될까요?" },
        { de: "Rezeptionist: Frühstück gibt es jeden Morgen von halb sieben bis zehn Uhr im Erdgeschoss rechts.", ko: "프런트 직원: 조식은 매일 아침 6시 30분부터 10시까지 1층(Erdgeschoss) 오른편에서 제공됩니다." },
        { de: "Rezeptionist: Füllen Sie bitte noch kurz dieses Formular aus und unterschreiben Sie hier unten. Darf ich auch Ihren Pass sehen?", ko: "프런트 직원: 이 양식을 간단히 작성해 주시고 여기 아래에 서명해 주세요. 여권도 볼 수 있을까요?" },
        { de: "Gast: Hier bitte, mein Pass und das Formular. Gibt es auf dem Zimmer kostenloses WLAN?", ko: "손님: 여기 여권과 작성한 양식입니다. 객실에 무료 와이파이가 있나요?" },
        { de: "Rezeptionist: Ja, natürlich! Das Passwort steht hier auf Ihrer Zimmerkarte. Ihr Zimmer ist die Nummer 304 im dritten Stock — der Aufzug ist gleich dort drüben!", ko: "프런트 직원: 네, 물론이죠! 비밀번호는 여기 객실 카드에 적혀 있습니다. 객실은 (독일식) 3층 304호이고 엘리베이터는 바로 저쪽에 있습니다!" }
      ],
      glossary: {
        "Einzelzimmer": { base: "das Einzelzimmer, -", meaning: "1인실, 싱글룸 (2인실: Doppelzimmer)" },
        "halb sieben": { base: "시각 표현", meaning: "6시 30분! (7시 30분 아님 주의!)" },
        "Erdgeschoss": { base: "das Erdgeschoss", meaning: "1층(지면층 — 독일의 1. Stock은 한국 2층!)" },
        "Zimmerkarte": { base: "die Zimmerkarte, -n", meaning: "객실 키 카드" },
        "dort drüben": { base: "dort drüben", meaning: "저기 건너편에, 바로 저쪽에" }
      },
      questions: [
        { q: "Von wann bis wann gibt es im Hotel Frühstück?", options: ["Von 7:30 bis 10:00 Uhr", "Von 6:30 (halb sieben) bis 10:00 Uhr", "Von 8:00 bis 11:00 Uhr"], answer: 1 },
        { q: "Was muss der Gast an der Rezeption machen?", options: ["Sofort bar bezahlen", "Ein Formular ausfüllen, unterschreiben und den Pass zeigen", "Sein Zimmer selbst putzen"], answer: 1 },
        { q: "Wo findet der Gast das WLAN-Passwort?", options: ["An der Tür im dritten Stock", "Auf seiner Zimmerkarte", "In einer E-Mail"], answer: 1 }
      ]
    },
    {
      id: "r6-3",
      title: "Situation 3 · Termin verschieben & Wegbeschreibung",
      level: "A1+",
      sentences: [
        { de: "Herr Lee: Guten Tag, hier spricht Minho Lee. Ich habe eigentlich morgen um Viertel nach zwei einen Termin bei Frau Weber.", ko: "이 씨: 안녕하세요, 이민호입니다. 제가 원래 내일 2시 15분에 베버 씨와 약속이 있는데요." },
        { de: "Sekretärin: Guten Tag, Herr Lee! Ja, am zwölften April um vierzehn Uhr fünfzehn. Gibt es ein Problem?", ko: "비서: 안녕하세요, 이 선생님! 네, 4월 12일 14시 15분이요. 무슨 문제가 있으신가요?" },
        { de: "Herr Lee: Leider muss ich morgen dringend zu einem Kunden fahren. Könnten wir den Termin vielleicht auf Donnerstag verschieben?", ko: "이 씨: 아쉽게도 제가 내일 급히 고객에게 가야 해서요. 혹시 약속을 목요일로 미룰 수 있을까요?" },
        { de: "Sekretärin: Ich schaue kurz im Computer nach... Passt es Ihnen am Donnerstag, dem vierzehnten April, um halb elf?", ko: "비서: 컴퓨터로 잠시 확인해 볼게요... 4월 14일 목요일 10시 30분은 괜찮으신가요?" },
        { de: "Herr Lee: Halb elf am Donnerstag passt mir ausgezeichnet! Vielen Dank! Könnten Sie mir auch kurz erklären, wie ich vom Bahnhof zu Ihrer Firma komme?", ko: "이 씨: 목요일 10시 30분 아주 좋습니다! 정말 감사합니다! 기차역에서 회사까지 어떻게 가는지 짧게 설명해 주실 수 있을까요?" },
        { de: "Sekretärin: Sehr gern! Nehmen Sie am Bahnhof den Bus Nummer 12 und steigen Sie an der dritten Haltestelle aus. Gehen Sie dann an der Ampel rechts — unser Bürogebäude ist direkt an der Ecke im zweiten Stock!", ko: "비서: 기꺼이요! 기차역에서 12번 버스를 타시고 세 번째 정류장에서 내리세요. 그다음 신호등에서 오른쪽으로 가시면 저희 사무실 건물이 바로 코너 (독일식) 2층에 있습니다!" }
      ],
      glossary: {
        "eigentlich": { base: "eigentlich", meaning: "원래는, 사실은" },
        "Viertel nach zwei": { base: "14:15 / 2:15", meaning: "2시 15분" },
        "verschieben": { base: "verschieben auf +4격 (비분리)", meaning: "(일정을 ~로) 연기하다, 미루다" },
        "halb elf": { base: "10:30", meaning: "10시 30분!" },
        "ausgezeichnet": { base: "ausgezeichnet", meaning: "훌륭하게, 아주 잘" }
      },
      questions: [
        { q: "Wann ist der neue Termin am Donnerstag?", options: ["Um 11:30 Uhr", "Um 10:30 Uhr (halb elf)", "Um 14:15 Uhr"], answer: 1 },
        { q: "An welcher Haltestelle muss Herr Lee aus dem Bus aussteigen?", options: ["An der ersten Haltestelle", "An der dritten Haltestelle", "Am Flughafen"], answer: 1 }
      ]
    }
  ],

  output: {
    writingPrompt: {
      title: "Day 6 실전 이메일 작문: Hotelreservierung oder Termin verschieben (Goethe A1 실전형)",
      instructions: "독일 호텔에 예약 문의 이메일을 쓰거나, 예약된 일정을 변경하는 정중한 이메일을 6~8문장으로 작성해 보세요! 날짜 서수(am ...ten), es gibt 질문 1개, 그리고 초정중 표현(Ich hätte gern... / Könnten Sie bitte...)을 반드시 포함하세요.",
      starters: [
        "Sehr geehrte Damen und Herren,",
        "ich möchte gern vom ...ten bis zum ...ten Mai ein Einzelzimmer reservieren.",
        "Ich hätte gern ein ruhiges Zimmer mit Frühstück.",
        "Gibt es im Hotel kostenloses WLAN und einen Parkplatz?",
        "Könnten Sie mir bitte kurz den Preis pro Nacht schicken?",
        "Vielen Dank im Voraus und mit freundlichen Grüßen"
      ]
    },
    speakingRoleplay: {
      title: "Day 6 실전 일상 롤플레이 3종 & 2분 독백",
      scenarios: [
        { name: "롤플레이 1~3 연속 챌린지 (옷 교환 · 호텔 체크인 · 약속 연기)", desc: "독일 현지에서 하루 동안 ① 옷가게 사이즈 교환 → ② 호텔 체크인(이름 스펠링·조식/와이파이 문의) → ③ 전화로 약속 시간 변경까지 3단 콤보 롤플레이!", promptToCopy: "Day 6 실전 일상 롤플레이 3종 연속 챌린지 시작하자! 먼저 1단계 옷가게 점원 역할로 인사해 줘. 내가 교환까지 마치면 자연스럽게 2단계 호텔 프런트, 3단계 약속 변경 전화로 이어가 줘!" },
        { name: "나의 동네 소개 2분 독백 (es gibt + 방향·시설)", desc: "타이머를 켜고 내가 사는 동네에 무엇이 있고 무엇이 없는지(es gibt einen/keinen...), 역이나 정류장까지 어떻게 가는지(links/rechts/geradeaus) 2분간 독일어로 소개하기", promptToCopy: "Day 6 '나의 동네와 가는 길 소개' 2분 독백을 연습했어. 내 문장들을 보낼 테니 es gibt 뒤 4격 관사와 방향 표현을 교정해 줘!" }
      ]
    }
  }
};
