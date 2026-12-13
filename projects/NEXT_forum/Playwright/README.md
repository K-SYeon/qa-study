# Playwright

## 개요

Playwright를 활용하여 `NEXT_forum` 웹 애플리케이션의 주요 기능을 자동화 테스트하였다.

회원가입, 로그인, 게시글, 댓글 등의 기능을 대상으로 테스트 코드를 작성하고, 브라우저에서 사용자 동작을 실행하여 기대 결과와 실제 결과를 검증하였다.

## 테스트 환경

- OS: Windows 10
- Browser: Google Chrome
- Test Application: NEXT_forum
- Test URL: `http://localhost:3000`
- Language: JavaScript
- Testing Tool: Playwright

## 테스트 코드 구성

`home.spec.js` 파일에 테스트 코드를 작성하고, Playwright의 주요 기능을 활용하여 자동화 테스트를 구현하였다.

- `test()`: 개별 테스트 케이스 정의
- `test.beforeEach()`: 테스트 실행 전 공통 작업 수행
- Locator: 페이지 내 요소 탐색
- `click()`, `fill()`: 클릭 및 입력 동작 수행
- `expect()`: 테스트 결과 검증

## 테스트 범위

| 테스트 영역 | 주요 검증 내용 |
| --- | --- |
| 메인 페이지 및 페이지 이동 | 메인 화면과 게시글 목록 표시, 페이지 이동 확인 |
| 로그인 | 일반 로그인 기능 및 로그인 결과 확인 |
| 회원가입 | 회원가입 기능 및 중복 아이디 처리 확인 |
| 게시글 | 게시글 작성, 조회, 수정, 삭제 확인 |
| 댓글 | 댓글 작성 및 관련 기능 확인 |

## 테스트 수행 방법

1. Playwright를 활용하여 테스트 코드 작성
2. 테스트 대상 페이지에 접근하여 사용자 동작 실행
3. Locator를 활용하여 화면 요소 탐색
4. `expect()`를 활용하여 기대 결과 검증
5. 테스트 실행 및 결과 확인

## 결과

총 **18개 자동화 테스트**를 수행하였다.

- PASS: 18개
- FAIL: 0개
- 테스트 파일: `home.spec.js`

중복 아이디 회원가입 등 기존 결함을 재현하기 위한 테스트도 포함하였다.

※ PASS는 자동화 테스트 코드의 검증 절차가 정상적으로 통과했다는 의미이며, 애플리케이션에 결함이 없다는 의미는 아니다.

※ 로그아웃 테스트 코드는 작성되었으나 검증되지 않아 자동화 테스트 결과에 포함하지 않았다.

## 파일

- `home.spec.js`: NEXT_forum 자동화 테스트 코드
- `package.json`: 프로젝트 및 Playwright 패키지 설정
- `package-lock.json`: 패키지 의존성 정보
- `README.md`: Playwright 테스트 내용 정리
