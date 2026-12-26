import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { AlertCircle, ArrowRight, Eye, EyeOff, Lock, ShieldCheck, User } from "lucide-react";
import { ENTRE_MARES_BRAND } from "@entre-mares/shared";
import { useAuth } from "../context/AuthContext";
import { BrandLogo } from "./BrandLogo";

export function LoginView() {
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    if (!username.trim() || !password) {
      setErrorMessage("Ingresa tu usuario y contraseña para continuar.");
      return;
    }

    setSubmitting(true);
    try {
      await login(username, password);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "No fue posible iniciar sesión. Inténtalo nuevamente.";
      setErrorMessage(message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <motion.main
      className="login-shell seigaiha-canvas"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.section
        className="login-card"
        aria-labelledby="login-heading"
        initial={{ opacity: 0, y: 22, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="login-brand-pane seigaiha-canvas">
          <div className="login-brand-top">
            <motion.div
              className="login-emblem-ring"
              initial={{ scale: 0.86, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.12, type: "spring", stiffness: 210, damping: 18 }}
            >
              <BrandLogo size={74} />
            </motion.div>

            <div>
              <p className="login-eyebrow">Acceso restringido</p>
              <h1 className="login-brand-heading">{ENTRE_MARES_BRAND.name}</h1>
              <p className="login-brand-sub">
                {ENTRE_MARES_BRAND.panelTitle} · {ENTRE_MARES_BRAND.subtitle}
              </p>
            </div>
          </div>

          <div className="login-security-note">
            <ShieldCheck size={18} aria-hidden="true" />
            <span>
              Acceso exclusivo para el equipo autorizado de Entre Mares. Inicia sesión con tu
              usuario para consultar y gestionar los registros.
            </span>
          </div>
        </div>

        <div className="login-form-pane">
          <h2 id="login-heading" className="login-form-title">
            Iniciar sesión
          </h2>
          <p className="login-form-desc">
            Ingresa tus credenciales para acceder a la base de clientes.
          </p>

          <form className="login-form" onSubmit={handleSubmit} noValidate>
            <div className="login-field">
              <label htmlFor="login-username">Usuario</label>
              <div className="login-input-wrap">
                <span className="login-input-icon" aria-hidden="true">
                  <User size={18} />
                </span>
                <input
                  id="login-username"
                  name="username"
                  type="text"
                  autoComplete="username"
                  placeholder="Ingresa tu usuario"
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                  disabled={submitting}
                  required
                />
              </div>
            </div>

            <div className="login-field">
              <label htmlFor="login-password">Contraseña</label>
              <div className="login-input-wrap">
                <span className="login-input-icon" aria-hidden="true">
                  <Lock size={18} />
                </span>
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Ingresa tu contraseña"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  disabled={submitting}
                  required
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            {errorMessage ? (
              <motion.div
                className="login-error-box"
                role="alert"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <AlertCircle size={17} aria-hidden="true" />
                <span>{errorMessage}</span>
              </motion.div>
            ) : null}

            <motion.button
              type="submit"
              className="login-submit-btn"
              disabled={submitting}
              whileHover={{ scale: submitting ? 1 : 1.01 }}
              whileTap={{ scale: submitting ? 1 : 0.98 }}
            >
              <span>{submitting ? "Verificando..." : "Ingresar"}</span>
              {!submitting ? <ArrowRight size={18} aria-hidden="true" /> : null}
            </motion.button>
          </form>
        </div>
      </motion.section>
    </motion.main>
  );
}
