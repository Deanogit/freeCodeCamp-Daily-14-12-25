// Capitalize It
// Given a string title, return a new string formatted in title case using the following rules:

// Capitalize the first letter of each word.
// Make all other letters in each word lowercase.
// Words are always separated by a single space.

function titleCase(title) {
  console.log(title);
  const arr = title.split(' ');
  console.log(arr);
  for (let i = 0; i < arr.length; i++) {
    const resultArr = [];
    console.log(arr[i]);
    for (let l = 0; l < arr[i].length; l++) {
      console.log(arr[i][l]);
      if (arr[i][l] === 0) {
        console.log('Testing');
        let upper = arr[i][l].toUpperCase();
        resultArr.push(upper);
      }
    }
  }
  console.log(resultArr);
  return title;
}
