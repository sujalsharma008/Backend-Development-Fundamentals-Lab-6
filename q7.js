
const fs = require("fs");

fs.stat("./data/", (err, stats) => {
  if (err) {
    console.log("This is not a directory");
    return;
  }

  if (stats.isDirectory()) {
    console.log("This is a directory");
  } else {
    console.log("This is not a directory");
  }
});
