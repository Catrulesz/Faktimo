import { jsPDF } from "jspdf";



const generateInvoicePDF = (invoiceData) => {
  const doc = new jsPDF();

  doc.setFontSize(16);
  doc.text("Faktura", 20, 20);

  doc.setFontSize(12);
  doc.text(`Numer faktury: ${invoiceData.invoice_number}`, 20, 40);
  doc.text(`ID klienta: ${invoiceData.client_id}`, 20, 50);
  doc.text(`Kwota: ${invoiceData.total_amount} PLN`, 20, 60);
  doc.text(`Data wystawienia: ${invoiceData.issue_date}`, 20, 70);
  doc.text(`Termin płatności: ${invoiceData.due_date}`, 20, 80);
  doc.text(`Status: ${invoiceData.status}`, 20, 90);

  doc.save(`Faktura_${invoiceData.invoice_number}.pdf`);
};


