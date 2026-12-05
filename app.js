import express from "express";
import indexRouter from "./routes/indexRouter.js";

const app = express();

app.use(express.urlencoded({ extended: false }));

app.use("/", indexRouter);

app.listen(3000, (error) => {
  if (error) {
    throw error;
  }
  console.log("running");
});
