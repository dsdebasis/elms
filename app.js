import app from "./index.js";
import sequelize from "./db/dbconfig.js";
import EmpRouter from "./routes/emp.routes.js";


const PORT = process.env.PORT 
app.listen( PORT,function(){
console.log("Server started at http://localhost:" + PORT);
(async () => {
  try {
    await sequelize.sync();
    await sequelize.authenticate();
    console.log("TiDB connected successfully");
  } catch (err) {
    console.error("Connection failed:", err);
  }
})();
});

app.get("/", (req, res) => {
  res.send("Server is running");
});

app.use("/api/v1/users",EmpRouter)