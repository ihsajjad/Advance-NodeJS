import crypto from "node:crypto";

// Helps to do security related tasks
// creating random UUID IDs
// creating secure token
// hashing data
// to verify data that didn't change

const reqestId = crypto.randomUUID();
// console.log(reqestId);

// password reset token
// email verification
// session secret, api keys

const resetToken = crypto.randomBytes(1).toString("hex");
// console.log(resetToken);

const text = "hello node";

const hash = crypto.createHash("sha256").update(text).digest("hex");
// console.log(hash);

// crypto.createHmac

// HMAC: data + secret -> signed hash

const secret = "my-super-secret-key";
const message = "user_id=1";

const signature = crypto
  .createHmac("sha256", secret)
  .update(message)
  .digest("hex");

console.log(signature);

const signatureVerify = crypto
  .createHmac("sha256", secret)
  .update(message)
  .digest("hex");

console.log("Verify signature: ", signature == signatureVerify);
