export default function GridOverlay({ visible }) {
  if (!visible) return null;

  return (
    <div className="grid-overlay no-print" aria-hidden="true">
      <div className="grid-container" style={{ height: '100%' }}>
        <div className="grid-overlay-cols">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="grid-overlay-col" />
          ))}
        </div>
      </div>
    </div>
  );
}
