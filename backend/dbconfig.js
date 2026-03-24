import { MongoClient } from "mongodb"

const url = "mongodb://localhost:27017"

const dbname = 'node-project'
export const collectionName = 'todo'
const client = new MongoClient(url);
export const connection = async () => {

    const connect = await client.connect();
    return await connect.db(dbname)
}