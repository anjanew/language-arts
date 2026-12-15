// Page 1, Card 1
const card1 = document.querySelector(".spelling-q1");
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

// const helpButtonOne = document.querySelector(".hbutton1");
// const helpMessageOne = document.querySelector(".hmessage1");
// let helpButtonOneMessage = "An adverb is a word that describes a verb, adjective or another adverb."

// function help1() {
//   helpMessageOne.textContent = helpButtonOneMessage;
// }

// helpButtonOne.addEventListener("click", help1);

// Page 1, Card 2
const card2 = document.querySelector(".spelling-q2");
const button2 = document.querySelector(".button2");
const message2 = card2.querySelector(".user-message");

function checkCard2() {
  const selected = card2.querySelector("select");

  if (selected.value === card2.dataset.answer) {
    message2.textContent = "Correct!";
  } else {
    message2.textContent = "Try again!";
  }
}

button2.addEventListener("click", checkCard2);

// const helpButtonTwo = document.querySelector(".hbutton2");
// const helpMessageTwo = document.querySelector(".hmessage2");
// let helpButtonTwoMessage = "A pronoun is a word that takes the place of a noun."

// function help2() {
//   helpMessageTwo.textContent = helpButtonTwoMessage;
// }

// helpButtonTwo.addEventListener("click", help2);

// Page 1, Card 3
const card3 = document.querySelector(".spelling-q3");
const button3 = document.querySelector(".button3");
const message3 = card3.querySelector(".user-message");

function checkCard3() {
  const selected = card3.querySelector("input");

  if (selected.value === card3.dataset.answer) {
    message3.textContent = "Correct!";
  } else {
    message3.textContent = "Try again!";
  }
}

button3.addEventListener("click", checkCard3);

// const helpButtonThree = document.querySelector(".hbutton3");
// const helpMessageThree = document.querySelector(".hmessage3");
// let helpButtonThreeMessage = "A noun is a person, place, thing or idea. A verb is an action word."

// function help3() {
//   helpMessageThree.textContent = helpButtonThreeMessage;
// }

// helpButtonThree.addEventListener("click", help3);

// Page 1, Card 4
const card4 = document.querySelector(".spelling-q4");
const button4 = document.querySelector(".button4");
const message4 = card4.querySelector(".user-message");

function checkCard4() {
  const selected = card4.querySelector("input");

  if (selected.value === card4.dataset.answer) {
    message4.textContent = "Correct!";
  } else {
    message4.textContent = "Try again!";
  }
}

button4.addEventListener("click", checkCard4);

// const helpButtonFour = document.querySelector(".hbutton4");
// const helpMessageFour = document.querySelector(".hmessage4");
// let helpButtonFourMessage = "An adverb is a word that describes a verb, adjective or another adverb."

// function help4() {
//   helpMessageFour.textContent = helpButtonFourMessage;
// }

// helpButtonFour.addEventListener("click", help4);

// Page 1, Card 5
const card5 = document.querySelector(".spelling-q5");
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

// const helpButtonFive = document.querySelector(".hbutton5");
// const helpMessageFive = document.querySelector(".hmessage5");
// let helpButtonFiveMessage = "A preposition is a word that links words by showing time, place or position."

// function help5() {
//   helpMessageFive.textContent = helpButtonFiveMessage;
// }

// helpButtonFive.addEventListener("click", help5);

// Page 1, Card 6
const card6 = document.querySelector(".spelling-q6");
const button6 = document.querySelector(".button6");
const message6 = card6.querySelector(".user-message");

function checkCard6() {
  const selected = card6.querySelector("select");

  if (selected.value === card6.dataset.answer) {
    message6.textContent = "Correct!";
  } else {
    message6.textContent = "Try again!";
  }
}

button6.addEventListener("click", checkCard6);

// const helpButtonSix = document.querySelector(".hbutton6");
// const helpMessageSix = document.querySelector(".hmessage6");
// let helpButtonSixMessage = "A noun is a person, place, thing or idea. A verb is an action word."

// function help6() {
//   helpMessageSix.textContent = helpButtonSixMessage;
// }

// helpButtonSix.addEventListener("click", help6);

// Page 1, More Button
const moreButton = document.querySelector(".more-exercises");

const pageOne = document.querySelector(".pg1");
const pageTwo = document.querySelector(".pg2");

function loadPageTwo() {
  pageOne.style.display = "none";
  pageTwo.style.display = "flex";
  moreButton.style.display = "none";
}

moreButton.addEventListener("click", loadPageTwo);

// Page 2, Card 7
const card7 = document.querySelector(".spelling-q7");
const button7 = document.querySelector(".button7");
const message7 = card7.querySelector(".user-message");

function checkCard7() {
  const selected = card7.querySelector("input");

  if (selected.value === card7.dataset.answer) {
    message7.textContent = "Correct!";
  } else {
    message7.textContent = "Try again!";
  }
}

button7.addEventListener("click", checkCard7);

