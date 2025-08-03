const { readFile, writeFile } = require('fs');

console.log('Start the task');

readFile('./content/test1.txt', 'utf8', (err, result) => {
    if (err) {
        console.log(err)
        return;
    }
    const first = result;
    readFile('./content/test2.txt', 'utf8', (err, result) => {
        if (err) {
            console.log(err)
            return;
        }
        const second = result;


        writeFile('./content/result-async.txt',
            `Here is the result: \n ${first},\n ${second}`, { flag: 'a' }, (err, result) => {
                if (err) {
                    console.log(err);
                    return;
                }
                console.log('done with this task');
            })

    })
})

console.log('Starting the next one');