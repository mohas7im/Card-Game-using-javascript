const cardContainer = document.getElementById("card-container");
let imgElements = [];
let OKOK = "images/download.jpeg";
for (let i = 0; i < 16; i++) {
  let card = document.createElement("div");
  card.classList.add(`card`);
  let img = document.createElement("img");
  img.src = OKOK;
  cardContainer.appendChild(card);
  card.appendChild(img);
  imgElements.push(img);
}
// --------------------------------------------------

let tempImg = [];
for (let i = 0; i <= 7; i++) {
  tempImg.push(`images/smp${i}.jpeg`);
}

// ======================================================

for (let i = 0; i <= 7; i++) {
  tempImg.push(tempImg[i]);
}
console.log(tempImg);
// '''''''''''''''''''''''''''''''''''''''''''''''''

function shuffleArray(inputArr) {
  for (let i = inputArr.length - 1; i >= 0; i--) {
    var randomIndex = Math.floor(Math.random() * (i + 1));

    var randomItem = inputArr[randomIndex];
    inputArr[randomIndex] = inputArr[i];
    inputArr[i] = randomItem;
  }
  console.log(inputArr);
}

shuffleArray(tempImg);

let firstCard = null;
let secondCard = null;
let stopClick = false;

tempImg.forEach((image, index) => {
  imgElements[index].src = OKOK;

  imgElements[index].addEventListener("click", () => {
    if (stopClick) return;

    if (index == firstCard) return;

    imgElements[index].src = image;

    if (firstCard == null) {
      console.log("first card");
      firstCard = index;
      console.log(firstCard);
    } else if (secondCard == null) {
      console.log("secound card");
      secondCard = index;
      console.log(secondCard);
      if (tempImg[firstCard] == tempImg[secondCard]) {
        firstCard = null;
        secondCard = null;
      } else {
        stopClick = true;

        setTimeout(() => {
          imgElements[firstCard].src = OKOK;
          imgElements[secondCard].src = OKOK;
          firstCard = null;
          secondCard = null;
          stopClick = false;
        }, 1000);
      }
    }
  });
});
