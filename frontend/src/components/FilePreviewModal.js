import React from "react";

export default function FilePreviewModal({ fileUrl, fileType, onClose }) {
  if (!fileUrl) return null;

  const isImage = fileType.startsWith("image/");
  const isPDF = fileType === "application/pdf";
  const isText = fileType.startsWith("text/");

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <button style={styles.close} onClick={onClose}>X</button>

        {/* PODGLĄD PDF */}
        {isPDF && (
          <iframe
            src={fileUrl}
            title="PDF preview"
            style={{ width: "100%", height: "100%" }}
          />
        )}

        {/* PODGLĄD OBRAZÓW */}
        {isImage && (
          <img
            src={fileUrl}
            alt="preview"
            style={{ maxWidth: "100%", maxHeight: "100%" }}
          />
        )}

        {/* PODGLĄD TEKSTÓW */}
        {isText && (
          <iframe
            src={fileUrl}
            title="Text preview"
            style={{ width: "100%", height: "100%", border: "none" }}
          />
        )}

        {/* FALLBACK */}
        {!isPDF && !isImage && !isText && (
          <div>
            <p>Nie można wyświetlić podglądu tego rodzaju pliku.</p>
            <a href={fileUrl} download>
              Pobierz
            </a>
          </div>
        )}

      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    backgroundColor: "rgba(0,0,0,0.6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 9999,
  },
  modal: {
    width: "80vw",
    height: "80vh",
    backgroundColor: "white",
    padding: "10px",
    borderRadius: "8px",
    position: "relative",
  },
  close: {
    position: "absolute",
    right: 10,
    top: 10,
    fontSize: "18px",
    cursor: "pointer"
  }
};
