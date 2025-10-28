const { mongoConnect } = require("../utility/mongoConnect.js");


async function sample(params) {
    let db = await mongoConnect();
    let userExist = await db
      .collection("players")
      .findOne({ playerId: "1234" });
    console.log("Sample")
    
}


module.exports = {
    sample
}