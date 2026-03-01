function countLetters(word, match) {
     if (typeof word !== "string" || typeof match !== "string" || match.length !== 1) {
          console.log("Paramètres invalides.");
          return;
     }
     let count = 0;
     for (let i = 0; i < word.length; i++) {
          if (word[i] === match) {
               console.log("Found the", match, "at", i);
               count++;
          } else {
               console.log("---No match found at", i);
          }
     }
     console.log("Total occurrences of", match, ":", count);

}
countLetters("banana", "a");