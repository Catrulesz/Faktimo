// src/pages/InvoicingPage.js
import { useEffect, useState } from "react";
import api from "../api/api";
import { jsPDF } from "jspdf";
import FilePreviewModal from "../components/FilePreviewModal";




function getUserIdFromToken() {
  const token = localStorage.getItem("token");
  if (!token) return null;
  try {
    const payload = JSON.parse(
      atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))
    );
    return payload.sub || payload.identity || payload.user_id || null;
  } catch {
    return null;
  }
}

export default function InvoicingPage() {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    client_id: "",
    invoice_number: "",
    issue_date: "",
    due_date: "",
    total_amount: "",
    status: "draft",
  });

  const [preview, setPreview] = useState({ url: null, type: null });
  const [selected, setSelected] = useState(null);
  const [previewError, setPreviewError] = useState("");

  const formatDate = (date) => {
  if (!date) return "-";
  return new Date(date).toLocaleDateString("pl-PL");
};

const normalizePL = (text) => text.replace(/[ąćęłńóśżź]/g, (c) =>
  ({ "ą":"a","ć":"c","ę":"e","ł":"l","ń":"n","ó":"o","ś":"s","ż":"z","ź":"z" }[c] || c)
);



const generateInvoicePDF = (invoiceData) => {
  const doc = new jsPDF();

  // --- Kolory i fonty ---
  const primaryColor = [102, 0, 204]; // fiolet
  doc.setTextColor(...primaryColor);
  doc.setFont("helvetica", "bold");

  // --- Nagłówek ---
  doc.setFontSize(22);
  doc.text("Faktura", 20, 20);

  // Opcjonalnie logo po prawej stronie (jeżeli masz base64 lub URL)
  // doc.addImage(logoBase64, "PNG", 150, 10, 40, 20);

  // --- Dane faktury i klienta w boxie ---
  doc.setFontSize(12);
  doc.setDrawColor(...primaryColor);
  doc.setLineWidth(0.5);
  doc.rect(20, 30, 170, 50); // prostokąt wokół sekcji

  // Lewa kolumna (dane faktury)
  doc.text(`Numer faktury: ${invoiceData.number}`, 25, 40);
  doc.text(`Data wystawienia: ${formatDate(invoiceData.issue_date)}`, 25, 50);
  doc.text(`Termin platnosci: ${formatDate(invoiceData.due_date)}`, 25, 60);

  // Prawa kolumna (dane klienta)
  doc.text(`Klient: ${invoiceData.client_name || invoiceData.client}`, 100, 40);
  doc.text(`Adres: ${normalizePL(invoiceData.address) || "-"}`, 100, 50);
  doc.text(`NIP: ${invoiceData.nip || "-"}`, 100, 60);
  doc.text(`Email: ${invoiceData.email || "-"}`, 100, 70);

  // --- Tabela pozycji ---
  doc.setFont("helvetica", "bold");
  doc.setTextColor(0); // czarny tekst
  const startY = 90;
  doc.text("Lp", 20, startY);
  doc.text("Opis", 40, startY);
  doc.text("Ilosc", 120, startY);
  doc.text("Cena", 140, startY);
  doc.text("Wartosc", 160, startY);
  doc.line(20, startY + 2, 190, startY + 2);

  // Wiersze pozycji (na razie puste lub dodaj dane z invoiceData.items)
  let y = startY + 10;
  const items = invoiceData.items || [];
  if (items.length === 0) {
    for (let i = 0; i < 5; i++) {
      doc.text(`${i + 1}`, 20, y);
      doc.text("-", 40, y);
      doc.text("-", 120, y);
      doc.text("-", 140, y);
      doc.text("-", 160, y);
      y += 10;
    }
  } else {
    items.forEach((item, idx) => {
      doc.text(`${idx + 1}`, 20, y);
      doc.text(item.description || "-", 40, y);
      doc.text(String(item.quantity || "-"), 120, y);
      doc.text(String(item.price || "-"), 140, y);
      doc.text(String(item.total || "-"), 160, y);
      y += 10;
    });
  }

  // --- Podsumowanie ---
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text(`Kwota do zaplaty: ${invoiceData.amount} PLN`, 20, y + 20);
  doc.text(`Status: ${invoiceData.status}`, 20, y + 30);

  // --- Zapis PDF ---
  doc.save(`Faktura_${invoiceData.number}.pdf`);
};


  const fetchInvoices = async () => {
    setLoading(true);
    try {
      const res = await api.get("/invoices/get_all_invoices");
      setInvoices(res.data);
    } catch (err) {
      console.error(err);
      alert("Blad pobierania faktur");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInvoices();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      const user_id = getUserIdFromToken();
      const payload = { ...form, user_id };

      // zawsze ustawiamy domyślny status, jeśli pusty lub niepoprawny
    if (!payload.status || !["draft", "sent", "paid", "overdue"].includes(payload.status)) {
      payload.status = "draft";
    }


      await api.post("/invoices/add_invoice", payload);

      setForm({
        client_id: "",
        invoice_number: "",
        issue_date: "",
        due_date: "",
        total_amount: "",
        status: "",
      });

      fetchInvoices();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || "Błąd dodawania faktury");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Usunąć fakturę?")) return;
    try {
      await api.delete(`/invoices/delete_invoice/${id}`);
      fetchInvoices();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || "Błąd usuwania faktury");
    }
  };

  const previewInvoiceDocument = async (document_id) => {
  try {
    const res = await api.get(`/documents/download/${document_id}`, {
      responseType: "blob",
    });
    const url = URL.createObjectURL(res.data);
    window.open(url, "_blank");
  } catch (err) {
    console.error(err);
    alert("Błąd podglądu dokumentu faktury");
  }
};

