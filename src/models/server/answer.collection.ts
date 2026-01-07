import {Permission} from "node-appwrite"
import { answerCollection, db } from "../name"
import { databases } from "./config"
export default async function createAnswerCollection() {
    // create collection
    await databases.createCollection(db, answerCollection, answerCollection,[
        Permission.create("users"),
        Permission.read("any"),
        Permission.create("users"),
        Permission.update("users"),
        Permission.delete("users"),
    ])
    console.log('Answer Collection is created')

    // cresting attribute and indexes

    await Promise.all ([
        
        databases.createStringAttribute(db, answerCollection, "content", 10000, true),
        
        databases.createStringAttribute(db, answerCollection, "questionId", 50, true),

        databases.createStringAttribute(db, answerCollection, "authorId", 50, true),

    ])
    console.log("Answer Attributes created")

}
