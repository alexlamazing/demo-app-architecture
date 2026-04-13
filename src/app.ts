require("dotenv").config();
import { createRequire } from "module";
import createError, { HttpError } from "http-errors";
import express, { Request, Response, NextFunction } from "express";
import path from "path";
import cookieParser from "cookie-parser";
import logger from "morgan";
import cors from "cors";

import indexRouter from "./routes/index";

export async function createApp() {
  const app = express();

  app.use(cors());
  app.use(logger("dev"));
  app.use(express.json());
  app.use(express.urlencoded({ extended: false }));
  app.use(cookieParser());

  app.use("/", indexRouter);

  const clientRoot = path.join(__dirname, "..", "client");

  if (process.env.NODE_ENV === "production") {
    const publicPath = path.join(__dirname, "public");
    app.use(express.static(publicPath));
    app.use((req: Request, res: Response, next: NextFunction) => {
      if (req.method !== "GET" || req.path.startsWith("/api")) {
        return next();
      }
      res.sendFile(path.join(publicPath, "index.html"), (err) => {
        if (err) next(err);
      });
    });
  } else {
    const requireVite = createRequire(__filename);
    const { createServer: createViteServer } = requireVite("vite") as {
      createServer: (options: Record<string, unknown>) => Promise<{
        middlewares: express.RequestHandler;
      }>;
    };
    const vite = await createViteServer({
      root: clientRoot,
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  app.use((req: Request, res: Response, next: NextFunction) => {
    next(createError(404, "Page not found!"));
  });

  app.use((err: HttpError, req: Request, res: Response, next: NextFunction) => {
    res.status(err.status || 500);
    res.send(err.message);
  });

  return app;
}
