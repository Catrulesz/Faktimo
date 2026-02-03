import { jsPDF } from "jspdf";

export function generateInvoicePDF(invoice) {
  const doc = new jsPDF();

  // Nagłówek faktury
  doc.setFontSize(18);
  doc.text("FAKTURA VAT", 105, 20, null, null, "center");

  // Dane firmy
  doc.setFontSize(12);
  doc.text(`Sprzedawca: Firma XYZ`, 20, 40);
  doc.text(`Nabywca: ${invoice.client}`, 20, 50);
  doc.text(`Data: ${invoice.date}`, 20, 60);
  doc.text(`Numer faktury: ${invoice.id}`, 20, 70);

  // Tabela z pozycjami
  const startY = 90;
  doc.text("Lp", 20, startY);
  doc.text("Opis", 40, startY);
  doc.text("Kwota", 160, startY);

  doc.text("1", 20, startY + 10);
  doc.text(invoice.description || "Usługa / Produkt", 40, startY + 10);
  doc.text(invoice.amount.toString(), 160, startY + 10);

  // Suma
  doc.setFontSize(14);
  doc.text(`Suma: ${invoice.amount} PLN`, 140, startY + 30);

  // Pobranie pliku
  doc.save(`Faktura_${invoice.id}.pdf`);
}
