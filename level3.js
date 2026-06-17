function getNotesDistribution(students) {
  let distribution = {};

  students.forEach((student) => {
    let validNotes = student.notes.filter((note) => note >= 1 && note <= 5);

    validNotes.reduce((acc, note) => {
      if (distribution[note]) {
        distribution[note]++;
      } else {
        distribution[note] = 1;
      }
      return acc;
    }, distribution);
  });

  return distribution;
}

const data = [
  { name: "Steve", notes: [5, 5, 3, -1, 6] },
  { name: "John", notes: [3, 2, 5, 0, -3] },
];

console.log(getNotesDistribution(data));
