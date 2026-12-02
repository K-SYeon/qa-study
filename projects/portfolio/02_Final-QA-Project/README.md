# 02_Final-QA-Project

## 개요

SauceDemo 웹 애플리케이션을 대상으로 웹 서비스 테스트를 수행한 QA 실습 프로젝트입니다.

테스트 시나리오 및 테스트 케이스 작성부터 수동 테스트, 결함 식별 및 보고, JIRA를 활용한 결함 관리, Postman API 테스트, Playwright 자동화 테스트까지 QA 업무의 주요 과정을 실습했습니다.

## 학습 목표

- 웹 애플리케이션의 기능을 분석하고 테스트 범위 및 시나리오를 정의한다.
- 테스트 시나리오와 테스트 케이스를 작성하고 테스트를 수행한다.
- 테스트 결과를 바탕으로 결함을 식별하고 Bug Report를 작성한다.
- JIRA를 활용하여 결함을 등록하고 관리한다.
- Postman을 활용하여 REST API 요청 및 응답을 확인한다.
- Playwright를 활용하여 주요 기능의 자동화 테스트를 작성하고 실행한다.

## 학습 내용

### 1. Test Scenario & Test Case

- Login, Products, Cart, Checkout 기능을 대상으로 테스트 시나리오 및 테스트 케이스 작성
- 하나의 Excel 파일에서 Test Scenario와 Test Case를 각각의 탭으로 구분하여 관리
- 총 40개 테스트 케이스 작성

### 2. Manual Testing & Bug Report

- 일반 계정과 잠긴 계정을 활용한 로그인 기능 테스트
- Problem User 계정을 활용한 비정상 동작 확인
- 테스트 결과를 바탕으로 결함 식별 및 Bug Report 작성
- 결함별 재현 절차, 기대 결과, 실제 결과, Severity 및 Priority 기록
- 테스트 수행 결과와 주요 화면 증거 수집

### 3. JIRA

- SauceDemo 프로젝트 생성 및 이슈 등록
- 총 6건의 결함 등록 및 관리
- 이슈별 우선순위와 진행 상태 관리
- JIRA Board를 통한 결함 현황 확인

### 4. Postman

- SauceDemo의 주요 기능을 검증할 수 있는 API 요청을 확인하기 어려워, API 테스트 실습을 위해 JSONPlaceholder 공개 테스트 API를 별도로 활용
- GET Posts, GET Post Detail, POST Create Post, DELETE Post 요청 수행
- HTTP 상태 코드 및 응답 데이터 확인
- Postman Collection 내보내기

### 5. Playwright

- JavaScript 기반 자동화 테스트 작성
- Login, Products, Cart, Checkout 기능 테스트
- 총 18개 테스트 자동화 및 실행
- 테스트 실행 결과 및 주요 화면 증거 수집

※ 총 40개 테스트 케이스 중 18개는 Playwright로 자동화했으며, Problem User 관련 테스트와 Checkout PDF 내용 확인 등은 수동으로 검증했습니다.

## 폴더 구조

```text
02_Final-QA-Project/
├─ Bug-Report/
│  └─ SauceDemo_Bug-Report.xlsx
├─ Evidence/
│  ├─ 01_Login/
│  ├─ 02_Products/
│  ├─ 03_Cart/
│  ├─ 04_Checkout/
│  ├─ 05_Problem-User/
│  ├─ 06_Postman/
│  └─ 07_Playwright/
├─ JIRA/
│  ├─ BUG-001.png
│  ├─ BUG-002.png
│  ├─ BUG-003.png
│  ├─ BUG-004.png
│  ├─ BUG-005.png
│  ├─ BUG-006.png
│  ├─ JIRA-Board.png
│  └─ JIRA.md
├─ Playwright/
│  ├─ tests/
│  │  ├─ cart.spec.js
│  │  ├─ checkout.spec.js
│  │  ├─ login.spec.js
│  │  └─ products.spec.js
│  ├─ .gitignore
│  ├─ package.json
│  ├─ package-lock.json
│  └─ playwright.config.js
├─ Postman/
│  └─ JSONPlaceholder.postman_collection.json
├─ Test-Case/
│  └─ SauceDemo_Test-Case.xlsx
└─ README.md
```
