import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, Minus, Plus, Trash2, X } from "lucide-react";
import type { ClientRecord, ClientUpsertDTO } from "@entre-mares/shared";

interface ClientModalProps {
  open: boolean;
  editingRecord: ClientRecord | null;
  saving: boolean;
  onClose: () => void;
  onSave: (payload: ClientUpsertDTO, existingId?: string) => Promise<void>;
  onDelete?: (id: string) => Promise<void>;
}

export function ClientModal({
  open,
  editingRecord,
  saving,
  onClose,
  onSave,
  onDelete
}: ClientModalProps) {
  const [cumpleanos, setCumpleanos] = useState("");
  const [nombres, setNombres] = useState("");
  const [telefono, setTelefono] = useState("");
  const [sellos, setSellos] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (!open) return;
    setErrorMessage(null);
    setConfirmDelete(false);
    if (editingRecord) {
      setCumpleanos(editingRecord.cumpleanos);
      setNombres(editingRecord.nombres);
      setTelefono(editingRecord.telefono);
      setSellos(editingRecord.sellos);
    } else {
      setCumpleanos("");
      setNombres("");
      setTelefono("");
      setSellos(0);
    }
  }, [open, editingRecord]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && !saving) {
        onClose();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, saving, onClose]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    if (!nombres.trim()) {
      setErrorMessage("Ingresa el nombre del cliente.");
      return;
    }

    try {
      await onSave(
        {
          cumpleanos: cumpleanos.trim(),
          nombres: nombres.trim(),
          telefono: telefono.trim(),
          sellos: Math.max(0, Math.min(999, Math.floor(Number(sellos) || 0)))
        },
        editingRecord?.id
      );
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "No fue posible guardar los cambios."
      );
    }
  }

  async function handleDelete() {
    if (!editingRecord || !onDelete) return;
    setErrorMessage(null);
    try {
      await onDelete(editingRecord.id);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "No fue posible eliminar el registro."
      );
    }
  }

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="client-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => {
            if (!saving) onClose();
          }}
        >
          <motion.div
            className="modal-card"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <p className="modal-eyebrow">
                  {editingRecord ? "Editar registro" : "Nuevo registro"}
                </p>
                <h2 id="client-modal-title" className="modal-title">
                  {editingRecord ? "Actualizar cliente" : "Agregar cliente"}
                </h2>
              </div>

              <button
                type="button"
                className="modal-close-btn"
                onClick={onClose}
                disabled={saving}
                aria-label="Cerrar formulario"
              >
                <X size={20} />
              </button>
            </div>

            <form className="modal-form" onSubmit={handleSubmit} noValidate>
              <div className="modal-field">
                <label htmlFor="client-nombres">
                  Nombres <span className="required-mark">*</span>
                </label>
                <input
                  id="client-nombres"
                  type="text"
                  placeholder="Nombre completo del cliente"
                  value={nombres}
                  onChange={(event) => setNombres(event.target.value)}
                  disabled={saving}
                  maxLength={120}
                  autoFocus
                  required
                />
              </div>

              <div className="modal-row-two">
                <div className="modal-field">
                  <label htmlFor="client-cumpleanos">Cumpleaños</label>
                  <input
                    id="client-cumpleanos"
                    type="date"
                    value={cumpleanos}
                    onChange={(event) => setCumpleanos(event.target.value)}
                    disabled={saving}
                  />
                </div>

                <div className="modal-field">
                  <label htmlFor="client-telefono">Teléfono</label>
                  <input
                    id="client-telefono"
                    type="tel"
                    inputMode="tel"
                    placeholder="Ej. 942 716 711"
                    value={telefono}
                    onChange={(event) => setTelefono(event.target.value)}
                    disabled={saving}
                    maxLength={30}
                  />
                </div>
              </div>

              <div className="modal-field">
                <label htmlFor="client-sellos">Sellos</label>
                <div className="sellos-stepper">
                  <button
                    type="button"
                    className="stepper-btn"
                    onClick={() => setSellos((prev) => Math.max(0, prev - 1))}
                    disabled={saving || sellos <= 0}
                    aria-label="Restar un sello"
                  >
                    <Minus size={16} />
                  </button>
                  <input
                    id="client-sellos"
                    type="number"
                    min={0}
                    max={999}
                    step={1}
                    value={sellos}
                    onChange={(event) => {
                      const val = Number(event.target.value);
                      setSellos(Number.isFinite(val) ? Math.max(0, Math.min(999, Math.floor(val))) : 0);
                    }}
                    disabled={saving}
                  />
                  <button
                    type="button"
                    className="stepper-btn"
                    onClick={() => setSellos((prev) => Math.min(999, prev + 1))}
                    disabled={saving || sellos >= 999}
                    aria-label="Sumar un sello"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              {errorMessage ? (
                <div className="login-error-box" role="alert">
                  <AlertCircle size={17} aria-hidden="true" />
                  <span>{errorMessage}</span>
                </div>
              ) : null}

              <div className="modal-actions">
                {editingRecord && onDelete ? (
                  confirmDelete ? (
                    <button
                      type="button"
                      className="modal-delete-confirm-btn"
                      onClick={() => void handleDelete()}
                      disabled={saving}
                    >
                      <Trash2 size={15} aria-hidden="true" />
                      <span>Confirmar eliminación</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="modal-delete-btn"
                      onClick={() => setConfirmDelete(true)}
                      disabled={saving}
                    >
                      <Trash2 size={15} aria-hidden="true" />
                      <span>Eliminar</span>
                    </button>
                  )
                ) : (
                  <span />
                )}

                <div className="modal-actions-right">
                  <button
                    type="button"
                    className="modal-cancel-btn"
                    onClick={onClose}
                    disabled={saving}
                  >
                    Cancelar
                  </button>
                  <motion.button
                    type="submit"
                    className="modal-save-btn"
                    disabled={saving}
                    whileTap={{ scale: saving ? 1 : 0.97 }}
                  >
                    {saving
                      ? "Guardando..."
                      : editingRecord
                        ? "Guardar cambios"
                        : "Agregar cliente"}
                  </motion.button>
                </div>
              </div>
            </form>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
