
const fs = require('fs');

const filePath = './data/info.txt';

fs.access(filePath, fs.constants.R_OK | fs.constants.W_OK, (err) => {
    if (err) {
        console.log('File is not accessible');
    } else {
        console.log('File is accessible');
    }
});
