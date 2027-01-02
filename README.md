# manulyori-german (Cloudflare Workers)

[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](LICENSE)

`Deutsch_B2_Bootcamp` 웹앱을 `https://manulyori.xyz/german/` 경로에서 무료로 실행하기 위한 Cloudflare Workers 프로젝트입니다.

## 주요 기능
- **정적 앱 서빙:** `/german/` 아래에서 `index.html`, `app.js`, `styles.css`, `data/day*.js` 서빙
- **자동 일차 탐지:** 빌드 시 `public/german/data/day*.js`를 스캔해 `/german/api/days` 매니페스트 자동 생성
- **OpenRouter(ElevenLabs V4) TTS 프록시:** 기존 `server.ps1`의 감정 태그 전처리, SHA-256 캐시 키, iOS/Android Safari용 HTTP `Range(206)` 스트리밍을 그대로 포팅
- **2단 캐싱:** Cloudflare Edge Cache(L1) + Workers KV `TTS_CACHE`(L2 영구 캐시, 바인딩 시 자동 활성화)
- **접근 제어:** `AUTH_PASSWORD` Secret 설정 시 `/german/*` 전체에 HTTP Basic Auth 적용 (OpenRouter 크레딧 보호)

---

## Cloudflare 대시보드 배포 방법

1. **Cloudflare Dashboard → Compute (Workers) → Workers & Pages → Create → Import a repository**
2. 이 Private GitHub 리포지토리(`manulyori-german`) 선택
3. 빌드 설정:
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy`
4. **배포 후 환경 변수(Secrets) 등록** (`Settings → Variables and Secrets → Add`):
   - `OPENROUTER_API_KEY` (Type: **Secret**) — OpenRouter API 키
   - `AUTH_PASSWORD` (Type: **Secret**) — `/german/` 접속 비밀번호 (아이디 기본값은 `manulyori`, 바꾸려면 `AUTH_USER` 변수 수정)
5. **TTS 영구 캐시용 KV 연결 (추천, 무료 / 카드 불필요)**:
   - Cloudflare 왼쪽 메뉴 **Storage & Databases → KV → Create a namespace** (이름 예: `manulyori-tts-cache`)
   - 다시 Worker의 **Settings → Bindings → Add → KV namespace**:
     - **Variable name:** `TTS_CACHE` (정확히 이 이름으로!)
     - **KV namespace:** 방금 만든 `manulyori-tts-cache` 선택 → 저장
6. **도메인 연결 (`Settings → Domains & Routes → Add → Custom domain`)**:
   - `manulyori.xyz` 입력 → 완료!
   - 이제 `https://manulyori.xyz/german/`으로 바로 접속됩니다.

## 새 일차(`day08.js` 등) 추가 방법
`public/german/data/` 폴더에 `day08.js` 파일을 넣고 `main` 브랜치에 push하면 Cloudflare가 자동으로 `npm run build`를 실행해 `/german/api/days`에 반영하고 재배포합니다.

## 로컬 테스트
```bash
cp .dev.vars.example .dev.vars
# .dev.vars에 OPENROUTER_API_KEY, AUTH_PASSWORD 입력
npm install
npm run dev
# http://localhost:8787/german/ 접속
```

## 라이선스
이 프로젝트의 자체 소스 코드 및 오리지널 콘텐츠는 **MIT + NO CLAUDE License (MITNC-1.0)** (`SPDX-License-Identifier: LicenseRef-MITNC-1.0`)를 따릅니다. 자세한 내용은 [LICENSE](LICENSE) 파일을 참고하세요.

> `data/wordbank/` 내 외부 참조 어휘 데이터는 각 원출처의 저작권 및 표기를 유지합니다.
