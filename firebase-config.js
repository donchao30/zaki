// Zaki — configuration PUBLIQUE du projet Firebase (connexion Google / Facebook / Apple + sauvegarde en ligne).
// Ces valeurs ne sont pas des mots de passe : Firebase les prévoit visibles dans le jeu.
// Tant que apiKey est vide, la connexion reste désactivée et le jeu marche comme avant (invité).
// Où les trouver : console.firebase.google.com > ton projet > Paramètres du projet > Tes applications > Web (voir AUTH.md).
window.ZAKI_FIREBASE = {
  apiKey: 'AIzaSyAVG0ofvK07WKZnw2dQu2ZcD_IJ6z6RVdk',
  authDomain: 'zaki-14cfe.firebaseapp.com',
  projectId: 'zaki-14cfe',
  appId: '1:465976346725:web:6645edccbf2c307c3c5e8c',
  // connexion Google par redirection (appli web sur l'écran d'accueil iPhone, où la fenêtre de connexion ne revient pas au jeu)
  googleClientId: '465976346725-n1g4m10fnvl6kik5dacgfumt1f6db56q.apps.googleusercontent.com',
  googleRedirect: 'https://donchao30.github.io/zaki/',
  facebook: false // passer à true quand l'app Facebook est configurée dans Firebase (voir AUTH.md)
};

// Backend de révocation Sign in with Apple (validé par Ori le 30 décembre 2026).
window.ZAKI_APPLE_REVOKE_URL = 'https://zaki-api-donchao30.vercel.app';
