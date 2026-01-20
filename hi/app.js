const {readFileSync,writeFileSync} = require('fs')
const text = readFileSync('./subfolder/first_text.txt','utf-8')
console.log(text)
const text2 = readFileSync('./subfolder/seccond_text.txt','utf-8')
console.log(text2)

writeFileSync(
    './subfolder/third_text.txt',
    `third = ${text}, ${text2}`,
    {flag:'a'}
)