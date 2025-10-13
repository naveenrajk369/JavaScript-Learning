function findAllHobbyists(hobby, obj) {
  let peopleArray = [];
  for (const key in obj) {
    if (obj[key].includes(hobby)) {
      peopleArray.push(key);
    }
  }

  return peopleArray;
}

let hobbies = {
  Steve: ["Fashion", "Piano", "Reading"],
  Patty: ["Drama", "Magic", "Pets"],
  Chad: ["Puzzles", "Pets", "Yoga"],
};

console.log(findAllHobbyists("Yoga", hobbies));
