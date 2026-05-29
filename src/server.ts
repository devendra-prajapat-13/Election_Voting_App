import dotenv from "dotenv";
dotenv.config();
import app from "./app.js";
import { connectDB } from "./config/db.config.js";

await connectDB();

app.listen(process.env.PORT,()=>{
    console.log(`server running on port no.${process.env.PORT}`);
})