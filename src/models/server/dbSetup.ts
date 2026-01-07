import { db } from "../name";
import createAnswerCollection from "./answer.collection";
import createCommentCollection from "./comment.collection";
import createQuestionCollection from "./question.collection";
import { databases } from "./config";
import createVoteCollection from "./vote.collection";

export default async function getOrCreateDB() {
    try {
        await databases.get(db)
        console.log("Database connection")
    } catch (error) {
        try {
            await databases.create(db,db)
            console.log("database created")

            // create collection
            await Promise.all([
                createAnswerCollection(),
                createCommentCollection(),
                createQuestionCollection(),
                createVoteCollection(),

            ])

            console.log("Collection created")
            console.log("Database connected")
        } catch (error) {
            console.log("error while creating database", error)
        }
    }
    return databases
}