const { log } = require("console");
const path = require("path");
const fs = require("fs");

//1. Write a function that logs the current file path and directory.
// function filePath(){
//     console.log({
//         File : __filename,
//         Dir:__dirname
//     });
// }

// filePath();

//2. Write a function that takes a file path and returns its file name.
// const filepath = __filename;

// function getFileName(filePath) {
//   return path.basename(filepath);
// }

// console.log(getFileName(filepath));

//3. Write a function that builds a path from an object.

// function buildPath(obj){
// return path.format({
//     dir:obj.dir,
//     name: obj.name,
//     ext:obj.ext
// })
// }
// console.log(buildPath({ dir: "/folder", name: "app", ext: ".js"}));

// 4.Write a function that returns the file extension from a given file path.

function getExtension(filePath) {
  return path.extname(filePath);
}

//5. Write a function that parses a given path and returns its name and ext.

function parsePath(filePath) {
  const parsed = path.parse(filePath);
  return {
    Name: parsed.name,
    Ext: parsed.ext,
  };
}
//console.log(parsePath('/home/app/main.js'));

//6. Write a function that checks whether a given path is absolute.

function isAbsolutePath(p) {
  return path.isAbsolute(p);
}

// console.log(isAbsolutePath( '/main,js' ));

//7. Write a function that joins multiple segments
function joinSegment(...segments) {
  return path.join(...segments);
}

//console.log(joinSegment('src','components','app.js'));

//8. Write a function that resolves a relative path to an absolute path.
function resolvePath(relativePath) {
  return path.resolve(relativePath);
}

//console.log(resolvePath("./main.js"));

//9. Write a function that joins two paths

function joinTwoPaths(p1, p2) {
  return path.join(p1, p2);
}

//10. Write a function that deletes a file asynchronously
function deleteFile(filePath) {
  fs.unlink(filePath, (err) => {
    if (err) {
      console.error("Error deleting file:", err);
      return;
    }

    const fileName = filePath.split("/").pop();
    console.log(`The ${fileName} is deleted.`);
  });
}

//11. Write a function that creates a folder synchronously.

function createFolderSync(folderName) {
  fs.mkdirSync(folderName, { recursive: true });
  return "Success";
}

//console.log(createFolderSync("myFolder"));

//12. Create an event emitter that listens for a "start" event and logs a welcome message.

const EventEmitter = require("events");
const emitter = new EventEmitter();

emitter.on("start", () => {
  console.log("Welcome event triggered!");
});

// emitter.emit("start");

// 13. Emit a custom "login" event with a username parameter.

emitter.on("login", (username) => {
  console.log(`User logged in: ${username}`);
});

//emitter.emit("login", "Felo");

// 14. Read a file synchronously and log its contents.

function readFileSyncExample(path) {
  const data = fs.readFileSync(path, "utf8");
  console.log(data);
}

//readFileSyncExample("./notes.txt");

// 15. Write asynchronously to a file.

fs.writeFile("./async.txt", "Async save", (err) => {
  if (err) throw err;
  console.log("File saved asynchronously!");
});

// 16. Check if a directory exists.
function checkExists(path) {
  return fs.existsSync(path);
}

//console.log(checkExists("./notes.txt"));

//17. Write a function that returns the OS platform and CPU architecture.
const os = require("os");

function getSystemInfo() {
  return {
    Platform: os.platform(),
    Arch: os.arch(),
  };
}

//console.log(getSystemInfo());
