import express from "express";
import cors from "cors";
import helmet from "helmet";
import { json } from "body-parser";

const app = express();

app.use(cors());
app.use(helmet());
app.use(json());


export default app;
