import { useEffect, useRef } from "react";

export default function PreviewDialog({ project, onClose, onCopy }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    let pressedOutside = false;
    const handlePointerDown = (e) => {
      pressedOutside = isOutside(e);
    };
    const handlePointerUp = (e) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, []);

  const handleClose = () => {
    if (dialogRef.current) {
      dialogRef.current.returnValue = "";
    }
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="command-dialog"
      closedby="any"
      aria-labelledby="preview-dialog-title"
      onClose={handleClose}
    >
      {project && (
        <div className="dialog-surface" style={{ "--project-accent": project.accent }}>
          <div className="dialog-header">
            <span className="project-index">{project.number} · DEMO INDEPENDIENTE</span>
            <form method="dialog">
              <button
                type="submit"
                className="icon-close-btn"
                aria-label="Cerrar ventana"
                autoFocus
              >
                ✕
              </button>
            </form>
          </div>

          <h1 id="preview-dialog-title" className="dialog-title">
            {project.name}
          </h1>
          <p className="dialog-sector">{project.sector}</p>
          <p className="dialog-desc">{project.problem}</p>

          <div className="dialog-spec-box">
            <div className="spec-row">
              <span className="spec-label">Enlace en config</span>
              <code className="spec-value">{project.demoUrl}</code>
            </div>
            <div className="spec-row">
              <span className="spec-label">Carpeta local</span>
              <code className="spec-value">portafolio/proyectos/{project.folderName}</code>
            </div>
            <div className="spec-row">
              <span className="spec-label">Puerto local Vite</span>
              <code className="spec-value">{project.localUrl}</code>
            </div>
          </div>

          <p className="dialog-hint">
            Cuando publiques este proyecto, pega su URL en{" "}
            <code>frontend/src/config/projects.js</code> y el botón abrirá directamente en línea.
          </p>

          <div className="dialog-actions">
            <a
              href={project.localUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Abrir en local ({project.localUrl.replace("http://", "")}) →
            </a>
            <button
              type="button"
              className="btn-secondary"
              onClick={() =>
                onCopy(
                  `cd C:\\Users\\DELL\\portafolio\\proyectos\\${project.folderName}; npm run dev`,
                  `Comando local de ${project.name} copiado`
                )
              }
            >
              Copiar comando dev
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
