const square = document.createElement("div");
document.body.appendChild(square);
let size = 100;
let grow = true;
square.style.height = size + "px";

square.style.width = size + "px";
square.style.backgroundColor = "red";

//Maksymalna wielkość kwadratu
//inner.innerWidth * 0.5

window.addEventListener("scroll", () => {
  if (grow) {
    size += 5;
    square.style.width = size + "px";
    square.style.height = size + "px";
  } else {
    size -= 5;
    square.style.width = size + "px";
    square.style.height = size + "px";
  }

  if (size >= window.innerWidth / 2) {
    grow = false;
  } else if (size <= 0) {
    grow = true;
  }
});
