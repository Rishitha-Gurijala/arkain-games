let express = require("express");
global.app = express();
app.use(express.json());

const dotenv = require("dotenv");
dotenv.config();
const PORT = process.env.PORT;

const { establishRedis } = require("./utility/redisConnect.js");
const { setIntervalAsync } = require("set-interval-async/fixed");
const { getRoutes } = require("./routes.js");

const { sample } = require("./sample/sample.js");

establishRedis();
getRoutes();

app.listen(PORT);
console.log("Listening on port 3000");

// setTimeout(async () => {
//   await sample();
// }, 2 * 1000); // 15 min
