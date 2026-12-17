// Page 1, Card 1
const card1 = document.querySelector(".vocab-q1");
const button1 = document.querySelector(".button1");
const message1 = card1.querySelector(".user-message");

function checkCard1() {
  const selected = card1.querySelector("input:checked");

  if (selected.value === card1.dataset.answer) {
    message1.textContent = "Correct!";
  } else {
    message1.textContent = "Try again!";
  }
}

button1.addEventListener("click", checkCard1);

// Page 1, Card 2
const card2 = document.querySelector(".vocab-q2");
const button2 = document.querySelector(".button2");
const message2 = card2.querySelector(".user-message");

function checkCard2() {
  const selected = card2.querySelector("input:checked");

  if (selected.value === card2.dataset.answer) {
    message2.textContent = "Correct!";
  } else {
    message2.textContent = "Try again!";
  }
}

button2.addEventListener("click", checkCard2);

// Page 1, Card 3
const card3 = document.querySelector(".vocab-q3");
const button3 = document.querySelector(".button3");
const message3 = card3.querySelector(".user-message");

function checkCard3() {
  const selected = card3.querySelector("input:checked");

  if (selected.value === card3.dataset.answer) {
    message3.textContent = "Correct!";
  } else {
    message3.textContent = "Try again!";
  }
}

button3.addEventListener("click", checkCard3);

// Page 1, Card 4
const card4 = document.querySelector(".vocab-q4");
const button4 = document.querySelector(".button4");
const message4 = card4.querySelector(".user-message");

function checkCard4() {
  const selected = card4.querySelector("input:checked");

  if (selected.value === card4.dataset.answer) {
    message4.textContent = "Correct!";
  } else {
    message4.textContent = "Try again!";
  }
}

button4.addEventListener("click", checkCard4);

// Page 1, Card 5
const card5 = document.querySelector(".vocab-q5");
const button5 = document.querySelector(".button5");
const message5 = card5.querySelector(".user-message");

function checkCard5() {
  const selected = card5.querySelector("input:checked");

  if (selected.value === card5.dataset.answer) {
    message5.textContent = "Correct!";
  } else {
    message5.textContent = "Try again!";
  }
}

button5.addEventListener("click", checkCard5);

// Page 1, Card 6
const card6 = document.querySelector(".vocab-q6");
const button6 = document.querySelector(".button6");
const message6 = card6.querySelector(".user-message");

function checkCard6() {
  const selected = card6.querySelector("input:checked");

  if (selected.value === card6.dataset.answer) {
    message6.textContent = "Correct!";
  } else {
    message6.textContent = "Try again!";
  }
}

button6.addEventListener("click", checkCard6);

// Page 1, More Button
const moreButton = document.querySelector(".more-exercises");

const pageOne = document.querySelector(".pg1");
const pageTwo = document.querySelector(".pg2");

function loadPageTwo() {
  pageOne.style.display = "none";
  pageTwo.style.display = "flex";
  moreButton.style.display = "none";
  moreButton2.style.display = "block";
}

moreButton.addEventListener("click", loadPageTwo);

// Page 2, Card 7
const card7 = document.querySelector(".vocab-q7");
const button7 = document.querySelector(".button7");
const message7 = card7.querySelector(".user-message");

function checkCard7() {
  const selected = card7.querySelector("input:checked");

  if (selected.value === card7.dataset.answer) {
    message7.textContent = "Correct!";
  } else {
    message7.textContent = "Try again!";
  }
}

button7.addEventListener("click", checkCard7);

// Page 2, Card 8
const card8 = document.querySelector(".vocab-q8");
const button8 = document.querySelector(".button8");
const message8 = card8.querySelector(".user-message");

function checkCard8() {
  const selected = card8.querySelector("input:checked");

  if (selected.value === card8.dataset.answer) {
    message8.textContent = "Correct!";
  } else {
    message8.textContent = "Try again!";
  }
}

button8.addEventListener("click", checkCard8);

// Page 2, Card 9
const card9 = document.querySelector(".vocab-q9");
const button9 = document.querySelector(".button9");
const message9 = card9.querySelector(".user-message");

function checkCard9() {
  const selected = card9.querySelector("input:checked");

  if (selected.value === card9.dataset.answer) {
    message9.textContent = "Correct!";
  } else {
    message9.textContent = "Try again!";
  }
}

button9.addEventListener("click", checkCard9);

// Page 2, Card 10
const card10 = document.querySelector(".vocab-q10");
const button10 = document.querySelector(".button10");
const message10 = card10.querySelector(".user-message");

function checkCard10() {
  const selected = card10.querySelector("input:checked");

  if (selected.value === card10.dataset.answer) {
    message10.textContent = "Correct!";
  } else {
    message10.textContent = "Try again!";
  }
}

button10.addEventListener("click", checkCard10);

// Page 2, Card 11
const card11 = document.querySelector(".vocab-q11");
const button11 = document.querySelector(".button11");
const message11 = card11.querySelector(".user-message");

function checkCard11() {
  const selected = card11.querySelector("input:checked");

  if (selected.value === card11.dataset.answer) {
    message11.textContent = "Correct!";
  } else {
    message11.textContent = "Try again!";
  }
}

button11.addEventListener("click", checkCard11);

// Page 2, Card 12
const card12 = document.querySelector(".vocab-q12");
const button12 = document.querySelector(".button12");
const message12 = card12.querySelector(".user-message");

function checkCard12() {
  const selected = card12.querySelector("input:checked");

  if (selected.value === card12.dataset.answer) {
    message12.textContent = "Correct!";
  } else {
    message12.textContent = "Try again!";
  }
}

button12.addEventListener("click", checkCard12);

// // Page 2, More Button
// const moreButton2 = document.querySelector(".more-exercises2");
// const pageThree = document.querySelector(".pg3");

// function loadPageThree() {
//   pageTwo.style.display = "none";
//   moreButton2.style.display = "none";
//   pageThree.style.display = "flex";
// }

// moreButton2.addEventListener("click", loadPageThree);
