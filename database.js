// database.js - SQLite avec sqlite3 (pas de compilation requise sur Windows)
const sqlite3 = require('sqlite3').verbose();
const path    = require('path');
const bcrypt  = require('bcryptjs');

const DB_PATH = path.join(__dirname, 'lost_found.db');
const db = new sqlite3.Database(DB_PATH);

db.run_p = (sql, params=[]) => new Promise((res,rej) => db.run(sql, params, function(err){ err ? rej(err) : res(this); }));
db.get_p = (sql, params=[]) => new Promise((res,rej) => db.get(sql, params, (err,row) => err ? rej(err) : res(row)));
db.all_p = (sql, params=[]) => new Promise((res,rej) => db.all(sql, params, (err,rows) => err ? rej(err) : res(rows)));

db.serialize(() => {
  db.run(`PRAGMA foreign_keys = ON`);

  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nom TEXT NOT NULL, email TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL, role TEXT NOT NULL DEFAULT 'user',
    telephone TEXT DEFAULT '',
    created_at TEXT NOT NULL DEFAULT (datetime('now')))`);
  // Migration : ajouter telephone si absent (pour bases de données existantes)
  db.run("ALTER TABLE users ADD COLUMN telephone TEXT DEFAULT ''", () => {});

  db.run(`CREATE TABLE IF NOT EXISTS annonces (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL, type TEXT NOT NULL,
    titre TEXT NOT NULL, categorie TEXT NOT NULL,
    description TEXT NOT NULL, lieu TEXT NOT NULL,
    date_objet TEXT NOT NULL, image TEXT,
    statut TEXT NOT NULL DEFAULT 'en_attente',
    created_at TEXT NOT NULL DEFAULT (datetime('now')))`);
  db.run(`CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    expediteur_id INTEGER NOT NULL, destinataire_id INTEGER NOT NULL,
    contenu TEXT NOT NULL, lu INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now')))`);
  db.run(`CREATE TABLE IF NOT EXISTS notifications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL, type TEXT NOT NULL,
    titre TEXT NOT NULL, texte TEXT NOT NULL,
    lu INTEGER NOT NULL DEFAULT 0, annonce_id INTEGER,
    created_at TEXT NOT NULL DEFAULT (datetime('now')))`);

  db.get('SELECT id FROM users WHERE email = ?', ['admin@univ-tlemcen.dz'], (err, row) => {
    if (!row) {
      const hash = bcrypt.hashSync('Admin123!', 10);
      db.run('INSERT INTO users (nom,email,password,role) VALUES (?,?,?,?)',
        ['Administrateur','admin@univ-tlemcen.dz',hash,'admin']);
    }
  });
  db.get('SELECT id FROM users WHERE email = ?', ['demo@univ-tlemcen.dz'], (err, row) => {
    if (!row) {
      const hash = bcrypt.hashSync('Demo123!', 10);
      db.run('INSERT INTO users (nom,email,password,role) VALUES (?,?,?,?)',
        ['Etudiant Demo','demo@univ-tlemcen.dz',hash,'user'], function(err){
          if(err) return;
          const uid = this.lastID;
          db.run(`INSERT INTO annonces (user_id,type,titre,categorie,description,lieu,date_objet,statut) VALUES (?,?,?,?,?,?,?,?)`,
            [uid,'perdu','Carte etudiant','Documents','Carte trouvee dans le departement des Sciences.','Departement Sciences','2026-02-12','en_attente']);
          db.run(`INSERT INTO annonces (user_id,type,titre,categorie,description,lieu,date_objet,statut) VALUES (?,?,?,?,?,?,?,?)`,
            [uid,'perdu','Cle de voiture','Accessoires','Cle trouvee pres du parking.','Parking','2026-02-18','en_attente']);
          db.run(`INSERT INTO annonces (user_id,type,titre,categorie,description,lieu,date_objet,statut) VALUES (?,?,?,?,?,?,?,?)`,
            [uid,'trouve','Telephone Samsung','Electronique','Telephone trouve dans la bibliotheque.','Bibliotheque','2026-02-15','approuve']);
          db.run(`INSERT INTO annonces (user_id,type,titre,categorie,description,lieu,date_objet,statut) VALUES (?,?,?,?,?,?,?,?)`,
            [uid,'trouve','Lunettes noires','Accessoires','Lunettes trouvees dans la cafeteria.','Cafeteria','2026-02-20','approuve']);
        });
    }
  });
});

console.log('Base de donnees initialisee :', DB_PATH);
module.exports = db;
