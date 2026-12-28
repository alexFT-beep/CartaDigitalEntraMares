import { motion } from "framer-motion";
import { Calendar, Pencil, Phone, Stamp, UserRound } from "lucide-react";
import type { ClientRecord, SortField, SortMode } from "@entre-mares/shared";

interface ClientsGridTableProps {
  records: ClientRecord[];
  sortField: SortField;
  sortMode: SortMode;
  loading: boolean;
  total: number;
  syncedAt: string | null;
  onEdit: (record: ClientRecord) => void;
}

const EMPTY_TEMPLATE_ROW_COUNT = 8;

const SORT_MODE_LABELS: Record<SortMode, string> = {
  abc: "ABC",
  asc: "Creciente",
  desc: "Decreciente"
};

const SORT_FIELD_LABELS: Record<SortField, string> = {
  cumpleanos: "Cumpleaños",
  nombres: "Nombres",
  telefono: "Teléfono",
  sellos: "Sellos"
};

function formatBirthday(value: string): string {
  if (!value) return "—";
  const parts = value.split("-");
  if (parts.length === 3 && parts[0] && parts[1] && parts[2]) {
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  }
  return value;
}

export function ClientsGridTable({
  records,
  sortField,
  sortMode,
  loading,
  total,
  syncedAt,
  onEdit
}: ClientsGridTableProps) {
  const displayRows: Array<ClientRecord | null> =
    records.length > 0
      ? records
      : Array.from({ length: EMPTY_TEMPLATE_ROW_COUNT }, () => null);

  return (
    <motion.section
      className="grid-card"
      aria-label="Tabla de clientes"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.14, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Vista de tabla para tablets y escritorio */}
      <div className="grid-scroll-wrap grid-desktop-view">
        <table className="registry-table">
          <thead>
            <tr>
              <th scope="col" className="col-index">
                #
              </th>
              <th
                scope="col"
                className={`col-birthday${sortField === "cumpleanos" ? " is-sorted-col" : ""}`}
              >
                <span className="th-inner">
                  <Calendar size={15} aria-hidden="true" />
                  <span>Cumpleaños</span>
                </span>
              </th>
              <th
                scope="col"
                className={`col-names${sortField === "nombres" ? " is-sorted-col" : ""}`}
              >
                <span className="th-inner">
                  <UserRound size={15} aria-hidden="true" />
                  <span>Nombres</span>
                </span>
              </th>
              <th
                scope="col"
                className={`col-phone${sortField === "telefono" ? " is-sorted-col" : ""}`}
              >
                <span className="th-inner">
                  <Phone size={15} aria-hidden="true" />
                  <span>Teléfono</span>
                </span>
              </th>
              <th
                scope="col"
                className={`col-stamps${sortField === "sellos" ? " is-sorted-col" : ""}`}
              >
                <span className="th-inner">
                  <Stamp size={15} aria-hidden="true" />
                  <span>Sellos</span>
                </span>
              </th>
              <th scope="col" className="col-actions">
                Acciones
              </th>
            </tr>
          </thead>

          <tbody key={`${sortField}-${sortMode}-${loading ? "loading" : "ready"}-${total}`}>
            {displayRows.map((record, index) => {
              const rowNumber = String(index + 1).padStart(2, "0");
              const rowKey = record ? record.id : `empty-row-${index}`;

              return (
                <motion.tr
                  key={rowKey}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: Math.min(index * 0.028, 0.24),
                    duration: 0.26,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                >
                  <td className="cell-index">{rowNumber}</td>

                  <td
                    className={sortField === "cumpleanos" ? "cell-sorted-highlight" : undefined}
                  >
                    {record ? (
                      formatBirthday(record.cumpleanos)
                    ) : (
                      <span className="cell-empty-slot" aria-label="Celda vacía" />
                    )}
                  </td>

                  <td className={sortField === "nombres" ? "cell-sorted-highlight" : undefined}>
                    {record ? (
                      <span className="cell-primary-name">{record.nombres}</span>
                    ) : (
                      <span className="cell-empty-slot" aria-label="Celda vacía" />
                    )}
                  </td>

                  <td className={sortField === "telefono" ? "cell-sorted-highlight" : undefined}>
                    {record ? (
                      record.telefono || "—"
                    ) : (
                      <span className="cell-empty-slot" aria-label="Celda vacía" />
                    )}
                  </td>

                  <td
                    className={`cell-stamps${sortField === "sellos" ? " cell-sorted-highlight" : ""}`}
                  >
                    {record ? (
                      <span className="stamps-badge">
                        <Stamp size={13} aria-hidden="true" />
                        <span>{record.sellos}</span>
                      </span>
                    ) : (
                      <span className="cell-empty-slot" aria-label="Celda vacía" />
                    )}
                  </td>

                  <td className="cell-actions">
                    {record ? (
                      <button
                        type="button"
                        className="row-edit-btn"
                        onClick={() => onEdit(record)}
                        aria-label={`Editar a ${record.nombres}`}
                      >
                        <Pencil size={14} aria-hidden="true" />
                        <span>Editar</span>
                      </button>
                    ) : (
                      <span className="cell-empty-action">—</span>
                    )}
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Vista reactiva en tarjetas para celulares */}
      <div className="grid-mobile-cards" aria-live="polite">
        {records.length === 0 ? (
          <div className="mobile-empty-state">
            <p className="mobile-empty-title">Sin clientes registrados</p>
            <p className="mobile-empty-text">
              Pulsa “Agregar cliente” para registrar cumpleaños, nombres, teléfono y sellos.
            </p>
          </div>
        ) : (
          records.map((record, index) => (
            <motion.article
              key={record.id}
              className="mobile-client-card"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(index * 0.03, 0.2), duration: 0.24 }}
            >
              <div className="mobile-card-head">
                <div>
                  <span className="mobile-card-index">
                    #{String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mobile-card-name">{record.nombres}</h3>
                </div>
                <span className="stamps-badge">
                  <Stamp size={13} aria-hidden="true" />
                  <span>{record.sellos}</span>
                </span>
              </div>

              <dl className="mobile-card-fields">
                <div>
                  <dt>Cumpleaños</dt>
                  <dd>{formatBirthday(record.cumpleanos)}</dd>
                </div>
                <div>
                  <dt>Teléfono</dt>
                  <dd>{record.telefono || "—"}</dd>
                </div>
              </dl>

              <button
                type="button"
                className="row-edit-btn mobile-edit-btn"
                onClick={() => onEdit(record)}
              >
                <Pencil size={14} aria-hidden="true" />
                <span>Editar</span>
              </button>
            </motion.article>
          ))
        )}
      </div>

      <div className="grid-status-bar">
        <span>
          <strong>{total}</strong> {total === 1 ? "registro" : "registros"} · Orden:{" "}
          <strong>
            {SORT_FIELD_LABELS[sortField]} ({SORT_MODE_LABELS[sortMode]})
          </strong>
        </span>

        <span>
          {loading
            ? "Actualizando registros..."
            : syncedAt
              ? total === 0
                ? "Sin clientes registrados"
                : "Cambios guardados"
              : "Listo para agregar clientes"}
        </span>
      </div>
    </motion.section>
  );
}
