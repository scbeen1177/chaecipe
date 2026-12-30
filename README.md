# chaecipe
chaebeens recipe application

유튜브 댓글과 더보기란 등의 레시피 캡처 이미지를 저장하고 음식별로 정리하는 iOS / Android 앱입니다.

## 시작하기
Node.js 22.13 이상 및 Git이 필요합니다.

```bash
git clone https://github.com/scbeen1177/chaecipe.git
cd chaecipe
git switch develop
npm ci
npm start
```

Expo Go에서 프로젝트 SDK가 지원되는 경우 QR 코드로 테스트합니다. 네이티브 OCR 및 공유 메뉴 연동 단계에서는 Development Build를 사용할 예정입니다.

```bash
npm run typecheck
npm run lint
```

## 구조
- src/app: Expo Router 화면 및 레이아웃
- src/components: 공통 UI
- src/services: 인증, DB, OCR 연동
- src/types: 공통 데이터 타입
- src/utils: 추천 등 공통 로직

## 계획
1. 갤러리에서 여러 캡처를 하나의 레시피로 저장
2. 태그 및 카테고리, 검색, 확대 보기
3. 음식별 요리 기록과 쿨타임 기반 메뉴 추천
4. Supabase Auth / PostgreSQL / Storage 연동 (RLS, 비공개 이미지)
5. 기기 내 한글 OCR 및 공유 메뉴 연동

현재 단계는 개발용 기본 화면 및 프로젝트 구조입니다. 실제 저장, 인증, OCR 및 추천은 아직 미구현입니다.

## Git
main은 안정 버전, develop은 개발 통합 브랜치로 사용합니다. 새 작업은 develop에서 feature/* 브랜치를 생성합니다. .env 파일에는 비밀키나 서비스 역할 키를 저장해 커밋하지 않습니다. EXPO_PUBLIC_* 값은 앱에서 공개됩니다.
