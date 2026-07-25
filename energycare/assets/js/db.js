/* ==========================================================================
   EnergyCare — Couche "base de données" 100% frontend (localStorage)
   Remplace complètement le backend PHP/MySQL de la version originale.
   Toutes les données sont stockées dans le localStorage du navigateur.
   ========================================================================== */

const DB_KEY = "energycare_db_v1";

var EC = window.EC || {};

EC.db = (function () {
  function seed() {
    return {
      users: [
        {
          id: 1,
          username: "admin",
          name: "Admin EnergyCare",
          email: "admin@energycare.dz",
          password: "admin123", // démo uniquement — jamais en clair en prod
          role: "admin",
          language: "fr",
        },
        {
          id: 2,
          username: "user_demo",
          name: "Utilisateur Démo",
          email: "user@energycare.dz",
          password: "user123",
          role: "user",
          language: "fr",
        },
      ],
      readings: [],
      bills: [],
      complaints: [],
      feedback: [],
      notifications: [
        { id: 1, user_id: null, global: 1, message: "Bienvenue sur EnergyCare ! / مرحبًا بكم في EnergyCare", is_read: 0 },
      ],
      userStates: [], // { user_id, state: 0|1 }
      locations: [], // { user_id, lat, lon }
      nextId: {
        users: 3,
        readings: 1,
        bills: 1,
        complaints: 1,
        feedback: 1,
        notifications: 2,
      },
    };
  }

  function load() {
    const raw = localStorage.getItem(DB_KEY);
    if (!raw) {
      const data = seed();
      save(data);
      return data;
    }
    try {
      return JSON.parse(raw);
    } catch (e) {
      const data = seed();
      save(data);
      return data;
    }
  }

  function save(data) {
    localStorage.setItem(DB_KEY, JSON.stringify(data));
  }

  function nextId(data, table) {
    const id = data.nextId[table] || 1;
    data.nextId[table] = id + 1;
    return id;
  }

  function reset() {
    const data = seed();
    save(data);
    return data;
  }

  return { load, save, nextId, reset, seed };
})();

EC.tariffs = { "كهرباء": 5, electricity: 5, "غاز": 4, gas: 4 };

window.EC = EC;
