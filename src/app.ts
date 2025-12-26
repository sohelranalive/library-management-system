import express, { Request, Response } from "express";

const app = express();

//parser
app.use(express.json());

// get
app.get("/", (req: Request, res: Response) => {
  res.send("Hello World!");
});

// post
app.post("/", (req: Request, res: Response) => {
  console.log(req.body);
  res.send("Received");
});

export default app;
