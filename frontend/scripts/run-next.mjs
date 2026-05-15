import net from "node:net";
import { spawn } from "node:child_process";

const mode = process.argv[2] ?? "dev";
const preferredPort = Number(process.env.FrontendPort ?? 3000);
const maxAttempts = 10;

function isPortAvailable(port) {
  return new Promise((resolve) => {
    const server = net.createServer();

    server.once("error", () => {
      resolve(false);
    });

    server.once("listening", () => {
      server.close(() => resolve(true));
    });

    server.listen(port, "0.0.0.0");
  });
}

async function findOpenPort(startPort) {
  for (let offset = 0; offset < maxAttempts; offset += 1) {
    const port = startPort + offset;
    const available = await isPortAvailable(port);

    if (available) {
      return port;
    }
  }

  throw new Error(`No open port found between ${startPort} and ${startPort + maxAttempts - 1}.`);
}

async function run() {
  const port = await findOpenPort(preferredPort);

  if (port !== preferredPort) {
    console.log(`Port ${preferredPort} is busy. Starting frontend on port ${port} instead.`);
  }

  const nextArgs = [mode, "--port", String(port)];
  const child = spawn("next", nextArgs, {
    stdio: "inherit",
    shell: true,
    env: {
      ...process.env,
      PORT: String(port)
    }
  });

  child.on("exit", (code) => {
    process.exit(code ?? 0);
  });
}

run().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
