
const fs = require("fs");

const data = fs.readFileSync("./data/info.txt", "utf8");

console.log(data);
