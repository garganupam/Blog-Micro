import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const uri = process.env.MONGODB_URI || "mongodb+srv://garganupam10:Anup@cluster0.yxqe0cy.mongodb.net/user";

mongoose.connect(uri)
  .then(async () => {
    console.log("Connected to DB. Dropping indexes...");
    const collection = mongoose.connection.collection('users');
    try {
      await collection.dropIndex("instagram_1");
      console.log("Dropped instagram_1 index");
    } catch (e) {
      console.log("Index instagram_1 not found or already dropped");
    }
    try {
      await collection.dropIndex("facebook_1");
      console.log("Dropped facebook_1 index");
    } catch (e) {
      console.log("Index facebook_1 not found or already dropped");
    }
    try {
      await collection.dropIndex("linkedin_1");
      console.log("Dropped linkedin_1 index");
    } catch (e) {
      console.log("Index linkedin_1 not found or already dropped");
    }
    console.log("Done.");
    process.exit(0);
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
