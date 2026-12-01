// https://api.example.com/users?page=2&limit=10

import { log } from "node:console";

function runURLDemo(): void {
  // how to create url object form URL string
  const apiUrl = new URL(
    "https://api.ihsajjad.dev/projects?page=2&limit=10&sort=latest",
  );

  log(
    "Full URL : ",
    apiUrl.href,
    "\nProtocol : ",
    apiUrl.protocol,
    "\nHostname : ",
    apiUrl.hostname,
    "\nPathname : ",
    apiUrl.pathname,
    "\nSearch : ",
    apiUrl.search,
  );

  const page = apiUrl.searchParams.get("page");
  const limit = apiUrl.searchParams.get("limit");
  const sort = apiUrl.searchParams.get("sort");

  log(`Page: ${page}\nLimit: ${limit}\nSort: ${sort}`);

  apiUrl.searchParams.set("page", "10");
  apiUrl.searchParams.set("limit", "20");
  log(apiUrl.href);

  const queryPrams = new URLSearchParams({
    search: "NodeJS",
    page: "1",
    limit: "5",
  });

  console.log(queryPrams.toString());
}

runURLDemo();
