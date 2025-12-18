// src/pages/DocumentsPage.js
import { useEffect, useState } from "react";
import api from "../api/api";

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
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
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
    }
  };

  return (
    <div style={{ padding: 20 }}>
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
