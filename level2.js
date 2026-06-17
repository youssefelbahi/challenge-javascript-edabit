function redundant(str) {
  return function () {
    return str;
  };
}

const f1 = redundant("apple");
console.log(f1()); // Résultat: apple

const f2 = redundant("pear");
console.log(f2()); // Résultat: pear

const f3 = redundant("");
console.log(f3()); // Résultat:
