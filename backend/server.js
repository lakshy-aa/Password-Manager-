import express from "express";
import "dotenv/config";
import { MongoClient } from "mongodb";
import bodyParser from "body-parser";
import cors from 'cors'


const client = new MongoClient(process.env.MONGO_URI);
const dbName = "passop";
const app = express();
await client.connect();
const db = client.db(dbName);

app.use(bodyParser.json());
app.use(cors())

//Get all the passwords
app.get("/", async (req, res) => {
  const collection = db.collection("passwords");
  const findResult = await collection.find({}).toArray();
  res.json(findResult);
});

//Save a passwords
app.post("/", async (req, res) => {
    const password= req.body
  const collection = db.collection("passwords");
  const findResult = await collection.insertOne(password)
  res.send({success: true, result:findResult});
});

//Delete a Password by id 
app.delete("/", async (req, res) => {
  const { id } = req.body;  // ✅ custom id from frontend

  const collection = db.collection("passwords");
  const findResult = await collection.deleteOne({ id: id });  // ✅ fix here

  res.send({ success: true, result: findResult });
});
app.listen(3000);
