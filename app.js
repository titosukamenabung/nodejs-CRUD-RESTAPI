const express = require("express");
const app = express();

app.use(express.json());

app.use("/categories", require("./routes/categoryRoutes"));
app.use("/products", require("./routes/productRoutes"));

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
