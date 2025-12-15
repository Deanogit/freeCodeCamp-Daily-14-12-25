// Capitalize It
// Given a string title, return a new string formatted in title case using the following rules:

// Capitalize the first letter of each word.
// Make all other letters in each word lowercase.
// Words are always separated by a single space.

function titleCase(title) {
  console.log('Starts with: ', title);
  const resultArr = [];
  const arr = title.split(' ');
  console.log('Work with: ', arr);
  for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
    console.log(arr[i][0]);
    let first = arr[i][0].toUpperCase();
    //console.log("First letter", first, "to upper case: ", first.toUpperCase())
    //first.toUpperCase();
    let rest = arr[i].slice(1).toLowerCase();
    //console.log("This is the rest of the array: ", arr[i].slice(1), "to lowercase: ", arr[i].slice(1).toLowerCase())
    resultArr.push(`${first}${rest}`);

    // for (let l = 0; l<arr[i].length; l++) {
    //  console.log(arr[i][l])
    //  if (arr[i][l] === 0) {
    //    console.log("Testing")
    //    let upper = arr[i][l].toUpperCase();
    //  resultArr.push(upper);
    //  }
    //}
  }
  console.log(resultArr);
  return resultArr.join(' ');
}
