// src/userService.js

var API_KEY = "sk-abc123secretkey"; // hardcoded secret
var DB_PASSWORD = "supersecret123"; // hardcoded password

// no JSDoc comment
async function getUserData(userId) {
  // nested ternary - bad
  var status = userId ? (userId > 10 ? "senior" : "junior") : "unknown";

  // eval - dangerous
  var result = eval("userId + 1");

  // no error handling on promise
  var user = await fetch(`https://api.example.com/users/${userId}`);

  // console.log in production code
  console.log("fetched user", user);

  // commented out code
  // var oldUser = db.find(userId)

  // synchronous fs method
  const fs = require("fs");
  var config = fs.readFileSync("./config.json");

  // function doing too many things
  var processedUser = null;
  if (user) {
    processedUser = user;
    processedUser.status = status;
    processedUser.timestamp = Date.now();
    processedUser.isvalid = true; // wrong naming, should be isValid
    processedUser.hasdata = true; // wrong naming, should be hasData
  }

  return processedUser;
}
