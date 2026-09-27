/*
function showPath(){
    
    console.log({
        File: __filename,
        Dir: __dirname
    });
        
}

showPath();
*/
// __________________________________________________________________ Q2
/*
const path = require('path');


function getFileName(filePath){
    return path.basename(filePath);
}

console.log(getFileName('/user/files/report.pdf')); // Output: report.pdf
*/
// ___________________________________________________________________ Q3
/*
const obj1 = {
     dir:"/folder",
      name:"app", 
      ext:".js"
}

function buildPath(obj1){
    return path.format(obj1);
}

console.log(buildPath(obj1)); // Output: /folder/app.js
*/
// _____________________________________________________________________ Q4
/*
function getFileExtension(filePath){
    return path.extname(filePath);
}

console.log(getFileExtension('/docs/readme.md'));
*/
// ______________________________________________________________________ Q5
/*
function parsesPath(filePath){
    const result =path.parse(filePath);
    return {
        Name: result.name,
        Ext: result.ext
    }
}

console.log(parsesPath('/home/app/main.js'));
*/
// ______________________________________________________________________ Q6
/*
function checksPath(filePath){
    return path.isAbsolute(filePath);
}

console.log(checksPath('/home/user/file.txt'));
*/
// ______________________________________________________________________ Q7
/*
function joinsPath(...paths){
    return path.join(...paths);
}

console.log(joinsPath("src","components", "App.js"));
*/
// ______________________________________________________________________ Q8
/*
function resolvesPath(filePath){
    return path.resolve(filePath);
}

console.log(resolvesPath('./index.js'));
*/
// ______________________________________________________________________ Q9
/*
function joinsPaths(...paths){
    return path.join(...paths);
}

console.log(joinsPaths("/folder1", "folder2/file.txt"));
*/
// ______________________________________________________________________ Q10

/*
const fs = require('fs');

function deleteFile(filePath){
    fs.unlink(filePath , (err) => {
        if (err) {
            console.error("Error deleting file:", err);
            return;
        }
        console.log("File deleted successfully.");
    });
}

deleteFile('/path/to/file.txt');
*/
// ______________________________________________________________________ Q11

/*
function createFolder(folderPath){
    fs.mkdirSync(folderPath);
    console.log("Success");
    
}

createFolder('./newFolder');
*/
// ______________________________________________________________________ Q12
/*
const { EventEmitter } = require('events');

const myEmitter = new EventEmitter();

myEmitter.on('start', () =>{
    console.log("Welcome Event Triggered");
    
})

myEmitter.emit('start');
*/
// ______________________________________________________________________ Q13
/*
const { EventEmitter } = require ('events');

const myEmitter = new EventEmitter();

myEmitter.on('login', (username) =>{
    console.log("User Logged in : " + username);
})

myEmitter.emit('login', 'Ahmed');
*/
 
// ______________________________________________________________________ Q14
/*
const fs = require('fs');

function readFileSync(filePath){
    const content = fs.readFileSync(filePath , 'utf-8' );
    return content;
}

console.log(readFileSync('./notes.txt'));
*/

// ______________________________________________________________________ Q15
/*
const fs = require ('fs');

function writeFile(filePath , content){
    fs.writeFile(filePath , content , (err) => {
        if (err) {
            console.error("Error writing to file:", err);
            return;
        }
        console.log("File written to successfully.");
    });
}

writeFile('./async.txt', 'Async save');
*/

// ______________________________________________________________________ Q16
/*
const fs = require('fs');

function checkDirectoryExists(filePath){
    return fs.existsSync(filePath);
}

console.log(checkDirectoryExists('./notes.txt'));
*/

// ______________________________________________________________________ Q17
/*
const os = require('os');

function getSystemInfo(){
    return{
        Platform : os.platform(),
        Arch : os.arch()
    };
    
}

console.log(getSystemInfo());;
*/

// ______________________________________________________________________ Q18
/*
const fs = require('fs');

function readFileChunks(filePath){
    fs.createReadStream(filePath).on('data', (chunk) => {
        console.log( chunk.toString());
    })
}

readFileChunks('./big.txt');
*/
// ______________________________________________________________________ Q19

/*
const fs = require('fs');

function copyFile(firstFile, secondFile){
    const readable = fs.createReadStream(firstFile);
    const writable =fs.createWriteStream(secondFile);

    readable.pipe(writable);

}

copyFile('./source.txt', './dest.txt');
*/

// ______________________________________________________________________ Q20

/*
const fs = require('fs');
const zlib = require('zlib');
const {pipeline} = require('stream');

function compressFile(inputFile, outputFile){
    const readable = fs.createReadStream(inputFile);
    const gzip = zlib.createGzip();
    const writable = fs.createWriteStream(outputFile);

    pipeline(
        readable,
        gzip,
        writable,
        (err) => {
            if (err) {
                console.log('there is error in your pipeline');
                
            }
            else{
                console.log('Pipeline succeeded');
            }
        }
    )
}

*/

