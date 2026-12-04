/* 방문자 분석 보조 스크립트 (모든 페이지에서 불러옴)
 * - Google 태그(G-4BS2WVFW9C)는 각 페이지 <head>에 직접 들어 있습니다.
 * - 여기서는 ① 전화·문자·리뷰 버튼 클릭을 Google 애널리틱스 이벤트로 보내고
 *   ② 네이버 애널리틱스를 불러옵니다.
 * - ?notrack=1 로 제외한 기기는 아무것도 보내지 않습니다.
 */
(function () {
  if (window.KJ_NOTRACK) return; // 집계 제외 기기

  // ① 클릭 이벤트: 전화(phone_call), 문자(sms_click), 리뷰(review_click), 블로그(blog_click)
  function where(a) {
    if (a.closest('.mbar')) return 'mobile_bar';
    if (a.closest('.page-head, .hero')) return 'top';
    if (a.closest('#contact')) return 'contact';
    if (a.closest('.float-blog')) return 'floating';
    return 'other';
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || typeof window.gtag !== 'function') return;
    var href = a.getAttribute('href') || '';
    var name = null;
    if (href.indexOf('tel:') === 0) name = 'phone_call';
    else if (href.indexOf('sms:') === 0) name = 'sms_click';
    else if (/^\/(naver-)?review/.test(href)) name = 'review_click';
    else if (href.indexOf('blog.naver.com') !== -1) name = 'blog_click';
    if (!name) return;
    window.gtag('event', name, {
      link_location: where(a),
      link_url: href,
      page_path: location.pathname,
      transport_type: 'beacon'
    });
  }, true);

  // ② 네이버 애널리틱스
  var NAVER_ID = '8dd4d50bdb3b98';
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
