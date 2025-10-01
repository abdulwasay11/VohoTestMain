const { spawn } = require("child_process");
const path = require("path");

console.log("🚀 Starting development environment...\n");

// Start backend server
console.log("🔧 Starting backend server...");
const backend = spawn("npm", ["run", "dev"], {
  cwd: process.cwd(),
  stdio: "inherit",
  shell: true,
});

// Start frontend server
console.log("⚛️  Starting frontend server...");
const frontend = spawn("npm", ["start"], {
  cwd: path.join(process.cwd(), "src", "client"),
  stdio: "inherit",
  shell: true,
});

// Handle process termination
process.on("SIGINT", () => {
  console.log("\n🛑 Shutting down servers...");
  backend.kill();
  frontend.kill();
  process.exit(0);
});

process.on("SIGTERM", () => {
  console.log("\n🛑 Shutting down servers...");
  backend.kill();
  frontend.kill();
  process.exit(0);
});

// Handle errors
backend.on("error", (error) => {
  console.error("❌ Backend server error:", error);
});

frontend.on("error", (error) => {
  console.error("❌ Frontend server error:", error);
});
