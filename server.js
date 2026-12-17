const express      = require('express');
const path         = require('path');
const cookieParser = require('cookie-parser');
const cors         = require('cors');
const fs           = require('fs');

const app  = express();
const PORT = process.env.PORT || 5000;

// Créer le dossier uploads s'il n'existe pas
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);

app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use('/uploads', express.static(uploadsDir));
// Désactiver le cache navigateur pour les fichiers HTML
app.use((req, res, next) => {
  if (req.url.endsWith('.html') || req.url === '/') {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
    res.setHeader('Pragma', 'no-cache');
  }
  next();
});
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/auth',          require('./routes/auth'));
app.use('/api/annonces',      require('./routes/annonces'));
app.use('/api/messages',      require('./routes/messages'));
app.use('/api/notifications', require('./routes/notifications'));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'accueil.html'));
});

// Gestionnaire 404 — doit être en dernier
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'public', 'accueil.html'));
});

app.listen(PORT, () => {
  console.log(`\n🚀 Serveur Lost & Found : http://localhost:${PORT}`);
  console.log(`\n   Admin   : admin@univ-tlemcen.dz / Admin123!`);
  console.log(`   Etudiant: demo@univ-tlemcen.dz  / Demo123!\n`);
});