// const helpButtonSeven = document.querySelector(".hbutton7");
// const helpMessageSeven = document.querySelector(".hmessage7");
// let helpButtonSevenMessage = "A being verb tells what a subject is, was or will be."

// function help7() {
//   helpMessageSeven.textContent = helpButtonSevenMessage;
// }

// helpButtonSeven.addEventListener("click", help7);

// Page 2, Card 8
const card8 = document.querySelector(".spelling-q8");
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

// const helpButtonEight = document.querySelector(".hbutton8");
// const helpMessageEight = document.querySelector(".hmessage8");
// let helpButtonEightMessage = "A possessive noun shows ownership, belonging, or a close relationship."

// function help8() {
//   helpMessageEight.textContent = helpButtonEightMessage;
// }

// helpButtonEight.addEventListener("click", help8);

// Page 2, Card 9
const card9 = document.querySelector(".spelling-q9");
const button9 = document.querySelector(".button9");
const message9 = card9.querySelector(".user-message");

function checkCard9() {
  const selected = card9.querySelector("select");

  if (selected.value === card9.dataset.answer) {
    message9.textContent = "Correct!";
  } else {
    message9.textContent = "Try again!";
  }
}

button9.addEventListener("click", checkCard9);

// const helpButtonNine = document.querySelector(".hbutton9");
// const helpMessageNine = document.querySelector(".hmessage9");
// let helpButtonNineMessage = "An abstract noun is a thing that you can't touch."

// function help9() {
//   helpMessageNine.textContent = helpButtonNineMessage;
// }

// helpButtonNine.addEventListener("click", help9);

// Page 2, Card 10
const card10 = document.querySelector(".spelling-q10");
const button10 = document.querySelector(".button10");
const message10 = card10.querySelector(".user-message");

function checkCard10() {
  const selected = card10.querySelector("select");

  if (selected.value === card10.dataset.answer) {
    message10.textContent = "Correct!";
  } else {
    message10.textContent = "Try again!";
  }
}

button10.addEventListener("click", checkCard10);

// const helpButtonTen = document.querySelector(".hbutton10");
// const helpMessageTen = document.querySelector(".hmessage10");
// let helpButtonTenMessage = "A concrete noun is a physical thing that you can see, hear or touch."

// function help10() {
//   helpMessageTen.textContent = helpButtonTenMessage;
// }

// helpButtonTen.addEventListener("click", help10);

// Page 2, Card 11
const card11 = document.querySelector(".spelling-q11");
const button11 = document.querySelector(".button11");
const message11 = card11.querySelector(".user-message");

function checkCard11() {
  const selected = card11.querySelector("input");

  if (selected.value === card11.dataset.answer) {
    message11.textContent = "Correct!";
  } else {
    message11.textContent = "Try again!";
  }
}

button11.addEventListener("click", checkCard11);

// const helpButtonEleven = document.querySelector(".hbutton11");
// const helpMessageEleven = document.querySelector(".hmessage11");
// let helpButtonElevenMessage = "A plural noun is more than one person, place, thing or idea."

// function help11() {
//   helpMessageEleven.textContent = helpButtonElevenMessage;
// }

// helpButtonEleven.addEventListener("click", help11);

// Page 2, Card 12
const card12 = document.querySelector(".spelling-q12");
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

// const helpButtonTwelve = document.querySelector(".hbutton12");
// const helpMessageTwelve = document.querySelector(".hmessage12");
// let helpButtonTwelveMessage = "A coordinating conjunction is a word that connects words, phrases or independent clauses. (FANBOYS)"

// function help12() {
//   helpMessageTwelve.textContent = helpButtonTwelveMessage;
// }

// helpButtonTwelve.addEventListener("click", help12);

// Page 2, More Button
const moreButton2 = document.querySelector(".more-exercises2");
const pageThree = document.querySelector(".pg3");

function loadPageThree() {
  pageOne.style.display = "none";
  pageTwo.style.display = "none";
  moreButton2.style.display = "none";
  pageThree.style.display = "flex";
}

moreButton2.addEventListener("click", loadPageThree);

// Scrabble Tiles, Word 1
let validWordsOne = [
  "plan",
  "pant",
  "past",
  "pets",
  "nets",
  "lens",
  "sent",
  "tale",
  "tape",
  "pale",
  "lane",
  "last",
  "salt",
  "slap",
  "nest",
  "neat",
  "seat",
  "east",
  "sale",
  "lean",
];

const boxOne = document.querySelector("#guess1");
const buttonOne = document.querySelector(".submit1");
const messageOne = document.querySelector(".message1");

function wordOne() {
  let guessOne = boxOne.value;
  if (validWordsOne.includes(guessOne)) {
    messageOne.textContent = "Good job!";
  } else {
    messageOne.textContent = "Try again!";
  }
}

buttonOne.addEventListener("click", wordOne);

let validWordsTwo = [
  "plane",
  "plant",
  "panel",
  "plate",
  "steal",
  "least",
  "slate",
  "stale",
  "tapes",
  "paste",
  "spent",
  "leaps",
  "lapse",
  "petal",
  "pleat",
  "leant",
  "slant",
  "tales",
];

