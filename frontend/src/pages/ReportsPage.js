// src/pages/ReportsPage.js
import { useEffect, useState } from "react";
import api from "../api/api";

function getUserIdFromToken() {
  const token = localStorage.getItem("token");
  if (!token) return null;
  try {
    const payload = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
    return payload.sub || payload.identity || payload.user_id || null;
  } catch {
    return null;
  }
}

export default function ReportsPage() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ period_start: "", period_end: "" });

  const fetchReports = async () => {
    setLoading(true);
    try {
      const res = await api.get("/reports/get_all_reports");
      setReports(res.data);
    } catch (err) {
      console.error(err);
      alert("Błąd pobierania raportów");
    } finally { setLoading(false); }
  };

  useEffect(() => { fetchReports(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleGenerate = async (e) => {
    e.preventDefault();
    try {
      const user_id = getUserIdFromToken();
      const payload = { ...form, user_id };
      const res = await api.post("/reports/generate_report", payload);
      alert(res.data?.message || "Raport wygenerowany");
      fetchReports();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || "Błąd generowania raportu");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Usunąć raport?")) return;
    try {
      await api.delete(`/reports/delete_report/${id}`);
      fetchReports();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || "Błąd usuwania raportu");
    }
  };

  const downloadReport = async (id) => {
    // jeśli backend zwraca plik -> responseType: 'blob'
    try {
      const res = await api.get(`/reports/get_report/${id}`, { responseType: "blob" });
      const fileURL = URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = fileURL;
      link.download = `report_${id}.pdf`;
      link.click();
    } catch (err) {
      // jeżeli endpoint zwraca JSON -> pobierz normalnie
      try {
        const res2 = await api.get(`/reports/get_report/${id}`);
        // pokaż JSON w nowym oknie
        const w = window.open("", "_blank");
        w.document.write(`<pre>${JSON.stringify(res2.data, null, 2)}</pre>`);
      } catch (e) {
        console.error(e);
        alert("Błąd pobierania raportu");
      }
    }
  };

  

  return (
    <div>
      <h2>Raporty</h2>

      <section style={{ marginBottom: 20 }}>
        <h3>Generuj raport</h3>
        <form onSubmit={handleGenerate}>
          <input type="date" name="period_start" value={form.period_start} onChange={handleChange} required />
          <input type="date" name="period_end" value={form.period_end} onChange={handleChange} required />
          <button type="submit">Generuj</button>
        </form>
      </section>

      <section>
        {loading ? <p>Ładowanie...</p> : (
          <table>
            <thead><tr><th>ID</th><th>Period start</th><th>Period end</th><th>Total</th><th>Created by</th><th>Akcje</th></tr></thead>
            <tbody>
              {reports.map(r => (
                <tr key={r.id || r.report_id}>
                  <td>{r.id || r.report_id}</td>
                  <td>{r["period start"] || r.period_start}</td>
                  <td>{r["period end"] || r.period_end}</td>
                  <td>{r.total || r.total_income}</td>
                  <td>{r["created by"] || r.user?.username}</td>
                  <td>
                    <button onClick={() => downloadReport(r.id || r.report_id)}>Pobierz</button>
                    <button onClick={() => handleDelete(r.id || r.report_id)}>Usuń</button>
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
