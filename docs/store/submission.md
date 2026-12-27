# Microsoft Store 제출 자료

- Store ID: `9PF96H6Q2X4H`
- 패키지: `npm run build:web` → `node ./scripts/build-electron.js` → `npm run dist:appx --workspace=packages/bruno-electron`
- 업데이트를 제출할 때마다 `packages/bruno-electron/package.json`의 `version`을 올립니다.

## 속성
- 범주: 개발자 도구 (Developer tools)
- 가격: 무료
- 지원 URL: https://github.com/kwonbyeongchun/bruno/issues
- 개인정보처리방침 URL: https://github.com/kwonbyeongchun/bruno/blob/main/docs/store/privacy-policy.md

## runFullTrust 사유 (제출 옵션 > 제한된 기능)
> RestBee is a desktop API client built with Electron, a Win32 application packaged as AppX, so it must run as a full-trust process. It uses this access to read, write and watch API collection files in folders the user chooses, run the user's installed Git, provide an integrated terminal opened by the user, use the system proxy and certificate settings, and send HTTP, gRPC and WebSocket requests to servers the user specifies, including localhost. It does not require administrator rights and does not install drivers or services.

## 인증 참고 사항 (Notes for certification)
> No account or sign-in is needed. To test: close the welcome dialog, create a collection, add an HTTP request with the URL https://httpbin.org/get, and click Send. To switch the UI to Korean, open Preferences > Display > Language. RestBee is an unofficial fork of the MIT-licensed project Bruno (https://github.com/usebruno/bruno); the license text is included in the package.

## 한국어 스토어 설명
**간단한 설명**
한국어 화면을 지원하는 가볍고 Git 친화적인 오픈소스 API 클라이언트

**설명**
RestBee(레스트비)는 REST, GraphQL, gRPC, WebSocket API를 테스트하는 데스크톱 앱입니다. 컬렉션을 내 컴퓨터에 일반 파일로 저장하므로 Git으로 버전을 관리하고 팀과 공유하기 쉽습니다. 계정이나 로그인은 필요 없습니다.

RestBee는 오픈소스 프로젝트 Bruno를 기반으로 한 비공식 포크이며, Bruno 프로젝트와 제휴하거나 보증을 받은 앱이 아닙니다. 시작 화면, 환경설정, 사이드바, 메뉴를 한국어로 제공하며 일부 화면은 영어로 표시됩니다.

**기능**
- REST, GraphQL, gRPC, WebSocket 요청
- 컬렉션을 일반 파일로 저장
- 환경 변수와 비밀 변수
- 요청 전후 스크립트와 테스트
- Postman, Insomnia, OpenAPI 가져오기
- 라이트·다크 테마

## English listing
**Short description**
A lightweight, Git-friendly, open source API client with a Korean interface

**Description**
RestBee is a desktop app for testing REST, GraphQL, gRPC and WebSocket APIs. Collections are saved as plain files on your computer, so they are easy to version with Git and share with your team. No account or sign-in is required.

RestBee is an unofficial fork of the open source project Bruno. It is not affiliated with or endorsed by the Bruno project. The welcome screen, preferences, sidebar and menus are available in Korean; some screens are in English only.

**Features**
- REST, GraphQL, gRPC and WebSocket requests
- Collections saved as plain files
- Environment and secret variables
- Pre-request and post-response scripts, and tests
- Import from Postman, Insomnia and OpenAPI
- Light and dark themes

## 스크린샷
`screenshots/` 폴더의 PNG 3장 (1600×900)
