
const fs = require('fs')

const content = `Node.js is a powerful runtime built on Chrome's V8 JavaScript engine.

It allows developers to build scalable network applications using JavaScript on the server
side.

Some key features of Node.js include asynchronous programming,event-driven
architecture,and a vast package ecosystem through npm (Node Package Manager).`

fs.writeFile('./info.txt', content, 'utf8', err => {
  if (err) {
    console.log('Error writing to file.')
  } else {
    console.log('File written successfully')
  }
})
