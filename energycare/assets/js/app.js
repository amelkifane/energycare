/* ==========================================================================
   EnergyCare — UI partagée (header, sidebar, footer, langue)
   ========================================================================== */

var EC = window.EC || {};

EC.ui = (function () {
  function basePathFor(role) {
    // role null => page racine ; 'user'/'admin' => à l'intérieur d'un sous-dossier
    return role ? "../" : "";
  }

  function renderHeader(section) {
    // section: 'user' | 'admin' | null (pages publiques)
    const mount = document.getElementById("app-header");
    if (!mount) return;
    const session = EC.auth.getSession();
    const base = section ? "../" : "";
    let links = "";

    if (session && session.role === "user") {
      links = `
        <a href="feedback.html" data-i18n="send_feedback"></a>
        <a href="complaints.html" data-i18n="send_complaint"></a>
        <a href="bills.html" data-i18n="view_and_pay_bills"></a>
        <a href="notifications.html" data-i18n="view_notifications"></a>
        <a href="service-status.html" data-i18n="service_status"></a>
        <a href="meter-reading.html" data-i18n="enter_meter_reading"></a>
        <a href="parametre.html" data-i18n="account_settings"></a>
        <a href="#" id="logout-link" data-i18n="logout"></a>`;
    } else if (session && session.role === "admin") {
      links = `
        <a href="feedback.html" style="font-size:18px;" data-i18n="manage_feedback"></a>
        <a href="complaints.html" style="font-size:18px;" data-i18n="manage_complaints"></a>
        <a href="bills.html" style="font-size:18px;" data-i18n="manage_bills"></a>
        <a href="notification.html" style="font-size:18px;" data-i18n="send_notifications"></a>
        <a href="service-status.html" style="font-size:18px;" data-i18n="monitor_service_status"></a>
        <a href="meter-reading.html" style="font-size:18px;" data-i18n="review_meter_readings"></a>
        <a href="parametre.html" style="font-size:18px;" data-i18n="account_settings"></a>
        <a href="#" id="logout-link" style="font-size:18px;" data-i18n="logout"></a>`;
    }

    mount.innerHTML = `
      <header>
        <div class="logo-container">
          <img src="${base}assets/images/logo.png" alt="EnergyCare Logo" class="logo" />
          <h1 data-i18n="app_name"></h1>
        </div>
        <nav>
          <button id="menu-button">&#9776;</button>
          <button id="lang-switch" class="lang-switch-btn" type="button" title="AR / FR" style="position:fixed; top:14px; z-index:1001; ${document.documentElement.dir === 'rtl' ? 'left' : 'right'}:60px; background:var(--accent); color:#1d2b26; border:none; border-radius:8px; padding:8px 12px; font-weight:700; cursor:pointer;">AR / FR</button>
          <div id="Sidebar" class="sidebar">
            <a href="javascript:void(0)" class="closebtn" id="closeNav">&times;</a>
            ${links}
          </div>
        </nav>
      </header>`;

    document.getElementById("menu-button").addEventListener("click", () => {
      document.getElementById("Sidebar").style.width = "250px";
    });
    document.getElementById("closeNav").addEventListener("click", () => {
      document.getElementById("Sidebar").style.width = "0";
    });
    document.getElementById("lang-switch").addEventListener("click", () => {
      const next = EC.i18n.getLang() === "ar" ? "fr" : "ar";
      EC.i18n.setLang(next);
      // repositionne le bouton selon la nouvelle direction
      renderHeader(section);
    });

    const logoutLink = document.getElementById("logout-link");
    if (logoutLink) {
      logoutLink.addEventListener("click", (e) => {
        e.preventDefault();
        EC.auth.logout();
        window.location.href = base + "login.html";
      });
    }
  }

  function renderFooter() {
    const mount = document.getElementById("app-footer");
    if (!mount) return;
    mount.innerHTML = `
      <footer>
        <div class="footer-content">
          <p>© ${new Date().getFullYear()} EnergyCare — <span data-i18n="tagline"></span></p>
        </div>
      </footer>`;
  }

  function toast(message) {
    const el = document.createElement("div");
    el.className = "notification";
    el.textContent = message;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 4000);
  }

  return { renderHeader, renderFooter, toast };
})();

window.EC = EC;

document.addEventListener("DOMContentLoaded", () => {
  EC.i18n.init();
});
