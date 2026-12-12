(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const PHONE = '0889 716 262', TEL = '0889716262';

  /* ---------- Dữ liệu dịch vụ (tất cả giá: Liên hệ) ---------- */
  const GROUPS = [
    { slug: 'cham-soc-da', name: 'Chăm sóc da', img: 'img/skin.jpg', icon: '❀', tagline: 'Làn da khỏe đẹp – Tự tin tỏa sáng',
      desc: 'Làm sạch, tái tạo, phục hồi và nuôi dưỡng làn da khỏe đẹp.',
      items: [
        { n: 'Chăm sóc da cơ bản', b: ['Làm sạch da', 'Cân bằng ẩm', 'Dưỡng ẩm, giúp da mềm mịn'] },
        { n: 'Chăm sóc da chuyên sâu', b: ['Làm sạch – tái tạo – phục hồi da', 'Cung cấp dưỡng chất', 'Giúp da sáng khỏe, đều màu'] },
        { n: 'Lấy mụn', b: ['Làm sạch bã nhờn, bụi bẩn', 'Lấy nhân mụn an toàn', 'Se khít lỗ chân lông, giảm thâm'] },
        { n: 'Tẩy nốt ruồi', b: ['An toàn, không đau', 'Không để lại sẹo', 'Làn da mịn màng, đều màu'] }
      ] },
    { slug: 'goi-dau', name: 'Gội đầu', img: 'img/hair.jpg', icon: '❧', tagline: 'Thư giãn da đầu – Nuôi dưỡng mái tóc',
      desc: 'Gội đầu thảo dược, thư giãn da đầu, nuôi dưỡng mái tóc chắc khỏe.',
      items: [
        { n: 'Gội cơ bản', b: ['Làm sạch tóc và da đầu', 'Thư giãn nhẹ nhàng'] },
        { n: 'Gội chăm sóc', b: ['(Đắp mặt nạ, chăm sóc da đầu, chăm sóc tóc)', 'Làm sạch sâu da đầu', 'Dưỡng tóc, mềm mượt', 'Thư giãn, thư thái'] },
        { n: 'Gội dưỡng sinh', b: ['(Chăm sóc da đầu, chăm sóc cổ, vai, gáy, chăm sóc tóc, chăm sóc da mặt, đắp mặt nạ, cạo râu, tỉa lông mày, tỉa lông mũi)', 'Thư giãn toàn diện', 'Lưu thông khí huyết', 'Tái tạo năng lượng'] },
        { n: 'Xông đầu dưỡng sinh', b: ['Thải độc da đầu', 'Giảm căng thẳng, mệt mỏi', 'Kích thích mọc tóc'] }
      ] },
    { slug: 'tha-long-co-the', name: 'Thả lỏng cơ thể', img: 'img/body.jpg', icon: '✿', tagline: 'Thả lỏng cơ thể – Đánh thức năng lượng',
      desc: 'Cổ, vai, gáy, tay chân, lưng và toàn thân (kèm giảm béo) – nhẹ nhàng, thư thái.',
      items: [
        { n: 'Cổ, vai, gáy', b: ['Giảm đau mỏi, căng cứng', 'Lưu thông khí huyết', 'Thư giãn tinh thần'] },
        { n: 'Tay và chân', b: ['Khắc phục tình trạng tê bì tay, chân', 'Giảm mệt mỏi, tê nhức', 'Giúp cơ thể nhẹ nhàng'] },
        { n: 'Lưng', b: ['Giảm đau nhức', 'Cải thiện tình trạng cơ căng cứng, nhức mỏi đĩa đệm', 'Lưu thông khí huyết'] },
        { n: 'Toàn thân', b: ['Đả thông kinh lạc toàn thân', 'Giảm béo, săn chắc vóc dáng', 'Cải thiện tình trạng mất ngủ', 'Cải thiện tình trạng đau nhức mỏi toàn thân', 'Cải thiện tình trạng tê bì tay chân', 'Giúp cơ thể thư giãn nhẹ nhàng và thoải mái', 'Tái tạo năng lượng sau những ngày làm việc mệt mỏi'] }
      ] },
    { slug: 'mat', name: 'Mắt', img: 'img/eyes.jpg', icon: '◉', tagline: 'Đôi mắt thư giãn – Rạng rỡ trẻ trung',
      desc: 'Phun sương tinh dầu thảo dược và trẻ hóa vùng da mắt.',
      items: [
        { n: 'Phun sương tinh dầu thảo dược quanh vùng da mắt', b: ['Hương thảo dược dịu nhẹ, thư giãn đôi mắt', 'Giảm cảm giác mỏi mắt, nặng mi', 'Cấp ẩm, làm dịu vùng da quanh mắt'] },
        { n: 'Trẻ hóa (làm đẹp) vùng da mắt', b: ['Nuôi dưỡng, săn chắc vùng da mắt', 'Giúp vùng da mắt tươi sáng, mịn màng', 'Làm đẹp, trẻ hóa đôi mắt'] }
      ] }
  ];
  const ALL = GROUPS.flatMap(g => g.items.map(i => i.n));
  const link = g => `dich-vu-${g.slug}.html`;
  const page = document.body.dataset.page || 'home';
  const file = location.pathname.split('/').pop() || 'index.html';

  /* ---------- Header / Footer ---------- */
  const NAV = [['index.html', 'Trang chủ'], ['gioi-thieu.html', 'Về chúng tôi'], ['dich-vu.html', 'Dịch vụ'], ['uu-dai.html', 'Bảng giá & Ưu đãi'], ['danh-gia.html', 'Đánh giá'], ['chinh-sach.html', 'Chính sách'], ['lien-he.html', 'Liên hệ']];
  const isActive = h => h === file || (h === 'dich-vu.html' && file.startsWith('dich-vu')) || (h === 'index.html' && file === '');
  document.body.insertAdjacentHTML('afterbegin', `
  <svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="logo-mark" viewBox="0 0 64 64">
    <circle cx="32" cy="32" r="30" fill="none" stroke="currentColor" stroke-width="2"/>
    <circle cx="32" cy="32" r="26.5" fill="none" stroke="#E3A93B" stroke-width="1"/>
    <g fill="currentColor" fill-opacity=".18" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round">
      <ellipse cx="32" cy="46" rx="5.5" ry="15" transform="rotate(-62 32 46)"/><ellipse cx="32" cy="46" rx="5.5" ry="15" transform="rotate(62 32 46)"/>
      <ellipse cx="32" cy="46" rx="6" ry="17" transform="rotate(-32 32 46)"/><ellipse cx="32" cy="46" rx="6" ry="17" transform="rotate(32 32 46)"/>
      <ellipse cx="32" cy="46" rx="6.5" ry="19"/></g>
    <path d="M18 50 Q32 55 46 50" fill="none" stroke="#E3A93B" stroke-width="1.8" stroke-linecap="round"/></symbol></svg>
  <header class="header"><div class="container nav">
    <a href="index.html" class="logo" aria-label="ANHSPA – Trang chủ"><img class="logo-mark" src="img/logo.jpg" alt="Logo ANHSPA"><span class="logo-text"><b>ANHSPA</b><small>Năng lực làm lên thương hiệu</small></span></a>
    <nav id="menu" class="menu" aria-label="Menu chính">${NAV.map(([h, t]) => `<a href="${h}"${isActive(h) ? ' class="active"' : ''}>${t}</a>`).join('')}<a href="dat-lich.html" class="btn btn-gold menu-cta">ĐẶT LỊCH NGAY</a></nav>
    <a href="dat-lich.html" class="btn btn-gold header-cta">ĐẶT LỊCH NGAY</a>
    <button class="burger" id="burger" aria-label="Mở menu"><span></span><span></span><span></span></button>
  </div></header>`);
  document.body.insertAdjacentHTML('beforeend', `
  <footer class="footer"><div class="container footer-grid">
    <div><a href="index.html" class="logo"><img class="logo-mark" src="img/logo.jpg" alt="Logo ANHSPA"><span class="logo-text"><b>ANHSPA</b><small>Năng lực làm lên thương hiệu</small></span></a>
      <p class="slogan">Dưỡng ngọc từ tâm – Tỏa sáng nét đẹp thuần khiết.</p>
      <div class="social"><a href="https://facebook.com" target="_blank" rel="noopener">Facebook</a><a href="https://tiktok.com" target="_blank" rel="noopener">TikTok</a><a href="https://zalo.me/${TEL}" target="_blank" rel="noopener">Zalo</a></div></div>
    <div><h3>Liên hệ</h3>
      <p>📍 Số 50A, ngõ 40 đường Chiến Thắng, khu gia đình tượng đài không quân 371, xã Sóc Sơn, Hà Nội</p>
      <p>📞 Hotline/Zalo: <a href="tel:${TEL}"><b>${PHONE}</b></a></p>
      <h3>Giờ mở cửa</h3><p>08:00 – 22:00, tất cả các ngày trong tuần</p>
      <p><a href="lien-he.html"><b>Xem bản đồ chỉ đường →</b></a></p></div>
    <div><h3>Chính sách</h3><ul class="policy-links">${POLICY_ORDER.map(k => `<li><a href="chinh-sach.html?p=${k}">${POLICIES[k].title}</a></li>`).join('')}</ul></div>
  </div><div class="copy">© 2026 ANHSPA. Mọi quyền được bảo lưu.</div></footer>
  <div class="fab">
    <a class="fab-btn fab-call" href="tel:${TEL}" aria-label="Gọi hotline">📞</a>
    <a class="fab-btn fab-zalo" href="https://zalo.me/${TEL}" target="_blank" rel="noopener" aria-label="Nhắn Zalo">Zalo</a>
    <a class="fab-btn fab-mess" href="https://m.me/" target="_blank" rel="noopener" aria-label="Messenger">💬</a>
    <button class="fab-btn fab-top" id="toTop" aria-label="Lên đầu trang">↑</button></div>`);

  const menu = $('#menu'), toTop = $('#toTop');
  $('#burger').addEventListener('click', () => menu.classList.toggle('open'));
  addEventListener('scroll', () => toTop.classList.toggle('show', scrollY > 500), { passive: true });
  toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- Tiles dịch vụ (trang chủ + tổng quan dịch vụ) ---------- */
  const tilesEl = $('[data-tiles]');
  if (tilesEl) tilesEl.innerHTML = GROUPS.map(g => `
    <a class="tile reveal" href="${link(g)}"><img loading="lazy" src="${g.img}" alt="${g.name}">
      <div class="tile-body"><h3>${g.name}</h3><p>${g.tagline}. ${g.desc}</p><span class="more">Xem chi tiết →</span></div></a>`).join('');

  /* ---------- Trang chi tiết nhóm dịch vụ ---------- */
  const gi = document.body.dataset.group;
  if (gi !== undefined) {
    const g = GROUPS[+gi], box = $('#groupView');
    $('#groupNav').innerHTML = GROUPS.map((x, i) => `<a href="${link(x)}" class="${i === +gi ? 'active' : ''}">${x.name}</a>`).join('');
    box.innerHTML = `
      <div class="group-head" style="background-image:linear-gradient(90deg,rgba(255,250,236,.93),rgba(255,236,190,.55) 60%,rgba(255,230,160,.1)),url('${g.img}')">
        <span class="g-icon">${g.icon}</span><div><h2>${+gi + 1}. ${g.name}</h2><p>${g.tagline}</p></div></div>
      <div class="svc-list">${g.items.map(s => `
        <article class="svc"><div><h3>${s.n}</h3><ul>${s.b.map(x => `<li>${x}</li>`).join('')}</ul></div>
          <a class="btn btn-gold" href="dat-lich.html?dv=${encodeURIComponent(s.n)}">Liên hệ</a></article>`).join('')}</div>
      <div class="cta-band"><p>Liên hệ để được tư vấn và báo giá phù hợp với bạn</p>
        <a class="btn btn-jade" href="tel:${TEL}">📞 Gọi ${PHONE}</a><a class="btn btn-gold" href="dat-lich.html">Đặt lịch tư vấn miễn phí</a></div>`;
  }

  /* ---------- Chính sách ---------- */
  if (page === 'policy') {
    const k = new URLSearchParams(location.search).get('p');
    const list = $('#policyList'), doc = $('#policyDoc');
    if (k && POLICIES[k]) {
      $('#pTitle').textContent = POLICIES[k].title;
      document.title = POLICIES[k].title + ' | ANHSPA';
      $('#pCrumbWrap').textContent = ' / ' + POLICIES[k].title;
      list.hidden = true;
      doc.innerHTML = `<div class="policy-doc">${POLICIES[k].html}</div>
        <div class="policy-other">${POLICY_ORDER.map(x => `<a href="chinh-sach.html?p=${x}" class="${x === k ? 'active' : ''}">${POLICIES[x].title}</a>`).join('')}</div>`;
    } else {
      list.innerHTML = POLICY_ORDER.map((x, i) => `<a class="policy-card reveal" href="chinh-sach.html?p=${x}"><h3>${i + 1}. ${POLICIES[x].title}</h3><span class="more">Đọc chi tiết →</span></a>`).join('');
    }
  }

  /* ---------- Form đặt lịch ---------- */
  const form = $('#bookingForm');
  if (form) {
    const sel = $('#serviceSelect');
    sel.innerHTML += GROUPS.map(g => `<optgroup label="${g.name}">${g.items.map(s => `<option value="${s.n}">${s.n}</option>`).join('')}</optgroup>`).join('')
      + `<optgroup label="Ưu đãi"><option value="Trải nghiệm liệu trình chăm sóc đặc biệt">Trải nghiệm liệu trình chăm sóc đặc biệt</option></optgroup>`;
    const dv = new URLSearchParams(location.search).get('dv');
    if (dv) sel.value = dv;
    const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    $('#dateInput').min = d.toISOString().split('T')[0];
    const msg = $('#formMsg');
    form.addEventListener('submit', e => {
      e.preventDefault();
      let ok = true;
      $$('input,select,textarea', form).forEach(f => {
        const bad = f.required && (f.type === 'checkbox' ? !f.checked : !f.value.trim()) || (f.name === 'phone' && f.value && !/^(0|\+84)\d{8,10}$/.test(f.value.replace(/\s/g, '')));
        f.classList.toggle('invalid', !!bad); if (bad) ok = false;
      });
      msg.className = 'form-msg';
      if (!ok) { msg.textContent = 'Vui lòng điền đầy đủ và đúng thông tin các mục bắt buộc.'; msg.classList.add('err'); return; }
      const data = Object.fromEntries(new FormData(form));
      console.log('Booking payload:', data);
      /* TODO: gửi dữ liệu thật (API riêng / Google Apps Script / Formspree / Zalo OA webhook) */
      msg.textContent = `Cảm ơn ${data.name}! ANHSPA sẽ gọi xác nhận lịch ${data.date} (${data.time}) trong 15 phút.`;
      form.reset();
    });
  }

  /* ---------- Countdown ---------- */
  if ($('#cd-d')) {
    let dl = +localStorage.getItem('anh_deadline');
    if (!dl || dl < Date.now()) { dl = Date.now() + 7 * 864e5; localStorage.setItem('anh_deadline', dl); }
    const pad = n => String(n).padStart(2, '0');
    const tick = () => {
      const diff = Math.max(dl - Date.now(), 0);
      $('#cd-d').textContent = pad(Math.floor(diff / 864e5));
      $('#cd-h').textContent = pad(Math.floor(diff % 864e5 / 36e5));
      $('#cd-m').textContent = pad(Math.floor(diff % 36e5 / 6e4));
      $('#cd-s').textContent = pad(Math.floor(diff % 6e4 / 1e3));
    };
    tick(); setInterval(tick, 1000);
  }

  /* ---------- Before/After ---------- */
  $$('.ba').forEach(ba => { const r = $('input', ba); r.addEventListener('input', () => ba.style.setProperty('--pos', r.value + '%')); });

  /* ---------- Reveal ---------- */
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: .12 });
  $$('.section-head,.about-grid>div,.value,.adv li,.review,.ba,.photos img,.tile,.policy-card,.info-card').forEach(el => { el.classList.add('reveal'); io.observe(el); });
})();
