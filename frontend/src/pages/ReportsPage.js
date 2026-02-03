import { useEffect, useState } from "react";
import api from "../api/api";
import { translateStatus, getStatusColor } from "../utils/statusTranslator";

export default function ReportsPage() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);
  const [reportDetails, setReportDetails] = useState(null);

  const [form, setForm] = useState({
    period_start: "",
    period_end: "",
  });

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString("pl-PL");
  };

  const formatDateTime = (dateString) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleString("pl-PL");
  };

  // Pobierz wszystkie raporty
  const fetchReports = async () => {
    setLoading(true);
    try {
      const res = await api.get("/reports/get_all_reports");
      setReports(res.data);
    } catch (err) {
      console.error(err);
      alert("Błąd pobierania raportów");
    } finally {
      setLoading(false);
    }
  };

  // Pobierz szczegóły raportu z fakturami
  const fetchReportDetails = async (reportId) => {
    try {
      const res = await api.get(`/reports/get_report_details/${reportId}`);
      setReportDetails(res.data);
      setSelectedReport(reportId);
    } catch (err) {
      console.error(err);
      alert("Błąd pobierania szczegółów raportu");
    }
  };

  // Generuj raport
  const handleGenerate = async (e) => {
    e.preventDefault();

    if (!form.period_start || !form.period_end) {
      alert("Wypełnij obie daty!");
      return;
    }

    try {
      const res = await api.post("/reports/generate_report", form);
      alert(res.data.message);
      setForm({ period_start: "", period_end: "" });
      fetchReports();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || "Błąd generowania raportu");
    }
  };

  // Usuń raport
  const handleDelete = async (id) => {
    if (!window.confirm("Usunąć raport?")) return;
    try {
      await api.delete(`/reports/delete_report/${id}`);
      fetchReports();
      if (selectedReport === id) {
        setSelectedReport(null);
        setReportDetails(null);
      }
      alert("Raport usunięty");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || "Błąd usuwania raportu");
    }
  };

  // Pobierz PDF
  const handleDownloadPDF = async (id) => {
    try {
      const response = await api.get(`/reports/${id}/pdf`, {
        responseType: 'blob'
      });
      
      // Utwórz link do pobrania
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `raport_${id}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      console.error(err);
      alert("Błąd pobierania PDF");
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div style={{ padding: 20 }}>
      <h2>Raporty</h2>

      {/* Formularz generowania raportu */}
      <section
        style={{
          marginBottom: 40,
          border: "1px solid #ddd",
          padding: 20,
          borderRadius: 8,
          backgroundColor: "#f9f9f9",
        }}
      >
        <h3>Wygeneruj nowy raport</h3>
        <form onSubmit={handleGenerate}>
          <div style={{ display: "flex", gap: 10, alignItems: "flex-end" }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: "block", marginBottom: 5 }}>
                Data początkowa:
              </label>
              <input
                type="date"
                name="period_start"
                value={form.period_start}
                onChange={handleChange}
                required
                style={{ width: "100%", padding: 8 }}
              />
            </div>

            <div style={{ flex: 1 }}>
              <label style={{ display: "block", marginBottom: 5 }}>
                Data końcowa:
              </label>
              <input
                type="date"
                name="period_end"
                value={form.period_end}
                onChange={handleChange}
                required
                style={{ width: "100%", padding: 8 }}
              />
            </div>

            <button
              type="submit"
              style={{
                padding: "12px 30px",
                backgroundColor: "#2196F3",
                color: "white",
                border: "none",
                borderRadius: 5,
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Generuj raport
            </button>
          </div>
        </form>
      </section>

      {/* Lista raportów */}
      <section style={{ marginBottom: 40 }}>
        <h3>Lista raportów</h3>
        {loading ? (
          <p>Ładowanie...</p>
        ) : reports.length === 0 ? (
          <p style={{ color: "#999" }}>Brak raportów. Wygeneruj pierwszy raport powyżej.</p>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ backgroundColor: "#f5f5f5" }}>
                <th style={{ padding: 10, border: "1px solid #ddd" }}>ID</th>
                <th style={{ padding: 10, border: "1px solid #ddd" }}>
                  Okres
                </th>
                <th style={{ padding: 10, border: "1px solid #ddd" }}>
                  Suma przychodów
                </th>
                <th style={{ padding: 10, border: "1px solid #ddd" }}>
                  Suma VAT
                </th>
                <th style={{ padding: 10, border: "1px solid #ddd" }}>
                  Wygenerowano
                </th>
                <th style={{ padding: 10, border: "1px solid #ddd" }}>
                  Utworzył
                </th>
                <th style={{ padding: 10, border: "1px solid #ddd" }}>
                  Akcje
                </th>
              </tr>
            </thead>

            <tbody>
              {reports.map((report) => (
                <tr
                  key={report.id}
                  style={{
                    backgroundColor:
                      selectedReport === report.id ? "#e3f2fd" : "white",
                  }}
                >
                  <td style={{ padding: 10, border: "1px solid #ddd" }}>
                    {report.id}
                  </td>
                  <td style={{ padding: 10, border: "1px solid #ddd" }}>
                    {formatDate(report.period_start)} -{" "}
                    {formatDate(report.period_end)}
                  </td>
                  <td
                    style={{
                      padding: 10,
                      border: "1px solid #ddd",
                      fontWeight: "bold",
                    }}
                  >
                    {parseFloat(report.total).toFixed(2)} PLN
                  </td>
                  <td style={{ padding: 10, border: "1px solid #ddd" }}>
                    {parseFloat(report.vat).toFixed(2)} PLN
                  </td>
                  <td style={{ padding: 10, border: "1px solid #ddd" }}>
                    {formatDateTime(report.generated_at)}
                  </td>
                  <td style={{ padding: 10, border: "1px solid #ddd" }}>
                    {report.created_by}
                  </td>

                  <td style={{ padding: 10, border: "1px solid #ddd" }}>
                    <button
                      onClick={() => fetchReportDetails(report.id)}
                      style={{
                        padding: "5px 10px",
                        backgroundColor: "#2196F3",
                        color: "white",
                        border: "none",
                        borderRadius: 3,
                        cursor: "pointer",
                        marginRight: 5,
                      }}
                    >
                      Szczegóły
                    </button>

                    <button
                      onClick={() => handleDownloadPDF(report.id)}
                      style={{
                        padding: "5px 10px",
                        backgroundColor: "#4CAF50",
                        color: "white",
                        border: "none",
                        borderRadius: 3,
                        cursor: "pointer",
                        marginRight: 5,
                      }}
                    >
                      PDF
                    </button>

                    <button
                      onClick={() => handleDelete(report.id)}
                      style={{
                        padding: "5px 10px",
                        backgroundColor: "#f44336",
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

      {/* Szczegóły raportu */}
      {reportDetails && (
        <section
          style={{
            border: "2px solid #2196F3",
            padding: 20,
            borderRadius: 8,
            backgroundColor: "#e3f2fd",
          }}
        >
          <h3>
            Szczegóły raportu #{reportDetails.report.id}
            <button
              onClick={() => {
                setSelectedReport(null);
                setReportDetails(null);
              }}
              style={{
                float: "right",
                padding: "5px 15px",
                backgroundColor: "#999",
                color: "white",
                border: "none",
                borderRadius: 3,
                cursor: "pointer",
              }}
            >
              Zamknij
            </button>
          </h3>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 20,
              marginBottom: 20,
            }}
          >
            <div>
              <p>
                <strong>Okres:</strong>{" "}
                {formatDate(reportDetails.report.period_start)} -{" "}
                {formatDate(reportDetails.report.period_end)}
              </p>
              <p>
                <strong>Utworzył:</strong> {reportDetails.report.created_by}
              </p>
              <p>
                <strong>Wygenerowano:</strong>{" "}
                {formatDateTime(reportDetails.report.generated_at)}
              </p>
            </div>
            <div>
              <p style={{ fontSize: "18px" }}>
                <strong>Suma przychodów:</strong>{" "}
                <span style={{ color: "#4CAF50", fontWeight: "bold" }}>
                  {parseFloat(reportDetails.report.total_income).toFixed(2)} PLN
                </span>
              </p>
              <p style={{ fontSize: "18px" }}>
                <strong>Suma VAT:</strong>{" "}
                <span style={{ color: "#FF9800", fontWeight: "bold" }}>
                  {parseFloat(reportDetails.report.total_vat).toFixed(2)} PLN
                </span>
              </p>
            </div>
          </div>

          <h4>Faktury w okresie ({reportDetails.invoices.length})</h4>
          {reportDetails.invoices.length === 0 ? (
            <p style={{ color: "#999" }}>Brak faktur w tym okresie</p>
          ) : (
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ backgroundColor: "#1976D2", color: "white" }}>
                  <th style={{ padding: 8, border: "1px solid #ddd" }}>Lp</th>
                  <th style={{ padding: 8, border: "1px solid #ddd" }}>
                    Numer faktury
                  </th>
                  <th style={{ padding: 8, border: "1px solid #ddd" }}>
                    Data wystawienia
                  </th>
                  <th style={{ padding: 8, border: "1px solid #ddd" }}>
                    Klient
                  </th>
                  <th style={{ padding: 8, border: "1px solid #ddd" }}>
                    Kwota brutto
                  </th>
                  <th style={{ padding: 8, border: "1px solid #ddd" }}>
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {reportDetails.invoices.map((invoice, idx) => (
  <tr key={invoice.id}>
    <td style={{ padding: 8, border: "1px solid #ddd" }}>
      {idx + 1}
    </td>
    <td style={{ padding: 8, border: "1px solid #ddd" }}>
      {invoice.number}
    </td>
    <td style={{ padding: 8, border: "1px solid #ddd" }}>
      {formatDate(invoice.issue_date)}
    </td>
    <td style={{ padding: 8, border: "1px solid #ddd" }}>
      {invoice.client}
    </td>
    <td
      style={{
        padding: 8,
        border: "1px solid #ddd",
        fontWeight: "bold",
      }}
    >
      {parseFloat(invoice.total_amount).toFixed(2)} PLN
    </td>
    <td style={{ padding: 8, border: "1px solid #ddd" }}>
      {/* ← ZMIENIONO */}
      <span
        style={{
          padding: "3px 8px",
          borderRadius: 3,
          backgroundColor: getStatusColor(invoice.status),
          color: "white",
          fontSize: "0.85em",
          fontWeight: "bold"
        }}
      >
        {translateStatus(invoice.status)}
      </span>
    </td>
  </tr>
))}
              </tbody>
            </table>
          )}
        </section>
      )}
    </div>
  );
}
