const fs = require("fs")

function readData(path){

    const data = fs.readFileSync(path)

    return JSON.parse(data)
}

function writeData(path,data){

    fs.writeFile(path, JSON.stringify(data,null,2), err=>{
        if(err){
            console.log("write error")
        }
    })
}

module.exports = {
    readData,
    writeData
}