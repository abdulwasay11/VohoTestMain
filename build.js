const { exec } = require("child_process");
const path = require("path");

// Function to execute shell commands
const executeCommand = (command) => {
  return new Promise((resolve, reject) => {
    exec(command, (error, stdout, stderr) => {
      if (error) {
        console.error(`Error executing command: ${command}`);
        console.error(stderr);
        reject(error);
        return;
      }
      console.log(stdout);
      resolve(stdout);
    });
  });
};

// Build the React client
async function buildClient() {
  try {
    console.log("Building React client...");

    // Navigate to client directory and build
    const clientDir = path.join(__dirname, "src", "client");
    const buildCommand = `cd ${clientDir} && npm run build`;

    await executeCommand(buildCommand);

    console.log("React client built successfully!");
  } catch (error) {
    console.error("Failed to build React client:", error);
    process.exit(1);
  }
}

// Run the build process
buildClient();
