// buffers - raw binary data
// binary data means - when you have your data stored in bytes

// reading files
// reciving http req bodies
// working with streams
// handling images, pdf files, videos
// encrypt and hashing

// string - human readable text
// buffer - raw byts

// create buffer
const textBuffer = Buffer.from("Node");
console.log(textBuffer);

// read buffer
console.log(textBuffer.toString("utf-8"));

//
const engBuffer = Buffer.from("Hello");
console.log(engBuffer.length);

const fixedBuffer = Buffer.alloc(5);
console.log("empty fixed buffer", fixedBuffer);

fixedBuffer.write("API"); // will write first 3 Bytes and last 2 bytes will remain empty

// chunks
const chunks = [
  Buffer.from("Hello "),
  Buffer.from("Node "),
  Buffer.from("JS."),
];

const combinedBuffer = Buffer.concat(chunks);
console.log("\nComnbinedBuffer : ", combinedBuffer.toString("utf-8"));
