
const fs = require('fs')

const logData = `[2025-06-01 10:10:00] User 'John' added product 'XYZ456' to cart.

[2025-06-01 10:15:00] User 'John' completed purchase for 'ABC123'.`

fs.appendFile('logs.txt', logData, err => {
  if (err) {
    console.log('Error appending to file.')
    return
  }

  console.log('logs appended successfully.')
})
