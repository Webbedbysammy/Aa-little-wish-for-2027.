const wishButton = document.getElementById("wishButton");
const wishMessage = document.getElementById("wishMessage");

wishButton.addEventListener("click", function () {
  wishMessage.textContent =
    "May 2027 bring you unexpected blessings, genuine happiness, beautiful opportunities and countless reasons to smile. You deserve a beautiful year! ♡";

  wishButton.textContent = "Happy New Year! ✨";

  for (let i = 0; i < 50; i++) {
    const confetti = document.createElement("div");

    confetti.textContent = "✦";
    confetti.classList.add("confetti");

    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.animationDuration = Math.random() * 3 + 2 + "s";

    document.body.appendChild(confetti);

    setTimeout(() => {
      confetti.remove();
    }, 5000);
  }
});
