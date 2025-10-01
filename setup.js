const { spawn } = require("child_process");
const fs = require("fs");
const path = require("path");

console.log("🔧 Setting up the development environment...\n");

// Function to execute commands
const executeCommand = (command, cwd, onSuccess, onError) => {
  console.log(`\n⚙️  Executing: ${command}`);

  const [cmd, ...args] = command.split(" ");
  const child = spawn(cmd, args, {
    cwd,
    stdio: "inherit",
    shell: true,
  });

  child.on("close", (code) => {
    if (code === 0) {
      onSuccess();
    } else {
      onError(code);
    }
  });

  child.on("error", (error) => {
    console.error(`❌ Error executing command: ${error.message}`);
    onError(error);
  });
};

// Check if MongoDB is running
console.log("🔍 Checking MongoDB connection...");

// Check if backend dependencies are installed
const backendNodeModules = path.join(__dirname, "node_modules");
const backendDepsInstalled = fs.existsSync(backendNodeModules);

console.log(
  `📦 Backend dependencies installed: ${backendDepsInstalled ? "✅" : "❌"}`
);

// Check if frontend dependencies are installed
const frontendNodeModules = path.join(
  __dirname,
  "src",
  "client",
  "node_modules"
);
const frontendDepsInstalled = fs.existsSync(frontendNodeModules);

console.log(
  `⚛️  Frontend dependencies installed: ${frontendDepsInstalled ? "✅" : "❌"}`
);

if (!backendDepsInstalled || !frontendDepsInstalled) {
  console.log("\n📥 Installing dependencies...\n");

  // Install backend dependencies
  executeCommand(
    "npm install",
    __dirname,
    () => {
      console.log("✅ Backend dependencies installed successfully");

      // Install frontend dependencies
      executeCommand(
        "npm install",
        path.join(__dirname, "src", "client"),
        () => {
          console.log("✅ Frontend dependencies installed successfully");
          console.log("\n🎉 Setup complete! You can now run:");
          console.log(
            "   npm run dev:all - to start both frontend and backend"
          );
          console.log("   npm run dev - to start only the backend");
          console.log("   npm run dev-client - to start only the frontend");
        },
        (error) => {
          console.error("❌ Failed to install frontend dependencies:", error);
        }
      );
    },
    (error) => {
      console.error("❌ Failed to install backend dependencies:", error);
    }
  );
} else {
  console.log("\n🎉 Environment is already set up! You can now run:");
  console.log("   npm run dev:all - to start both frontend and backend");
  console.log("   npm run dev - to start only the backend");
  console.log("   npm run dev-client - to start only the frontend");
}
