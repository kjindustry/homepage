/* 네이버 애널리틱스
 * (Google 태그는 각 페이지 <head>에 직접 들어 있습니다)
 * 아래 ID만 발급받은 값으로 바꾸면 모든 페이지에 적용됩니다.
 * 기본값(NAVER_ID_HERE)이면 로드되지 않습니다.
 */
(function () {
  var NAVER_ID = '8dd4d50bdb3b98'; // 네이버 애널리틱스 사이트 ID

  if (!NAVER_ID || NAVER_ID === 'NAVER_ID_HERE') return;
  if (window.KJ_NOTRACK) return; // 집계 제외 기기 (?notrack=1)

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://wcs.pstatic.net/wcslog.js';
  s.onload = function () {
    window.wcs_add = window.wcs_add || {};
    window.wcs_add['wa'] = NAVER_ID;
    if (window.wcs) window.wcs_do();
  };
  document.head.appendChild(s);
})();
