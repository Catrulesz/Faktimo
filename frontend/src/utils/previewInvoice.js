function InvoicePreview({ invoice }) {
  if (!invoice) return null;

  const items = invoice.items || [];

  const formatDate = (date) => {
  if (!date) return "-";
  return new Date(date).toLocaleDateString("pl-PL");
};

const normalizePL = (text) => {
  if (!text) return "";

  return text
    .toString()
    .replace(/[ąćęłńóśżź]/g, (c) =>
      ({
        "ą": "a",
        "ć": "c",
        "ę": "e",
        "ł": "l",
        "ń": "n",
        "ó": "o",
        "ś": "s",
        "ż": "z",
        "ź": "z",
      }[c] || c)
    );
};

  return (
    <div style={{ fontFamily: "Arial", color: "#333" }}>
      <h1 style={{ color: "#6600cc", textAlign: "center" }}>
        Faktura
      </h1>

      <p><strong>Numer faktury:</strong> {invoice.number}</p>
      <p><strong>Data wystawienia:</strong> {formatDate(invoice.issue_date)}</p>
      <p><strong>Termin płatności:</strong> {formatDate(invoice.due_date)}</p>

      <hr />

      <h3>Klient</h3>
      <p>{invoice.client_name || invoice.client}</p>
      <p>{normalizePL(invoice.address) || "-"}</p>
      <p>NIP: {invoice.nip || "-"}</p>
      <p>Email: {invoice.email || "-"}</p>

      <hr />

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Lp</th>
            <th>Opis</th>
            <th>Ilość</th>
            <th>Cena</th>
            <th>Wartość</th>
          </tr>
        </thead>

        <tbody>
          {items.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                Brak pozycji
              </td>
            </tr>
          ) : (
            items.map((item, idx) => (
              <tr key={idx}>
                <td>{idx + 1}</td>
                <td>{item.description || "-"}</td>
                <td>{item.quantity || "-"}</td>
                <td>{item.price || "-"}</td>
                <td>{item.total || "-"}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <h3 style={{ textAlign: "right", marginTop: 20 }}>
        Kwota do zapłaty: {invoice.amount} PLN
      </h3>

      <p>Status: {invoice.status}</p>
    </div>
  );
}
