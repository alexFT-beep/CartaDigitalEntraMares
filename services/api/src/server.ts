import { app } from "./app.js";
import { ENV } from "./config/env.js";
import { hasConfiguredUsers } from "./store/users.store.js";

app.listen(ENV.port, () => {
  console.log(`[entre-mares-api] Escuchando en http://localhost:${ENV.port}`);
  if (!hasConfiguredUsers()) {
    console.warn(
      "[entre-mares-api] AVISO: No hay usuarios configurados. Copia services/api/.env.example a services/api/.env y define ADMIN_USER y ADMIN_PASSWORD."
    );
  }
});
