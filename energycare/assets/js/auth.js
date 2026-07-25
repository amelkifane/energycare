/* ==========================================================================
   EnergyCare — Authentification frontend (localStorage)
   ========================================================================== */

var EC = window.EC || {};
const SESSION_KEY = "energycare_session_v1";

EC.auth = (function () {
  function getSession() {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch (e) {
      return null;
    }
  }

  function setSession(session) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY);
  }

  function login(email, password) {
    const data = EC.db.load();
    const user = data.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (!user) return { ok: false, error: "email_not_found" };
    if (user.password !== password) return { ok: false, error: "wrong_password" };
    setSession({
      user_id: user.id,
      user_name: user.username,
      role: user.role,
      email: user.email,
      lang: user.language || "fr",
    });
    return { ok: true, user };
  }

  function register(name, email, password) {
    const data = EC.db.load();
    const exists = data.users.some((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) return { ok: false, error: "error_email_exists" };
    const id = EC.db.nextId(data, "users");
    const user = {
      id,
      username: name,
      name,
      email,
      password,
      role: "user",
      language: EC.i18n.getLang(),
    };
    data.users.push(user);
    EC.db.save(data);
    return { ok: true, user };
  }

  // Protège une page : rôle requis ('user' | 'admin' | null pour "connecté peu importe le rôle")
  function requireAuth(role, redirectPrefix) {
    const session = getSession();
    const prefix = redirectPrefix || "";
    if (!session) {
      window.location.href = prefix + "login.html";
      return null;
    }
    if (role && session.role !== role) {
      window.location.href = prefix + (session.role === "admin" ? "admin/index.html" : "user/index.html");
      return null;
    }
    return session;
  }

  function currentUser() {
    const session = getSession();
    if (!session) return null;
    const data = EC.db.load();
    return data.users.find((u) => u.id === session.user_id) || null;
  }

  return { getSession, setSession, logout, login, register, requireAuth, currentUser };
})();

window.EC = EC;
