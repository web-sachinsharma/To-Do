import e from "express";
import cors from 'cors'
import { collectionName, connection } from "./dbconfig.js";
import { ObjectId } from "mongodb";

const app = e();

app.use(e.json())
app.use(cors())

app.post('/add-task', async (req, resp) => {
    const db = await connection();
    const collection = await db.collection(collectionName);
    const result = await collection.insertOne(req.body);
    if (result) {
        resp.send({ message: 'New Task Added', success: true, result })
    }
    else {
        resp.send({ message: 'task not added', success: false })
    }
    // resp.send("Working...")
})

app.get('/tasks', async (req, resp) => {
    const db = await connection();
    const collection = await db.collection(collectionName);
    const result = await collection.find().toArray();
    if (result) {
        resp.send({ message: "task list featched ", success: true, result })
    }
    else {
        resp.send({ message: "Error try after some time ! ", success: false })
    }

})

app.delete("/delete/:id", async (req, resp) => {
    const db = await connection();
    const id = req.params.id
    const collection = await db.collection(collectionName);
    const result = await collection.deleteOne({ _id: new ObjectId(id) });
    if (result) {
        resp.send({ message: "task Delete ", success: true, result })
    }
    else {
        resp.send({ message: "Error try after some time ! ", success: false })
    }
})

app.listen(2100)