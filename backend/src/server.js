import "dotenv/config";
import app from "./app.js";
import { conectarMongo } from "./config/mongoose.js";

(async () => {
  await conectarMongo(process.env.MONGO_URI);
  app.listen(process.env.PORT || 4000, () => console.log("API lista en: " + process.env.PORT));
})();
