## React / Next.js 미니 프로젝트 - 장비 선택 앱

### 프로젝트 소개

사용자의 이름을 API로 불러오고,
사용자가 원하는 **개발 장비**와 **악세서리**를 선택하여
최종 선택 결과를 보여주는 **Next.js + Recoil 연습 프로젝트**입니다.

---

### 기술 스택

- **Next.js (React Framework)**
- **Styled-Components** – 스타일 관리
- **Recoil** – 전역 상태 관리
- **Axios (또는 Fetch)** – API 호출

---

### 주요 기능

#### 1.시작 화면

- API를 통해 사용자 이름(`userState`)을 가져옴
- “개발 장비 선택하기” 버튼 클릭 시 장비 선택 화면으로 이동

#### 2️. 장비 선택 화면

- iMac / MacBook 중 하나를 **Radio 버튼**으로 선택
- 선택한 값은 `deviceState`에 저장

#### 3️. 악세서리 선택 화면

- Monitor / Keyboard 중 하나를 선택
- 선택한 값은 `accessoryState`에 저장

#### 4️. 완료 화면

- Recoil 전역 상태(`userState`, `deviceState`, `accessoryState`)를 활용해
  사용자의 최종 선택 결과를 표시
- “제출하기” 클릭 시 → 감사 메시지(alert) + `/start`로 이동
- “첫 화면으로 돌아가기” 클릭 시 → 상태 초기화 + `/start` 이동

---

### 프로젝트 목적

Next.js의 **페이지 기반 라우팅**,
Recoil의 **전역 상태 관리**,
Styled-Components의 **컴포넌트 단위 스타일링**을 종합적으로 연습함.
