import http from "http";
import { createApp } from "./app";

const debug = require("debug")("demo-app-architecture:server");

createApp()
  .then((app) => {
    const server = http.createServer(app);
    server.listen(process.env.PORT || 3000);
    server.on("listening", () => {
      const addr = server.address();
      debug(
        `Listening on http://localhost:${
          typeof addr === "string" ? addr : addr?.port
        }`
      );
    });
    server.on("error", (err) => {
      debug(err.message);
    });
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
