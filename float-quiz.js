const FAB_KEY = "mc-quiz-fab-hidden";

function initQuizFab() {
  const wrap = document.getElementById("quizFabWrap");
  const showBtn = document.getElementById("quizFabShow");
  const hideBtn = document.getElementById("quizFabHide");
  if (!wrap || !showBtn || !hideBtn) return;

  function setHidden(hidden) {
    wrap.classList.toggle("is-hidden", hidden);
    showBtn.hidden = !hidden;
    try {
      localStorage.setItem(FAB_KEY, hidden ? "1" : "0");
    } catch (e) {}
  }

  let hidden = false;
  try {
    hidden = localStorage.getItem(FAB_KEY) === "1";
  } catch (e) {}
  setHidden(hidden);

  hideBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    setHidden(true);
  });

  showBtn.addEventListener("click", () => {
    setHidden(false);
  });
}

document.addEventListener("DOMContentLoaded", initQuizFab);
