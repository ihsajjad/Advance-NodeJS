// build and read file paths

import path from "node:path";

// path.join : uses the current separator for the current os

const projectRoot = process.cwd();
console.log("projectRoot : ", projectRoot, "\n");

// uploads/users/42/profile.photo.png
const userId = "42";
const originalName = "profile.photo.png";

const uploadFilePath = path.join(
  projectRoot,
  "uploads",
  "users",
  userId,
  originalName,
);
console.log("uploadFilePath : ", uploadFilePath, "\n");

// To get the final path
const fileName = path.basename(uploadFilePath);
console.log("fileName : ", fileName, "\n");

const fileExt = path.extname(uploadFilePath);
console.log("fileExt : ", fileExt, "\n");

const parentFolder = path.dirname(uploadFilePath);
console.log("parentFolder : ", parentFolder, "\n");
