import React from "react";

function DocumentPreview({ file }) {
  if (!file) return null;

  const isPDF = file.name.endsWith(".pdf");

  return (
    <div style={{ marginTop: "20px" }}>
      {isPDF ? (
        <iframe
          src={file.url}
          width="80%"
          height="600px"
          title="PDF preview"
        ></iframe>
      ) : (
        <p>Podgląd pliku {file.name} jest niedostępny w tej wersji.</p>
      )}
    </div>
  );
}

export default DocumentPreview;
