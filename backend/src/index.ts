import "dotenv/config";
import app from "./app.js";

const PORT = process.env.PORT || 8000;

app.listen(PORT,()=>{
  console.log(`server is up and running on ${PORT}`)
})