
const fs = require('fs')

fs.readdir('docs', (err, files) => {
  if (err) {
    console.error(err)
    return
  }

  console.log(files)
})
