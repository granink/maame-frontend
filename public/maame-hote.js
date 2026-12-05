// Maame : pose data-maame sur <html> avant le premier affichage, pour que globals.css applique les règles propres à Maame.
// Dans ce dépôt, toutes les adresses sont celles de Maame.
(function () {
  try {
    document.documentElement.setAttribute("data-maame", "1");
  } catch (e) {}
})();
