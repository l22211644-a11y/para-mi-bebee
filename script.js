setInterval(() => {
  const corazon = document.createElement("div");
  corazon.className = "corazon";
  corazon.innerHTML = "❤️";
  corazon.style.left = Math.random() * 100 + "vw";
  corazon.style.fontSize = (20 + Math.random() * 20) + "px";
  document.body.appendChild(corazon);

  setTimeout(() => {
    corazon.remove();
  }, 6000);
}, 250);