const previewInvoice = async (id) => {
  try {
    const res = await api.get(`/invoices/get_invoice/${id}`);
    const invoiceData = res.data;
    generateInvoicePDF(invoiceData); // generujemy PDF lokalnie
  } catch (err) {
    console.error(err);
    alert("Nie udało się wygenerować faktury");
  }
};


const viewDoc = async (id) => {
  setPreviewError("");
  try {
    const res = await api.get(`/documents/${id}`, { responseType: "blob" });
    const fileURL = URL.createObjectURL(new Blob([res.data], { type: "application/pdf" }));
    setSelected({ id, fileURL });
  } catch (err) {
    console.error(err);
    setPreviewError("Nie udało się otworzyć dokumentu. Możesz spróbować pobrać plik.");
    setSelected({ id, fileURL: null });
  }
};



  return (
    <div>
      <h2>Moduł fakturowania</h2>

      <section style={{ marginBottom: 20 }}>
        <h3>Dodaj fakturę</h3>

        <form onSubmit={handleAdd}>
          <input
            name="client_id"
            placeholder="Client ID"
            value={form.client_id}
            onChange={handleChange}
            required
          />
          <input
            name="invoice_number"
            placeholder="Nr faktury"
            value={form.invoice_number}
            onChange={handleChange}
            required
          />
          <input
            type="date"
            name="issue_date"
            value={form.issue_date}
            onChange={handleChange}
          />
          <input
            type="date"
            name="due_date"
            value={form.due_date}
            onChange={handleChange}
          />
          <input
            name="total_amount"
            placeholder="Kwota"
            value={form.total_amount}
            onChange={handleChange}
            required
          />
          <input
            name="status"
            placeholder="Status"
            value={form.status}
            onChange={handleChange}
          />

          <button type="submit">Dodaj</button>
        </form>
      </section>

      <section>
        {loading ? (
          <p>Ładowanie...</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Nr</th>
                <th>Klient</th>
                <th>Kwota</th>
                <th>Utworzony przez</th>
                <th>Akcje</th>
              </tr>
            </thead>

            <tbody>
              {invoices.map((i) => (
                <tr key={i.id || i.invoice_id}>
                  <td>{i.id || i.invoice_id}</td>
                  <td>{i.number || i.invoice_number}</td>
                  <td>{i.client || i.client_id}</td>
                  <td>{i.amount || i.total_amount}</td>
                  <td>{i.user || i.user_id}</td>

                  <td>
    <button onClick={() => previewInvoice(i.id || i.invoice_id)}>
      Pobierz PDF
    </button>

    <button
    style={{ marginLeft: 10, cursor: "not-allowed", opacity: 0.6 }}
    disabled
    title="Funkcja dostępna w kolejnych wersjach"
  >
    Przejdź do GOV
  </button>

    <button
        onClick={() => handleDelete(i.id || i.invoice_id)}
        style={{ marginLeft: 10 }}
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
