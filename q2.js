
const fs = require('fs')

fs.mkdir('file_system', err => {
  if (err) {
    console.log('Error creating directory')
    return
  }

  console.log('Directory created successfully')
})
