import express from "express";
import soldierRoute from "./routes/soldiers.js";
import budgetRoute from "./routes/budget.js";
import errorHandler from "./errorHandler.js";
const app = express();
const PORT = process.env.PORT || 3012;

app.use(express.json());
app.use("/soldiers", soldierRoute);
app.use("/budget", budgetRoute);

app.use(errorHandler);
app.listen(PORT, () => {
  console.log(`listening on port ${PORT}...`);
});
