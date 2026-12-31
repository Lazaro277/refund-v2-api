import "dotenv/config";
import { app } from "@/app";

const PORT = Number(process.env.PORT ?? 3333);

if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65535) {
  throw new Error("PORT must be a valid port number");
}

app.listen(PORT, "0.0.0.0", () => console.log(`Server is running on port ${PORT}`));
