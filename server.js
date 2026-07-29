import express from "express";
import soldierRoute from "./routes/soldiers.js";

const app = express();
const PORT = process.env.PORT || 3012;

app.use(express.json());
app.use("/soldiers", soldierRoute);

app.listen(PORT, () => {
  console.log(`listening on port ${PORT}...`);
});
