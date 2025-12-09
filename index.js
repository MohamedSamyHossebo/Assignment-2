const path = require('node:path');
const fsPromise = require('node:fs/promises');
const fs = require('node:fs');
const eventEmitter = require('node:events');
const myEmitter = new eventEmitter();
const os = require('node:os');
//1-Write a function that logs the current file path and directory.
const logCurrentPath = () => {
    console.log(`Current directory path:${__dirname}` + "," + `Current directory:${__filename}  `);
};
// logCurrentPath();

// 2-Write a function that takes a file path and returns its file name.

const getFileName = (filePath) => console.log(path.basename(filePath));

// getFileName('./index.js');\

// 3-Write a function that builds a path from an object

const buildPathFromObj = (objPath) => console.log(path.format(objPath));
// buildPathFromObj({
//     root: '/',
//     dir: '/foo/bar/baz/asdf',
//     base: 'quux.html',
//     ext: '.html',
//     name: 'quux'
// });

//4-Write a function that returns the file extension from a given file path.
const getFileExtension = (filePath) => console.log(path.extname(filePath));
// getFileExtension('/foo/bar/baz/asdf/quux.html');

//5-Write a function that parses a given path and returns its name and ext.
const parsePath = (filePath) => {
    const parsedPath = path.parse(filePath);
    console.log(`Name: ${parsedPath.name}, Extension: ${parsedPath.ext}`);
}
// parsePath('/foo/bar/baz/asdf/7mbozo.html');

//6. Write a function that checks whether a given path is absolute.

const isAbsolutePath = (filePath) => console.log(path.isAbsolute(filePath));
// isAbsolutePath(__filename)

//7. Write a function that joins multiple segments

const JoinSegments = (...segments) => console.log(path.join(...segments));

// JoinSegments('src','components','Angular')

//8-Write a function that resolves a relative path to an absolute one.

const resolveRelativePath = (...segments) => console.log(path.resolve(...segments));

// resolveRelativePath(__filename)

//9-Write a function that joins two paths.

const joinPaths = (path1, path2) => console.log(path.join(path1, path2));
// joinPaths('folder1','folder2')

//10-Write a function that deletes a file asynchronously.
const deleteFileAsync = async (filePath) => {
    await fsPromise.unlink(filePath)
}
// deleteFileAsync('README.md').then(() => {
//     console.log('File successfully deleted.');
// }).catch((err) => {
//     console.error('Error deleting file:', err);
// });

//11. Write a function that creates a folder synchronously.
const createFolderSync = (folderPath) => {
    // short-circuit ay5dma xD
    !fs.existsSync(folderPath) && fs.mkdirSync(folderPath);
}
// createFolderSync('./newFolder')

//12. Create an event emitter that listens for a "start" event and logs a welcome message.
myEmitter.on('start', () => console.log('a7la mesa 3lek'));
// myEmitter.emit('start');


// 13-Emit a custom "login" event with a username parameter.
myEmitter.on('login', (userName) => console.log(`User Logged in: ${userName}`));
// myEmitter.emit('login','Mohamed');

//14-Read a file synchronously and log its contents.
const fileReaderSync = (filePath) => {
    try {
        path.normalize(filePath)
        const data = fs.readFileSync(filePath, 'utf-8');
        console.log('File data:', data);
    } catch (error) {
        console.error('Error reading file:', error);

    }
}
// 

//15-Write asynchronously to a file.
const fileWriterAsync = async (filePath, content) => {
    try {
        await fsPromise.mkdir(path.dirname(filePath), { recursive: true });
        await fsPromise.writeFile(filePath, content, 'utf-8');
    } catch (err) {
        console.error('Error writing to file:', err);
    }
}

// fileWriterAsync('./newFolder/invoices.txt','Invoice').then(()=>{
//     console.log('Successfully wrote to file.');
// }).catch((err)=>{
//     console.error('Error writing to file:', err);
// });

//16-Check if a directory exists.
const isDirExists=(dirPath)=>console.log(fs.existsSync(dirPath));

// isDirExists('./newFolsder');

// 17- Write a function that returns the OS platform and CPU architecture.

const getOsInfo=()=> console.log(`Platform:${os.platform()},Arch:${os.arch()}`);
// getOsInfo();
