import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, UserPlus } from "lucide-react";
import type {
  ClientRecord,
  ClientUpsertDTO,
  SortField,
  SortMode
} from "@entre-mares/shared";
import { useAuth } from "../context/AuthContext";
import {
  ApiRequestError,
  createClientRequest,
  deleteClientRequest,
  fetchClientsList,
  updateClientRequest
} from "../lib/apiClient";
import { ClientModal } from "../components/ClientModal";
import { ClientsGridTable } from "../components/ClientsGridTable";
import { FilterToolbar } from "../components/FilterToolbar";
import { PanelHeader } from "../components/PanelHeader";

export function AdminPanelPage() {
  const { user, logout, clearLocalSession } = useAuth();
  const [sortField, setSortField] = useState<SortField>("nombres");
  const [sortMode, setSortMode] = useState<SortMode>("abc");
  const [records, setRecords] = useState<ClientRecord[]>([]);
  const [total, setTotal] = useState(0);
  const [syncedAt, setSyncedAt] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<ClientRecord | null>(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 3000);
  }, []);

  const loadClients = useCallback(
    async (field: SortField, mode: SortMode) => {
      setLoading(true);
      setErrorMessage(null);

      try {
        const response = await fetchClientsList(field, mode);
        setRecords(response.records);
        setTotal(response.total);
        setSyncedAt(response.syncedAt);
      } catch (error) {
        if (error instanceof ApiRequestError && error.status === 401) {
          clearLocalSession();
          return;
        }
        setErrorMessage(
          error instanceof Error ? error.message : "No fue posible consultar el registro."
        );
      } finally {
        setLoading(false);
      }
    },
    [clearLocalSession]
  );

  useEffect(() => {
    void loadClients(sortField, sortMode);
  }, [sortField, sortMode, loadClients]);

  function openAddModal() {
    setEditingRecord(null);
    setModalOpen(true);
  }

  function openEditModal(record: ClientRecord) {
    setEditingRecord(record);
    setModalOpen(true);
  }

  function closeModal() {
    if (saving) return;
    setModalOpen(false);
    setEditingRecord(null);
  }

  async function handleSaveClient(payload: ClientUpsertDTO, existingId?: string) {
    setSaving(true);
    try {
      if (existingId) {
        await updateClientRequest(existingId, payload);
        showToast("Cambios guardados");
      } else {
        await createClientRequest(payload);
        showToast("Cliente agregado");
      }
      setModalOpen(false);
      setEditingRecord(null);
      await loadClients(sortField, sortMode);
    } catch (error) {
      if (error instanceof ApiRequestError && error.status === 401) {
        clearLocalSession();
        return;
      }
      throw error;
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteClient(id: string) {
    setSaving(true);
    try {
      await deleteClientRequest(id);
      setModalOpen(false);
      setEditingRecord(null);
      showToast("Cliente eliminado");
      await loadClients(sortField, sortMode);
    } catch (error) {
      if (error instanceof ApiRequestError && error.status === 401) {
        clearLocalSession();
        return;
      }
      throw error;
    } finally {
      setSaving(false);
    }
  }

  if (!user) return null;

  return (
    <motion.div
      className="panel-shell seigaiha-canvas"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
    >
      <PanelHeader user={user} onLogout={logout} />

      <main className="panel-main">
        <motion.section
          className="panel-intro"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <p className="panel-eyebrow">Base de datos interna</p>
            <h1 className="panel-heading">Registro de clientes</h1>
            <p className="panel-subheading">
              Agrega, edita y ordena cumpleaños, nombres, teléfonos y sellos.
            </p>
          </div>

          <motion.button
            type="button"
            className="add-client-btn"
            onClick={openAddModal}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            <UserPlus size={17} aria-hidden="true" />
            <span>Agregar cliente</span>
          </motion.button>
        </motion.section>

        <FilterToolbar
          sortField={sortField}
          sortMode={sortMode}
          onChangeSortField={setSortField}
          onChangeSortMode={setSortMode}
        />

        {errorMessage ? (
          <div className="grid-error-banner" role="alert">
            {errorMessage}
          </div>
        ) : null}

        <ClientsGridTable
          records={records}
          sortField={sortField}
          sortMode={sortMode}
          loading={loading}
          total={total}
          syncedAt={syncedAt}
          onEdit={openEditModal}
        />
      </main>

      <ClientModal
        open={modalOpen}
        editingRecord={editingRecord}
        saving={saving}
        onClose={closeModal}
        onSave={handleSaveClient}
        onDelete={handleDeleteClient}
      />

      <AnimatePresence>
        {toast ? (
          <motion.div
            className="panel-toast"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
          >
            <CheckCircle2 size={17} aria-hidden="true" />
            <span>{toast}</span>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.div>
  );
}
