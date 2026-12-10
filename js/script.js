// Animation du rapport d’analyse : le bouton relance l’affichage des lignes.
document.addEventListener("DOMContentLoaded", () => {
  const terminal = document.getElementById("code");
  const rerunButton = document.getElementById("rerun");

  if (!terminal || !rerunButton) return;

  rerunButton.addEventListener("click", () => {
    terminal.classList.remove("run");
    // Force le navigateur à recalculer l'animation avant de la relancer.
    void terminal.offsetWidth;
    terminal.classList.add("run");
  });
});
