# Official CEFR German Wordbank (Authoring & Verification DB)

이 폴더는 `public/german/data/dayXX.js`를 테마별로 제작·검증하기 위한 **등급별 공식 독일어 어휘 마스터 DB**입니다. (`public/` 바깥에 위치하므로 Cloudflare Workers 정적 배포 자산에 포함되지 않습니다.)

## 구성 파일
- `a1.json` — 괴테-인스티투트 Start Deutsch 1 공식 Wortliste (고유 표제어 정제)
- `a2.json` — 괴테-인스티투트 A2 공식 Wortliste (A1 중복 자동 제거)
- `b1.json` — 괴테-인스티투트 B1 공식 Wortliste (A1~A2 중복 자동 제거)
- `b2.json` — CEFR B2 핵심 어휘 + Erkundungen B2 시험 주제별 표현 (A1~B1 중복 자동 제거)
- `meta.json` — 출처 및 등급별/누적 수량 요약

## 사용법 (`scripts/wordbank-audit.py`)
```bash
# 등급별 전체 커버리지 및 중복 여부 확인
python3 scripts/wordbank-audit.py status

# 아직 dayXX.js에 배정되지 않은 공식 단어 조회
python3 scripts/wordbank-audit.py missing A1 --limit 60
python3 scripts/wordbank-audit.py missing A2 --pos verb --limit 50

# 특정 테마/키워드로 미배정 후보 검색 (Day 제작 시 테마별 추출용)
python3 scripts/wordbank-audit.py search A2 health --limit 40
python3 scripts/wordbank-audit.py search B2 Arbeit --limit 40

# dayXX.js 간 중복 표제어 점검
python3 scripts/wordbank-audit.py duplicates
```
