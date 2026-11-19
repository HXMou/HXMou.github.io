import { useEffect, useRef } from 'react';

// Modal for an experience record. Opens when `record` is set; closing it calls onClose.
// Native <dialog> keeps focus trapping and Escape handling from the browser.
export default function DetailDialog({ record, onClose }) {
  const ref = useRef(null);
  const returnFocus = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (record && !dialog.open) {
      returnFocus.current = document.activeElement;
      dialog.showModal();
      document.body.classList.add('modal-open');
    } else if (!record && dialog.open) {
      dialog.close();
    }
  }, [record]);

  const handleClose = () => {
    document.body.classList.remove('modal-open');
    if (returnFocus.current?.isConnected) returnFocus.current.focus();
    onClose();
  };

  const onBackdrop = (e) => {
    if (e.target !== ref.current) return;
    const r = ref.current.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) ref.current.close();
  };

  return (
    <dialog className="detail-dialog" ref={ref} aria-labelledby="detail-title" onClose={handleClose} onClick={onBackdrop}>
      <button className="dialog-close" aria-label="Close project details" onClick={() => ref.current.close()}>×</button>
      {record && (
        <div>
          <p className="eyebrow">PROFESSIONAL EXPERIENCE / {record.label}</p>
          <h2 id="detail-title">{record.title}</h2>
          <p className="detail-subtitle">{record.company} · Cork, Ireland<br />{record.date}</p>
          <p className="detail-summary">{record.overview}</p>
          <div className="detail-section"><h3>What I do</h3><ul>{record.actions.map((a) => <li key={a}>{a}</li>)}</ul></div>
          <div className="detail-section"><h3>The analytical connection</h3><p>{record.perspective}</p></div>
          <div className="detail-evidence">{record.evidence}</div>
          <button className="text-link" onClick={() => ref.current.close()}>Back to the portfolio</button>
        </div>
      )}
    </dialog>
  );
}
