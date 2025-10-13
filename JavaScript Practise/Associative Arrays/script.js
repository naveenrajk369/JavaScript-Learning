function wordCount(str) {
  let wordsCount = {};

  str
    .toLowerCase()
    .replace(/[^a-z]/g, " ")
    .split(/\s+/)
    .forEach(function (word, i) {
      wordsCount[word] = wordsCount[word] ? ++wordsCount[word] : 1;
    });

  console.log("Words Count");
  for (const word in wordsCount) {
    console.log(`${word}=>${wordsCount[word]}`);
  }

  return wordsCount;
}

let inputString = prompt("Enter a String");

wordCount(inputString);
