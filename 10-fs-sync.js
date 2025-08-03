const {readFileSync, writeFileSync} = require('fs');
console.log('Start the task');
// Read the content of a file synchronously
const first = readFileSync('./content/test1.txt', 'utf8');

const second = readFileSync('./content/test2.txt', 'utf8');
// console.log(first, second);

// Write to a file synchronously, creating it if it doesn't exist
writeFileSync('./content/result-sync.txt',
  `\nHere is the result: \n ${first},\n ${second}` ,{flag: 'a'});
  console.log('Done with this task');
  console.log('Starting the next one'); 