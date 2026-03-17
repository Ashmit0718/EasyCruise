export default function StatusBadge({ status }) {
  const map = {
    completed: { label: 'Completed', cls: 'completed' },
    progress: { label: 'In Progress', cls: 'progress' },
    arriving: { label: 'Arriving', cls: 'arriving' },
    waiting: { label: 'Waiting', cls: 'waiting' },
    cancelled: { label: 'Cancelled', cls: 'danger' },
  };
  const cfg = map[status] || map.completed;

  return (
    <span className={`status-badge ${cfg.cls}`}>
      {cfg.label}
    </span>
  );
}
