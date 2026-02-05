function unlock() {
  const input = document.getElementById("password").value
    .toLowerCase()
    .replace(/\s/g, "");

  if (input === "cherie") {
    document.getElementById("lockScreen").style.display = "none";
    document.getElementById("site").classList.remove("hidden");
    hearts();
  } else {
    alert("That name belongs to my heart 🤎");
  }
}

function playMusic() {
  document.getElementById("music").play();
}

function openLetter() {
  document.getElementById("letter").classList.remove("hidden");
  hearts();
}

function valentine() {
  document.getElementById("valentineAnswer").classList.remove("hidden");

  // 💥 BIG CONFETTI + HEART EXPLOSION
  for (let i = 0; i < 100; i++) {
    const item = document.createElement("div");
    item.innerHTML = Math.random() > 0.5 ? "💗" : "🥹";
    item.style.position = "fixed";
    item.style.left = Math.random() * 100 + "vw";
    item.style.top = "-20px";
    item.style.fontSize = "32px";
    item.style.zIndex = "9999";
    document.body.appendChild(item);

    let fall = setInterval(() => {
      item.style.top = item.offsetTop + 7 + "px";
      if (item.offsetTop > window.innerHeight) {
        clearInterval(fall);
        item.remove();
      }
    }, 25);
  }
}

/* ❤️ FALLING HEARTS */
function hearts() {
  for (let i = 0; i < 30; i++) {
    const heart = document.createElement("div");
    heart.innerHTML = "❤️";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "-10px";
    heart.style.fontSize = "22px";
    heart.style.zIndex = "9999";
    document.body.appendChild(heart);

    let fall = setInterval(() => {
      heart.style.top = heart.offsetTop + 4 + "px";
      if (heart.offsetTop > window.innerHeight) {
        clearInterval(fall);
        heart.remove();
      }
    }, 30);
  }
}