const boxTwo = document.querySelector("#guess2");
const buttonTwo = document.querySelector(".submit2");
const messageTwo = document.querySelector(".message2");

function wordTwo() {
  let guessTwo = boxTwo.value;
  if (validWordsTwo.includes(guessTwo)) {
    messageTwo.textContent = "Good job!";
  } else {
    messageTwo.textContent = "Try again!";
  }
}

buttonTwo.addEventListener("click", wordTwo);

let validWordsThree = [
  "planet",
  "planets",
  "pleats",
  "staple",
  "plates",
  "pastel",
  "plants",
  "panels",
];

const boxThree = document.querySelector("#guess3");
const buttonThree = document.querySelector(".submit3");
const messageThree = document.querySelector(".message3");

function wordThree() {
  let guessThree = boxThree.value;
  if (validWordsThree.includes(guessThree)) {
    messageThree.textContent = "Good job!";
  } else {
    messageThree.textContent = "Try again!";
  }
}

buttonThree.addEventListener("click", wordThree);

// Scrabble Tiles, Word 2
let validWordsFour = [
  "ache",
  "care",
  "cart",
  "chap",
  "char",
  "chat",
  "each",
  "etch",
  "hate",
  "heap",
  "hear",
  "heat",
  "pace",
  "pact",
  "part",
  "path",
  "pear",
  "race",
  "rate",
  "reap",
  "tape",
  "tarp",
  "tear",
  "tech",
  "trap",
];

const boxFour = document.querySelector("#guess4");
const buttonFour = document.querySelector(".submit4");
const messageFour = document.querySelector(".message4");

function wordFour() {
  let guessFour = boxFour.value;
  if (validWordsFour.includes(guessFour)) {
    messageFour.textContent = "Good job!";
  } else {
    messageFour.textContent = "Try again!";
  }
}

buttonFour.addEventListener("click", wordFour);

let validWordsFive = [
  "cheap",
  "cheat",
  "chart",
  "crate",
  "earth",
  "heart",
  "peach",
  "perch",
  "parch",
  "patch",
  "react",
  "reach",
  "retch",
  "teach",
  "trace",
];

const boxFive = document.querySelector("#guess5");
const buttonFive = document.querySelector(".submit5");
const messageFive = document.querySelector(".message5");

function wordFive() {
  let guessFive = boxFive.value;
  if (validWordsFive.includes(guessFive)) {
    messageFive.textContent = "Good job!";
  } else {
    messageFive.textContent = "Try again!";
  }
}

buttonFive.addEventListener("click", wordFive);

let validWordsSix = ["carpet", "preach", "chapter", "patcher"];

const boxSix = document.querySelector("#guess6");
const buttonSix = document.querySelector(".submit6");
const messageSix = document.querySelector(".message6");

function wordSix() {
  let guessSix = boxSix.value;
  if (validWordsSix.includes(guessSix)) {
    messageSix.textContent = "Good job!";
  } else {
    messageSix.textContent = "Try again!";
  }
}

buttonSix.addEventListener("click", wordSix);

// Scrabble Tiles, Word 3
let validWordsSeven = [
  "more",
  "mote",
  "nest",
  "note",
  "omen",
  "rent",
  "rest",
  "rose",
  "rote",
  "snot",
  "sore",
  "stem",
  "term",
  "tern",
  "tone",
  "tore",
  "torn",
  "tome",
  "some",
  "sort",
];

const boxSeven = document.querySelector("#guess7");
const buttonSeven = document.querySelector(".submit7");
const messageSeven = document.querySelector(".message7");

function wordSeven() {
  let guessSeven = boxSeven.value;
  if (validWordsSeven.includes(guessSeven)) {
    messageSeven.textContent = "Good job!";
  } else {
    messageSeven.textContent = "Try again!";
  }
}

buttonSeven.addEventListener("click", wordSeven);

let validWordsEight = [
  "norms",
  "onset",
  "snore",
  "snort",
  "stern",
  "stone",
  "store",
  "storm",
  "tenor",
  "terms",
  "toner",
  "tomes",
  "motes",
];

const boxEight = document.querySelector("#guess8");
const buttonEight = document.querySelector(".submit8");
const messageEight = document.querySelector(".message8");

function wordEight() {
  let guessEight = boxEight.value;
  if (validWordsEight.includes(guessEight)) {
    messageEight.textContent = "Good job!";
  } else {
    messageEight.textContent = "Try again!";
  }
}

buttonEight.addEventListener("click", wordEight);

let validWordsNine = ["mentor", "sermon", "tenors", "toners", "monster"];

const boxNine = document.querySelector("#guess9");
const buttonNine = document.querySelector(".submit9");
const messageNine = document.querySelector(".message9");

function wordNine() {
  let guessNine = boxNine.value;
  if (validWordsNine.includes(guessNine)) {
    messageNine.textContent = "Good job!";
  } else {
    messageNine.textContent = "Try again!";
  }
}

buttonNine.addEventListener("click", wordNine);
