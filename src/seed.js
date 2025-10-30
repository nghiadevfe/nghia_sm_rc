import mongoose from "mongoose";
import dotenv from "dotenv";
import Note from "./models/Note.js";

dotenv.config(); // 🧠 phải gọi trước khi dùng process.env.MONGO_URI

await mongoose.connect(process.env.MONGO_URI);

const notes = [
  { title: "Learn Node.js", content: "Understand Express and middleware" },
  { title: "Learn MongoDB", content: "Practice CRUD operations and Mongoose" },
  { title: "Learn React", content: "Understand components, hooks, and props" },
  { title: "Integrate Frontend & Backend", content: "Fetch API data and display in React" },
  { title: "Deploy Project", content: "Use Render or Vercel to host fullstack app" },
];

await Note.deleteMany({});
await Note.insertMany(notes);

console.log("✅ Seeded 5 notes successfully!");
mongoose.connection.close();
