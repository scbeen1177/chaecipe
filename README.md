# Chaecipe

유튜브 댓글이나 더보기란에서 캡처한 레시피를 음식별로 정리하는 iOS / Android 앱입니다.

## 새 PC에서 홈 화면 실행하기

- [Git](https://git-scm.com/downloads)과 [Node.js](https://nodejs.org/)를 설치합니다. 이 프로젝트는 Node.js 22.13 이상을 요구하며 개발 PC에서 사용한 버전은 Node.js 26.15.1, npm 11.21.3입니다. nvm 사용자는 저장소의 .nvmrc를 참고하세요.
- 편집기는 자유롭게 선택하세요. GitHub에 변경 사항을 올리려면 저장소 쓰기 권한이 있는 계정으로 인증해야 합니다.
- 현재 홈 화면은 별도의 .env 파일이나 Supabase 계정 없이 실행할 수 있습니다.

원하는 상위 폴더에서 터미널을 열고 아래 명령을 실행합니다.

```sh
git clone --branch feature/home https://github.com/scbeen1177/chaecipe.git
cd chaecipe
npm ci
npm start
```

PC와 스마트폰을 같은 Wi-Fi에 연결하고 터미널에 표시되는 QR 코드를 아이폰 기본 카메라 또는 Android의 Expo Go로 스캔합니다. 개발 서버는 켜 두세요. 종료할 때는 Ctrl+C를 누릅니다. Expo Go가 SDK 58을 지원해야 합니다. [Expo 기기 연결 안내](https://docs.expo.dev/get-started/start-developing/)

Windows PowerShell에서 npm.ps1 실행이 차단되면 npm 대신 npm.cmd를 사용하세요. 설치 직후 명령을 찾지 못하면 터미널을 다시 엽니다.

## 두 PC에서 번갈아 작업하기

작업을 마친 PC에서 변경 파일을 확인하고 필요한 파일만 선택해 커밋한 뒤 푸시합니다. 예를 들어 README만 수정했다면 다음과 같습니다.

```sh
git status
git add README.md
git commit -m "docs: update setup instructions"
git push origin feature/home
```

이미 복제한 다른 PC에서는 로컬 변경을 먼저 정리하고 다음 명령으로 이어서 작업합니다.

```sh
git fetch origin
git switch feature/home
git pull --ff-only origin feature/home
npm ci
npm start
```

package-lock.json은 코드와 함께 커밋합니다. node_modules는 각 PC에서 npm ci로 다시 설치합니다. .env, 개인 캡처 사진, 기기별 데이터는 GitHub에 올리지 않습니다. 향후 Supabase 연결 시 .env.example을 참고해 각 PC에 .env를 별도로 구성합니다.

## 코드 검사

```sh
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

현재 홈 화면에는 추천 안내, 음식 카테고리 6개와 보관함 이동 메뉴가 있습니다. 실제 저장, 인증, OCR 및 추천은 아직 미구현입니다.

## Git
main은 안정 버전, develop은 개발 통합 브랜치로 사용합니다. 새 작업은 develop에서 feature/* 브랜치를 생성합니다. .env 파일에는 비밀키나 서비스 역할 키를 저장해 커밋하지 않습니다. EXPO_PUBLIC_* 값은 앱에서 공개됩니다.
