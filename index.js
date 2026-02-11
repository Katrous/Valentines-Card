const noContainer = document.querySelector(".no-button-container");

noContainer.addEventListener("mouseenter", () => {
  const x = Math.random() * 500 - 350;
  const y = Math.random() * 400 - 300;

  noContainer.style.transform = `translate(${x}px, ${y}px)`;
});

const yesButton = document.querySelector(".yes-button");

yesButton.addEventListener("click", () => {
  const gif = document.getElementById("message-gif");

  gif.src = "yes.gif";

  const message = document.querySelector(".message-card p");
  message.textContent = "Thank you for being my valentine baby! <3";
  message.style.fontSize = "2em";
});