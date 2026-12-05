import "dotenv/config";
import { app } from "./app.js";
import { connectDB } from "./config/db.js";

const port = Number(process.env.PORT || 3000);

connectDB()
  .then(() => app.listen(port, () => console.log(`DentalBro API listening on port ${port}`)))
  .catch((error: unknown) => {
    console.error("Could not start DentalBro API:", error);
    process.exitCode = 1;
  });
