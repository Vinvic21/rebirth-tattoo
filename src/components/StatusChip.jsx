import { useOpenStatus } from "../hooks/useOpenStatus.js";

export default function StatusChip({ className = "" }) {
  const status = useOpenStatus();
  return (
    <p className={`chip ${status.open ? "is-open" : "is-closed"} ${className}`} role="status">
      <span className="dot" aria-hidden="true" />
      {status.label}
    </p>
  );
}
