import express from 'express';
import dotenv from 'dotenv';
import dns from 'node:dns/promises';
dns.setServers(['8.8.8.8', '8.8.4.4']); // O ['1.1.1.1', '1.0.0.1']
import {connectDB} from "./config/db.js";
import authRoutes from './routes/auth.js';
import notesRoutes from "./routes/notes.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

const app = express();

app.use(express.json());

app.use("/api/users",authRoutes);
app.use("/api/notes",notesRoutes);

connectDB();

app.listen(PORT,()=>{
    console.log(`Server started at port ${PORT}`);
});

