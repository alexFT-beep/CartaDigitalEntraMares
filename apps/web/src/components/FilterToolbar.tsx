import { motion } from "framer-motion";
import { ArrowDownZA, ArrowUpAZ, SortAsc } from "lucide-react";
import type { SortField, SortMode } from "@entre-mares/shared";

interface FilterToolbarProps {
  sortField: SortField;
  sortMode: SortMode;
  onChangeSortField: (field: SortField) => void;
  onChangeSortMode: (mode: SortMode) => void;
}

const FIELD_OPTIONS: readonly { value: SortField; label: string }[] = [
  { value: "cumpleanos", label: "Cumpleaños" },
  { value: "nombres", label: "Nombres" },
  { value: "telefono", label: "Teléfono" },
  { value: "sellos", label: "Sellos" }
];

const SORT_OPTIONS: readonly {
  value: SortMode;
  label: string;
  Icon: typeof SortAsc;
}[] = [
  { value: "abc", label: "ABC", Icon: SortAsc },
  { value: "asc", label: "Creciente", Icon: ArrowUpAZ },
  { value: "desc", label: "Decreciente", Icon: ArrowDownZA }
];

export function FilterToolbar({
  sortField,
  sortMode,
  onChangeSortField,
  onChangeSortMode
}: FilterToolbarProps) {
  return (
    <motion.section
      className="filter-toolbar"
      aria-label="Filtros y ordenamiento del registro"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.08, duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="filter-group" role="group" aria-label="Ordenar por columna">
        <span className="filter-label">Columna</span>
        <div className="segmented-track">
          {FIELD_OPTIONS.map((option) => {
            const isActive = sortField === option.value;
            return (
              <motion.button
                key={option.value}
                type="button"
                className={`segmented-btn${isActive ? " is-active-field" : ""}`}
                onClick={() => onChangeSortField(option.value)}
                aria-pressed={isActive}
                whileTap={{ scale: 0.96 }}
              >
                {isActive ? (
                  <motion.span
                    layoutId="active-field-pill"
                    className="segmented-pill-bg-field"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  />
                ) : null}
                <span>{option.label}</span>
              </motion.button>
            );
          })}
        </div>
      </div>

      <div className="filter-group" role="group" aria-label="Modo de filtrado">
        <span className="filter-label">Filtrar</span>
        <div className="segmented-track">
          {SORT_OPTIONS.map(({ value, label, Icon }) => {
            const isActive = sortMode === value;
            return (
              <motion.button
                key={value}
                type="button"
                className={`segmented-btn${isActive ? " is-active" : ""}`}
                onClick={() => onChangeSortMode(value)}
                aria-pressed={isActive}
                whileTap={{ scale: 0.96 }}
              >
                {isActive ? (
                  <motion.span
                    layoutId="active-sort-pill"
                    className="segmented-pill-bg"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                ) : null}
                <Icon size={15} aria-hidden="true" />
                <span>{label}</span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}
