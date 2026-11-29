# (주)디마건축사사무소 홈페이지

d'MA Architecture 홈페이지 (정적 HTML/CSS/JS, 빌드 과정 없음)

## 페이지 구성

| 파일 | 내용 |
|---|---|
| `index.html` | 홈 (배경 슬라이드) |
| `about.html` | 회사 소개 |
| `people.html` | 구성원 |
| `works.html` | 프로젝트 목록 (분류 필터) |
| `project.html?id=번호` | 프로젝트 상세 |
| `contact.html` | 연락처 + 네이버 지도 |
| `map.html` | 프로젝트 위치 지도 (네이버 지도) |
| `recruiting.html` | 채용 문의 (메일 앱으로 전송) |

## 내용 수정하는 곳

- **메뉴 / 하단 문구:** `js/main.js`
- **프로젝트 목록·상세 내용·사진:** `js/works-data.js` (사진은 `img/works/`)
- **지도 설정·프로젝트 위치·사무실 위치:** `js/map-data.js`
  - 새 프로젝트는 `{ work: 번호, address: '도로명 주소' }` 한 줄만 추가하면 지도가 위치를 자동으로 찾습니다.
- **디자인:** `css/style.css`

## 내 컴퓨터에서 보기

```
python -m http.server 8123
```

실행 후 http://localhost:8123 접속

## 네이버 지도 설정

`js/map-data.js`의 `NAVER_MAP_CLIENT_ID`에 네이버 클라우드 플랫폼 Maps Client ID가 들어 있습니다.
지도가 뜨려면 네이버 클라우드 콘솔 → Maps → Application → **Web 서비스 URL**에 사이트 주소가 등록되어 있어야 합니다.

- `http://localhost:8123` (내 컴퓨터 미리보기)
- `https://아이디.github.io` (GitHub Pages)
- 실제 도메인 (예: `https://dmaarch.co.kr`)
