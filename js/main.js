// 공통 헤더/푸터 삽입
(function () {
  const LOGO = 'img/logo-white.png';
  const menus = [
    ['About', 'about.html'],
    ['People', 'people.html'],
    ['Works', 'works.html'],
    ['Contact', 'contact.html'],
    ['Map', 'map.html'],
    ['Recruiting', 'recruiting.html'],
  ];
  const current = location.pathname.split('/').pop() || 'index.html';

  const header = document.createElement('header');
  header.className = 'site-header';
  header.innerHTML = `
    <a class="logo" href="index.html"><img src="${LOGO}" alt="(주)디마건축사사무소"></a>
    <button class="menu-toggle" aria-label="메뉴"><span></span></button>
    <ul class="gnb">
      ${menus.map(([t, h]) => `<li><a href="${h}" class="${h === current ? 'active' : ''}">${t}</a></li>`).join('')}
    </ul>`;
  document.body.prepend(header);
  header.querySelector('.menu-toggle').addEventListener('click', () =>
    header.querySelector('.gnb').classList.toggle('open'));

  const footer = document.createElement('footer');
  footer.className = 'site-footer';
  footer.textContent = 'd.MA Architecture © 2021';
  document.body.append(footer);
})();
