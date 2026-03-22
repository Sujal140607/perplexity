import app from "./src/app.js";
import { connectDB } from "./src/config/database.js";
import dns from "node:dns/promises"
import dotenv from "dotenv";
dotenv.config();
dns.setServers(["1.1.1.1","8.8.8.8"])
const PORT = process.env.PORT || 3000;// Connect to database
connectDB();

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
