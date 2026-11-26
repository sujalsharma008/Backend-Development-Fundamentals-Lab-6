
const fs = require("fs");

const filePath = "./data/info.txt";

fs.stat(filePath, (err, stats) => {
  if (err) {
    console.log("This is not a file");
    return;
  }

  if (stats.isFile()) {
    console.log("This is a file");
  } else {
    console.log("This is not a file");
  }
});
