const { mongoConnect } = require("./utility/mongoConnect.js");
const { establishRedis } = require("./utility/redisConnect.js");
let amqp = require("amqplib");
const dotenv = require("dotenv");
dotenv.config();
const RABBITMQ_URL = process.env.RABBITMQ_URL;
const queue = process.env.queue;

async function getPlayerInfo(req, res) {
  let db = await mongoConnect();
  let id = req?.params?.id;
  if (!id) {
    return res.status(500).json({
      message: "Please enter valid Parameters!!",
    });
  }
  if (!client) {
    establishRedis();
  }
  let doc = await client.get(id);
  if (!doc) {
    doc = await db.collection("players").findOne({ playerId: id });
    doc = JSON.stringify(doc);
    if (!client) {
      establishRedis();
    }
    await client.set(id, doc, { EX: 60 });
  }
  doc = JSON.parse(doc);
  if (!doc) {
    doc = {
      message: "Player not found!!",
    };
  }
  return res.status(200).json(doc);
}

async function play(req, res) {
  let db = await mongoConnect();
  let body = req.body;
  let { playerId, gameId, betAmount, winAmount } = body;
  if (body && body.playerId && body.gameId) {
    await publishMessage(body);
    await updatePlays(db, body);
    await updatePlayers(db, playerId, gameId, winAmount, betAmount, body);

    return res.status(200).json({ status: "queued" });
  } else {
    return res.status(500).json({
      message: "Please enter valid Inputs!!",
    });
  }
}

module.exports = {
  play,
  getPlayerInfo,
};

async function updatePlayers(db, playerId, gameId, winAmount, betAmount, body) {
  let playerDocExists = await db.collection("players").findOne({ playerId });
  let doc = {
    playerId: playerId,
  };
  if (!playerDocExists) {
    doc = {
      playerId: playerId,
      totalGames: gameId ? 1 : 0,
      totalWins: winAmount ? 1 : 0,
      totalBets: betAmount ? 1 : 0,
    };
    await db.collection("players").insertOne(doc);
  } else {
    let totalGames = playerDocExists.totalGames
      ? playerDocExists.totalGames
      : 0;
    let totalWins = playerDocExists.totalWins ? playerDocExists.totalWins : 0;
    let totalBets = playerDocExists.totalBets ? playerDocExists.totalBets : 1;
    doc = {
      playerId: playerId,
      totalGames: totalGames + 1,
      totalWins: winAmount ? totalWins + 1 : totalWins,
      totalBets: betAmount ? totalBets + 1 : totalBets,
    };
    await db.collection("players").updateOne({ playerId }, { $set: doc });
  }
  doc = JSON.stringify(doc);
  if (!client) {
    establishRedis();
  }
  await client.set(playerId, doc, { EX: 60 });
}

async function updatePlays(db, body) {
  body.createdAt = new Date();
  await db.collection("plays").insertOne(body);
}

async function publishMessage(message) {
  try {
    const connection = await amqp.connect(RABBITMQ_URL);
    const channel = await connection.createChannel();
    await channel.assertQueue(queue, { durable: true });
    channel.sendToQueue(queue, Buffer.from(JSON.stringify(message)), {
      persistent: true,
    });
    console.log("Message sent:", message.playerId);
    setTimeout(() => {
      connection.close();
    }, 500);
  } catch (error) {
    console.error("Error publishing message:", error);
  }
}
