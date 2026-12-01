// read backend port from env file
// read secrets -db urls, api keys, password, google auth secret
// read CLI arguments in scripts

// process.env values are always string or undefined

import process from "node:process";

const nodeEnv = process.env.NODE_ENV ?? "development";

// process.argv -> starts from the index 2
// first two are reserve for node path

const command = process.argv[2] ?? "start";

// fail flag
// crash flag

const shouldFail = process.argv.includes("--fail");
const shouldCrash = process.argv.includes("--crash");

//

process.on("exit", (code) => {
  console.log(`Process finished with code ${code}`);
});

function runApp(): void {
  console.log({ command });

  if (shouldFail) {
    console.error("Mannual failure trigered with --fail flag");
    process.exit(1);
  }

  if (shouldCrash) {
    console.error("Manual crash trigered with --crash flag");
    process.exit(1);
  }
}

runApp();
