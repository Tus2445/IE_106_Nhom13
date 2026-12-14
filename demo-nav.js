(function () {
  const cur = location.pathname.split('/').slice(-2, -1)[0] || '';

  // 1. Add graceful demo feedback for plain <form> elements without custom submit handlers
  const unhandledFormPages = [
    'h_i_p_v_s_n_ph_m_desktop_bibocare',
    'li_n_h_bibocare_desktop_bibocare',
    'nh_gi_s_n_ph_m_desktop_bibocare',
  ];
  if (unhandledFormPages.includes(cur)) {
    document.querySelectorAll('form').forEach((form) => {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        form.reset();
        let toast = document.getElementById('bc-form-toast');
        if (!toast) {
          toast = document.createElement('div');
          toast.id = 'bc-form-toast';
          toast.style.cssText =
            "position:fixed;top:24px;right:24px;z-index:99999;background:#006b5d;color:#fff;padding:12px 18px;border-radius:10px;font:600 14px/1.4 'Plus Jakarta Sans',sans-serif;box-shadow:0 10px 28px rgba(0,0,0,.18);transition:opacity .3s;";
          document.body.appendChild(toast);
        }
        toast.textContent =
          '✓ Đã gửi thành công! Cảm ơn bạn đã đóng góp cùng BiboCare.';
        toast.style.opacity = '1';
        clearTimeout(toast._t);
        toast._t = setTimeout(() => {
          toast.style.opacity = '0';
        }, 3200);
      });
    });
  }

  // 2. Show Admin switch button fixed in the Top Utility Bar (top-right) on Customer Portal pages
  if (cur.includes('admin')) return;

  const link = document.createElement('a');
  link.href = '../t_ng_quan_qu_n_tr_bibocare_admin/index.html';
  link.textContent = 'Quản trị Admin ↗';
  link.title = 'Chuyển sang Cổng Quản Trị BiboCare Admin';

  const topBarRow = document.querySelector('header > div:first-child > div');
  if (topBarRow && topBarRow.children.length >= 2) {
    link.style.cssText =
      "display:inline-flex;align-items:center;gap:4px;background:#A43245;color:#fff;text-decoration:none;border-radius:9999px;padding:3px 10px;font:600 11px/1.3 'Plus Jakarta Sans',sans-serif;white-space:nowrap;transition:opacity .2s;";
    link.addEventListener('mouseenter', () => { link.style.opacity = '0.88'; });
    link.addEventListener('mouseleave', () => { link.style.opacity = '1'; });
    topBarRow.lastElementChild.appendChild(link);
  } else {
    link.style.cssText =
      "position:fixed;top:12px;right:16px;z-index:99999;background:#A43245;color:#fff;text-decoration:none;border-radius:9999px;padding:6px 12px;font:600 12px/1 'Plus Jakarta Sans',sans-serif;box-shadow:0 4px 12px rgba(0,0,0,.15);transition:opacity .2s;";
    link.addEventListener('mouseenter', () => { link.style.opacity = '0.88'; });
    link.addEventListener('mouseleave', () => { link.style.opacity = '1'; });
    document.body.appendChild(link);
  }
})();
