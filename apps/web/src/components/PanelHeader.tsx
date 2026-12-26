import { motion } from "framer-motion";
import { LogOut } from "lucide-react";
import { ENTRE_MARES_BRAND, type AuthUserPublic } from "@entre-mares/shared";
import { BrandLogo } from "./BrandLogo";

interface PanelHeaderProps {
  user: AuthUserPublic;
  onLogout: () => Promise<void>;
}

export function PanelHeader({ user, onLogout }: PanelHeaderProps) {
  return (
    <header className="panel-header">
      <div className="panel-header-inner">
        <div className="panel-brand">
          <div className="panel-brand-logo">
            <BrandLogo size={46} />
          </div>
          <div className="panel-brand-text">
            <span className="panel-brand-title">{ENTRE_MARES_BRAND.name}</span>
            <span className="panel-brand-meta">{ENTRE_MARES_BRAND.panelTitle}</span>
          </div>
        </div>

        <div className="panel-session-actions">
          <div className="session-pill" title={`Sesión iniciada como ${user.username}`}>
            <span className="session-dot" aria-hidden="true" />
            <span>{user.displayName}</span>
          </div>

          <motion.button
            type="button"
            className="logout-btn"
            onClick={() => void onLogout()}
            whileTap={{ scale: 0.96 }}
          >
            <LogOut size={15} aria-hidden="true" />
            <span>Cerrar sesión</span>
          </motion.button>
        </div>
      </div>
    </header>
  );
}
