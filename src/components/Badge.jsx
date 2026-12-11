import { STATUS_LABEL } from "../utils/helpers.js";

export function StatusBadge({ status }) {
  return <span className={`badge badge-${status}`}>{STATUS_LABEL[status]}</span>;
}

export function TypeBadge({ type }) {
  return <span className={`badge type-${type.toLowerCase()}`}>{type}</span>;
}
