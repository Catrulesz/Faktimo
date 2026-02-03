// src/pages/DocumentsPage.js
import { useEffect, useState } from "react";
import api from "../api/api";

<<<<<<< HEAD
function DocumentsPage() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [category, setCategory] = useState("");

  // Mapowanie kategorii na język polski
  const categoryNames = {
    invoice: "Faktura",
    report: "Raport",
    other: "Inne",
  };

  const categoryColors = {
    invoice: "#007bff",
    report: "#28a745",
    other: "#6c757d",
  };

  const fetchDocuments = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get("/documents/documents", {
        params: category ? { category } : {},
      });
      setDocuments(res.data);
    } catch (err) {
      console.error(err);
      setError("Nie udało się pobrać dokumentów");
=======
export default function DocumentsPage() {
  const [docs, setDocs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(null);

  // Pobranie dokumentów zalogowanego użytkownika
  const fetchDocs = async () => {
    setLoading(true);
    try {
      const res = await api.get("/documents/"); // <-- końcowy slash eliminuje 308
      setDocs(res.data);
    } catch (err) {
      console.error("Błąd pobierania dokumentów:", err);
      alert("Błąd pobierania dokumentów");
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
<<<<<<< HEAD
    fetchDocuments();
  }, [category]);

  const handleDelete = async (id) => {
    if (!window.confirm("Czy na pewno chcesz usunąć dokument?")) return;

    try {
      await api.delete(`/documents/delete_document/${id}`);
      setDocuments((prev) => prev.filter((d) => d.id !== id));
      alert("Dokument usunięty pomyślnie!");
    } catch (err) {
      console.error(err);
      alert("Nie udało się usunąć dokumentu (wymagane uprawnienia admina)");
    }
  };

  const handlePreview = async (id) => {
    try {
      const res = await api.get(`/documents/documents/${id}`);
      const doc = res.data;
      alert(
        `Szczegóły dokumentu\n\n` +
        `Tytuł: ${doc.title}\n` +
        `Kategoria: ${categoryNames[doc.category] || doc.category}\n` +
        `Użytkownik: ${doc.user}\n` +
        `Utworzony: ${new Date(doc.created_at).toLocaleString("pl-PL")}`
      );
    } catch (err) {
      console.error(err);
      alert("Nie udało się pobrać dokumentu");
=======
    fetchDocs();
  }, []);

  // Usuwanie dokumentu
  const handleDelete = async (id) => {
    if (!window.confirm("Usunąć dokument?")) return;
    try {
      await api.delete(`/documents/${id}`);
      fetchDocs();
      if (selected?.id === id) setSelected(null);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || "Błąd usuwania dokumentu");
    }
  };

  // Podgląd dokumentu (pobranie świeżych danych z backendu)
  const viewDoc = async (id) => {
    try {
      const res = await api.get(`/documents/${id}`);
      setSelected(res.data);
    } catch (err) {
      console.error(err);
      alert("Błąd pobierania dokumentu");
    }
  };

  // Pobranie pliku dokumentu
  const previewFile = async (id) => {
    try {
      const res = await api.get(`/documents/download/${id}`, { responseType: "blob" });
      const url = URL.createObjectURL(res.data);
      window.open(url, "_blank");
    } catch (err) {
      console.error(err);
      alert("Nie udało się pobrać pliku");
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
    }
  };

  return (
    <div style={{ padding: 20 }}>
<<<<<<< HEAD
      <h2>Zarządzanie dokumentami</h2>

      {/* Filtry */}
      <section
        style={{
          marginBottom: 30,
          padding: 20,
          border: "1px solid #ddd",
          borderRadius: 8,
          backgroundColor: "#f9f9f9",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <label style={{ fontWeight: "bold" }}>Filtr kategorii:</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={{
              padding: 10,
              border: "1px solid #ddd",
              borderRadius: 5,
              fontSize: 14,
              minWidth: 200,
            }}
          >
            <option value="">Wszystkie kategorie</option>
            <option value="invoice">Faktury</option>
            <option value="report">Raporty</option>
            <option value="other">Inne</option>
          </select>

          {category && (
            <button
              onClick={() => setCategory("")}
              style={{
                padding: "8px 15px",
                backgroundColor: "#6c757d",
                color: "white",
                border: "none",
                borderRadius: 5,
                cursor: "pointer",
              }}
            >
              Wyczyść filtr
            </button>
          )}
        </div>
      </section>

      {/* Lista dokumentów */}
      <section>
        <h3>
          Lista dokumentów 
        </h3>

        {loading ? (
          <p>Ładowanie...</p>
        ) : error ? (
          <p style={{ color: "red", padding: 20, textAlign: "center" }}>
            {error}
          </p>
        ) : documents.length === 0 ? (
          <div
            style={{
              padding: 40,
              textAlign: "center",
              backgroundColor: "#f9f9f9",
              borderRadius: 8,
              border: "1px dashed #ddd",
            }}
          >
            <p style={{ fontSize: 48, margin: 0 }}>-</p>
            <p style={{ color: "#999", fontSize: 16 }}>
              {category 
                ? `Brak dokumentów w kategorii "${categoryNames[category]}"`
                : "Brak dokumentów. Dokumenty są tworzone automatycznie przy generowaniu faktur i raportów."}
            </p>
          </div>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ backgroundColor: "#f5f5f5" }}>
                <th style={{ padding: 10, border: "1px solid #ddd", textAlign: "left" }}>
                  ID
                </th>
                <th style={{ padding: 10, border: "1px solid #ddd", textAlign: "left" }}>
                  Tytuł
                </th>
                <th style={{ padding: 10, border: "1px solid #ddd", textAlign: "left" }}>
                  Kategoria
                </th>
                <th style={{ padding: 10, border: "1px solid #ddd", textAlign: "left" }}>
                  Użytkownik
                </th>
                <th style={{ padding: 10, border: "1px solid #ddd", textAlign: "left" }}>
                  Utworzono
                </th>
                <th style={{ padding: 10, border: "1px solid #ddd", textAlign: "center" }}>
                  Akcje
                </th>
              </tr>
            </thead>

            <tbody>
              {documents.map((doc) => (
                <tr key={doc.id}>
                  <td style={{ padding: 10, border: "1px solid #ddd" }}>
                    {doc.id}
                  </td>
                  <td style={{ padding: 10, border: "1px solid #ddd", fontWeight: "bold" }}>
                    {doc.title}
                  </td>
                  <td style={{ padding: 10, border: "1px solid #ddd" }}>
                    <span
                      style={{
                        padding: "3px 10px",
                        borderRadius: 3,
                        backgroundColor: categoryColors[doc.category] || "#6c757d",
                        color: "white",
                        fontSize: "0.85em",
                        fontWeight: "bold",
                      }}
                    >
                      {categoryNames[doc.category] || doc.category}
                    </span>
                  </td>
                  <td style={{ padding: 10, border: "1px solid #ddd" }}>
                    {doc.user}
                  </td>
                  <td style={{ padding: 10, border: "1px solid #ddd" }}>
                    {new Date(doc.created_at).toLocaleDateString("pl-PL")}
                    <br />
                    <span style={{ fontSize: "0.85em", color: "#999" }}>
                      {new Date(doc.created_at).toLocaleTimeString("pl-PL")}
                    </span>
                  </td>
                  <td style={{ padding: 10, border: "1px solid #ddd", textAlign: "center" }}>
                    <button
                      onClick={() => handlePreview(doc.id)}
                      style={{
                        padding: "5px 15px",
                        backgroundColor: "#007bff",
                        color: "white",
                        border: "none",
                        borderRadius: 3,
                        cursor: "pointer",
                        marginRight: 5,
                      }}
                    >
                      Podgląd
                    </button>
                    <button
                      onClick={() => handleDelete(doc.id)}
                      style={{
                        padding: "5px 15px",
                        backgroundColor: "#dc3545",
                        color: "white",
                        border: "none",
                        borderRadius: 3,
                        cursor: "pointer",
                      }}
                    >
                      Usuń
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}

export default DocumentsPage;
=======
      <h2>Dokumenty</h2>

      {loading ? <p>Ładowanie...</p> : (
        <div style={{ display: "flex", gap: 20 }}>
          {/* Lista dokumentów */}
          <div style={{ flex: 1 }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Tytuł</th>
                  <th>Kategoria</th>
                  <th>Użytkownik</th>
                  <th>Data</th>
                  <th>Akcje</th>
                </tr>
              </thead>
              <tbody>
                {docs.map(d => (
                  <tr key={d.id}>
                    <td>{d.id}</td>
                    <td>{d.title}</td>
                    <td>{d.category}</td>
                    <td>{d.user}</td>
                    <td>{new Date(d.created_at).toLocaleString()}</td>
                    <td>
                      <button onClick={() => viewDoc(d.id)}>Szczegóły</button>
                      <button onClick={() => handleDelete(d.id)}>Usuń</button>
                      <button onClick={() => previewFile(d.id)}>Podgląd</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Szczegóły wybranego dokumentu */}
          <div style={{ width: 400 }}>
            {selected ? (
              <div>
                <h3>Szczegóły dokumentu</h3>
                <p><b>Tytuł:</b> {selected.title}</p>
                <p><b>Kategoria:</b> {selected.category}</p>
                <p><b>Użytkownik:</b> {selected.user}</p>
                <p><b>Plik:</b> {selected.file_path} ({selected.extension})</p>
                <p><b>Utworzono:</b> {new Date(selected.created_at).toLocaleString()}</p>
              </div>
            ) : <p>Wybierz dokument, aby zobaczyć szczegóły</p>}
          </div>
        </div>
      )}
    </div>
  );
}
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
