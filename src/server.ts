import { app } from "./app.js";
import env from "./settings/env.js";

app.listen({ port: env.PORT }, (err) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  console.log(`Server is running on http://localhost:${env.PORT}`);
});
