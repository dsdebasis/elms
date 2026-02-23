
import 'dotenv/config'
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
// import { func } from 'joi';

import sequelize from './db/dbconfig.js';

const PORT = process.env.PORT || 5000; 

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const corsOptions= {
    origin: 'http://localhost:5173',
    credentials: true
}
app.use(cors(corsOptions));

app.use(cookieParser());
  


export default app;