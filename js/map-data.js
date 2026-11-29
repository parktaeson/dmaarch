// ===== Map 설정 =====
// 네이버 지도 Client ID를 아래 따옴표 안에 넣으면 네이버 지도로 표시됩니다.
// 비워두면 무료 지도(OpenStreetMap)로 같은 위치를 보여줍니다.
// 발급: https://console.ncloud.com → Services → Application Services → Maps
//       → Application 등록 (Dynamic Map 선택) → Web 서비스 URL에 사이트 주소 등록
//         (예: http://localhost:8123 , https://dmaarch.co.kr) → 인증 정보의 Client ID 복사
const NAVER_MAP_CLIENT_ID = '4nqcmgvi0s';

// ===== 확대 레벨 =====
// 네이버 지도 레벨: 6 전국 · 11 시·구 · 15 동네 · 17 골목 · 19 건물 · 21 최대(건물 입구 수준)
const MAP_MAX_ZOOM = 21;   // 확대할 수 있는 최대 레벨
const MAP_FOCUS_ZOOM = 17; // Map 목록에서 프로젝트를 눌렀을 때 레벨
const CONTACT_ZOOM = 17;   // Contact 지도 처음 레벨

// ===== Contact 페이지 사무실 위치 =====
// 서울특별시 강남구 논현로75길 7, JK빌딩 (역삼동 747-14) — 네이버 Geocoding 좌표
const OFFICE = { lat: 37.496404, lng: 127.038282 };

// ===== 지도에 표시할 프로젝트 =====
// work: Works 목록 번호 (project.html?id=번호 로 연결, 사진/이름을 자동으로 가져옴)
// address: 표시용 주소, lat/lng: 좌표 (위도/경도 — 네이버 Geocoding으로 주소를 변환한 값)
//   ※ 새 프로젝트는 lat/lng 없이 주소만 적어도 됩니다. 예) { work: 12, address: '경기 수원시 영통구 월드컵로 206' },
//      지도가 열릴 때 네이버 Geocoding으로 위치를 자동으로 찾습니다. (도로명 또는 지번 주소, 건물명만으로는 안 됨)
// approx: true 이면 "위치 확인 필요" 표시
const MAP_PROJECTS = [
  { work: 3,  address: '경기 용인시 처인구 양지읍 은이로 72', lat: 37.223769, lng: 127.277825, approx: false },
  { work: 6,  address: '전북 전주시 완산구 효자동2가 1375 (효천동1길 8)', lat: 35.802068, lng: 127.109581, approx: false },
  { work: 10, address: '서울 강서구 마곡중앙5로 43', lat: 37.566771, lng: 126.822847, approx: false },
  { work: 16, address: '강원 원주시 호저면 호저로 429', lat: 37.411007, lng: 127.925675, approx: false },
  { work: 2,  address: '인천 영종구 영종대로 173 (운서동 3050-2)', lat: 37.493724, lng: 126.498486, approx: false },
  { work: 28, address: '서울 강서구 하늘길 177 (김포공항 인근)', lat: 37.556870, lng: 126.808872, approx: false },
  { work: 27, address: '경기 수원시 영통구 도청로 40 경기도서관', lat: 37.287905, lng: 127.053329, approx: false },
];
