//Question 1
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

function logPathInfo() {
  const file = fileURLToPath(import.meta.url);
  const dir = dirname(file);

  console.log({ File: file, Dir: dir });
}

logPathInfo();
console.log("*".repeat(50));

//Question 2
import { basename } from "node:path";

function getFileName(filePath) {
  return basename(filePath);
}

console.log(getFileName("/user/files/report.pdf")); // "report.pdf"
console.log("*".repeat(50));

//Question 3
import { join } from "node:path";

function buildPath({ dir, name, ext }) {
  return join(dir, name + ext);
}

console.log(buildPath({ dir: "/folder", name: "app", ext: ".js" }))
console.log("*".repeat(50));

//Question 4
import { extname } from "node:path";

function getFileExtension(filePath) {
  return extname(filePath);
}

console.log(getFileExtension("/docs/readme.md"))
console.log("*".repeat(50))

//Question 5
import { parse } from "node:path";

function getNameAndExtension(filePath) {
  const { name, ext } = parse(filePath);
  return { Name: name, Ext: ext };
}

console.log(getNameAndExtension("/home/app/main.js"));
console.log("*".repeat(50))

//Question 6
import { isAbsolute } from "node:path";

function isAbsolutePath(filePath) {
  return isAbsolute(filePath);
}

console.log(isAbsolutePath("/home/user/file.txt"))
console.log("*".repeat(50))

//Question 7
function joinSegments(...segments) {
  return join(...segments);
}

console.log(joinSegments("src", "components", "App.js"))
console.log("*".repeat(50))

//Question 8
import { resolve } from "node:path";

function resolvePath(relativePath) {
  return resolve(relativePath);
}

console.log(resolvePath("./index.js"));
console.log("*".repeat(50))

//Question 9
function joinTwoPaths(firstPath, secondPath) {
  return join(firstPath, secondPath);
}

console.log(joinTwoPaths("/folder1", "folder2/file.txt"))
console.log("*".repeat(50))

//Question 10
import { unlink } from "node:fs";
function deleteFile(filePath) {
  unlink(filePath, (error) => {
    if (error) {
      console.error("Could not delete the file:", error.message);
      return;
    }

    console.log(`The ${basename(filePath)} is deleted.`);
  });
}

//deleteFile("./file.txt"); 
console.log("*".repeat(50))

//Question 11
import { mkdirSync } from "node:fs";

function createFolder(folderPath) {
  mkdirSync(folderPath, { recursive: true });
  return "Success";
}

console.log(createFolder("./my-folder"));
console.log("*".repeat(50))

//Question 12
import { EventEmitter } from "node:events";

const emitter = new EventEmitter();

emitter.on("start", () => {
  console.log("Welcome event triggered!");
});

emitter.emit("start");
console.log("*".repeat(50))

//Question 13
emitter.on("login", (username) => {
  console.log(`User logged in: ${username}`);
});

emitter.emit("login", "Ahmed");
console.log("*".repeat(50))

//Question 14
import { readFileSync } from "node:fs";

function readAndLogFile(filePath) {
  const content = readFileSync(filePath, "utf8");
  console.log(content);
}

readAndLogFile("./notes.txt");
console.log("*".repeat(50))

//Question 15
import { writeFile } from "node:fs/promises";

async function writeFileAsync(filePath, content) {
  try {
    await writeFile(filePath, content, "utf8");
    console.log("File saved successfully");
  } catch (error) {
    console.error("Error writing file:", error.message);
  }
}

writeFileAsync("./async.txt", "Async save");
console.log("*".repeat(50))

//Question 16
import { stat } from "node:fs/promises";

async function directoryExists(dirPath) {
  try {
    return (await stat(dirPath)).isDirectory();
  } catch {
    return false;
  }
}

directoryExists(".").then((exists) => console.log(exists))

//Question 17
import { platform, arch } from "node:os";

function getSystemInfo() {
  return {
    Platform: platform(),
    Arch: arch()
  };
}

console.log(getSystemInfo())
console.log("*".repeat(50))

//Question 18
import { createReadStream, createWriteStream } from "node:fs";
function readFileInChunks(filePath) {
  const stream = createReadStream(filePath, { encoding: "utf8" });

  stream.on("data", (chunk) => {
    console.log(chunk);
  });

  stream.on("error", (error) => {
    console.error("Error reading file:", error.message);
  });
}

readFileInChunks("./big.txt")

//Question 19
function copyFile(sourcePath, destinationPath) {
  const readable = createReadStream(sourcePath);
  const writable = createWriteStream(destinationPath);

  readable.pipe(writable);

  writable.on("finish", () => {
    console.log("File copied using streams");
  });

  readable.on("error", (error) => {
    console.error("Error reading source:", error.message);
    writable.destroy();
  });

  writable.on("error", (error) => {
    console.error("Error writing destination:", error.message);
  });
}

copyFile("./source.txt", "./dest.txt")
console.log("*".repeat(50))

//Question 20
import { createGzip } from "node:zlib";
import { pipeline } from "node:stream/promises";

async function compressFile(sourcePath, destinationPath) {
  try {
    await pipeline(
      createReadStream(sourcePath),
      createGzip(),
      createWriteStream(destinationPath)
    );

    console.log("File compressed successfully");
  } catch (error) {
    console.error("Compression failed:", error.message);
  }
}

compressFile("./data.txt", "./data.txt.gz")

//Part 2
