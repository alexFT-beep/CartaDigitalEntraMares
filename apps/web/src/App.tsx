import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { LoginView } from "./components/LoginView";
import { SiteFooter } from "./components/SiteFooter";
import { AdminPanelPage } from "./pages/AdminPanelPage";

function AppShell() {
  const { user, checkingSession } = useAuth();

  return (
    <div className="app-root">
      <div className="brand-accent-strip" aria-hidden="true" />

      <div className="view-stage">
        <AnimatePresence mode="wait">
          {checkingSession ? (
            <motion.main
              key="boot"
              className="boot-screen seigaiha-canvas"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="boot-spinner"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 0.9, ease: "linear" }}
                aria-label="Verificando sesión"
              />
            </motion.main>
          ) : user ? (
            <AdminPanelPage key="panel" />
          ) : (
            <LoginView key="login" />
          )}
        </AnimatePresence>
      </div>

      {/* Pie de página idéntico al de la rama feature/carta-digital */}
      <SiteFooter />
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AuthProvider>
        <AppShell />
      </AuthProvider>
    </MotionConfig>
  );
}
