// src/pages/InvoicingPage.js
import { useEffect, useState } from "react";
import api from "../api/api";
import { jsPDF } from "jspdf";
<<<<<<< HEAD
=======
import FilePreviewModal from "../components/FilePreviewModal";


>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc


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
<<<<<<< HEAD
    status: "draft",
  });

  const [sellerData, setSellerData] = useState({
    name: "",
    address: "",
    nip: "",
    phone: "",
    email: ""
  });

  const [items, setItems] = useState([
    { 
      description: "", 
      quantity: 1, 
      unit_price: 0, 
      vat_rate: 23,
      additional_description: "",
      unit: "szt",
      discount_percent: 0,
      ryczalt_rate: null,
      is_ryczalt: false
    }
  ]);

  const formatDate = (date) => {
    if (!date) return "-";
    return new Date(date).toLocaleDateString("pl-PL");
  };

  // ⬇️ ROZSZERZONA funkcja normalizePL
  const normalizePL = (text) => {
    if (!text) return "";
    return text
      .toString()
      .replace(/ą/g, "a")
      .replace(/Ą/g, "A")
      .replace(/ć/g, "c")
      .replace(/Ć/g, "C")
      .replace(/ę/g, "e")
      .replace(/Ę/g, "E")
      .replace(/ł/g, "l")
      .replace(/Ł/g, "L")
      .replace(/ń/g, "n")
      .replace(/Ń/g, "N")
      .replace(/ó/g, "o")
      .replace(/Ó/g, "O")
      .replace(/ś/g, "s")
      .replace(/Ś/g, "S")
      .replace(/ż/g, "z")
      .replace(/Ż/g, "Z")
      .replace(/ź/g, "z")
      .replace(/Ź/g, "Z");
  };

  const handleSellerChange = (e) => {
    setSellerData({ ...sellerData, [e.target.name]: e.target.value });
  };

  const handleItemChange = (index, field, value) => {
    const newItems = [...items];
    
    if (field === "is_ryczalt") {
      newItems[index].is_ryczalt = value;
      if (value) {
        newItems[index].vat_rate = null;
        newItems[index].ryczalt_rate = 8;
      } else {
        newItems[index].vat_rate = 23;
        newItems[index].ryczalt_rate = null;
      }
    } else {
      newItems[index][field] = value;
    }
    
    setItems(newItems);
  };

  const addItem = () => {
    setItems([...items, { 
      description: "", 
      quantity: 1, 
      unit_price: 0, 
      vat_rate: 23,
      additional_description: "",
      unit: "szt",
      discount_percent: 0,
      ryczalt_rate: null,
      is_ryczalt: false
    }]);
  };

  const removeItem = (index) => {
    if (items.length === 1) {
      alert("Faktura musi mieć przynajmniej jedną pozycję!");
      return;
    }
    setItems(items.filter((_, i) => i !== index));
  };

  const calculateItemTotal = (item) => {
    const quantity = parseFloat(item.quantity) || 0;
    const unitPrice = parseFloat(item.unit_price) || 0;
    const discountPercent = parseFloat(item.discount_percent) || 0;
    
    const netBeforeDiscount = quantity * unitPrice;
    const discountAmount = netBeforeDiscount * (discountPercent / 100);
    const netAmount = netBeforeDiscount - discountAmount;
    
    let grossAmount = netAmount;
    if (item.is_ryczalt) {
      grossAmount = netAmount;
    } else {
      const vatRate = parseFloat(item.vat_rate) || 0;
      const vatAmount = netAmount * (vatRate / 100);
      grossAmount = netAmount + vatAmount;
    }
    
    return grossAmount.toFixed(2);
  };

  const calculateRyczalt = (item) => {
    if (!item.is_ryczalt || !item.ryczalt_rate) return 0;
    
    const quantity = parseFloat(item.quantity) || 0;
    const unitPrice = parseFloat(item.unit_price) || 0;
    const discountPercent = parseFloat(item.discount_percent) || 0;
    
    const netBeforeDiscount = quantity * unitPrice;
    const discountAmount = netBeforeDiscount * (discountPercent / 100);
    const netAmount = netBeforeDiscount - discountAmount;
    
    const ryczaltRate = parseFloat(item.ryczalt_rate) || 0;
    return (netAmount * (ryczaltRate / 100)).toFixed(2);
  };

  const calculateTotalAmount = () => {
    return items.reduce((sum, item) => {
      return sum + parseFloat(calculateItemTotal(item) || 0);
    }, 0).toFixed(2);
  };

// ⬇️ NOWA funkcja do tłumaczenia statusów
const translateStatus = (status) => {
  const statusMap = {
    'draft': 'Projekt',
    'sent': 'Wyslana',
    'paid': 'Oplacona',
    'overdue': 'Zalegla'
  };
  return statusMap[status] || status;
};

// ⬇️ ZAKTUALIZOWANA funkcja generateInvoicePDF
const generateInvoicePDF = (invoiceData, seller = sellerData) => {
  const doc = new jsPDF();
  const primaryColor = [102, 0, 204];
  
  // Logo w lewym górnym rogu
  try {
    const logo = new Image();
    logo.src = '/logo.png';
    doc.addImage(logo, 'PNG', 15, 10, 30, 30);
  } catch (err) {
    console.log('Nie można załadować logo');
  }

  // Numer faktury i daty w prawym górnym rogu
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(0);
  doc.text(`Faktura nr: ${normalizePL(invoiceData.number)}`, 200, 15, { align: "right" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text(`Data wystawienia: ${formatDate(invoiceData.issue_date)}`, 200, 22, { align: "right" });
  doc.text(`Termin platnosci: ${formatDate(invoiceData.due_date)}`, 200, 29, { align: "right" });

  // Tytuł FAKTURA
  doc.setTextColor(...primaryColor);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text("FAKTURA", 105, 50, { align: "center" });

  doc.setFontSize(10);
  doc.setDrawColor(...primaryColor);
  doc.setLineWidth(0.5);
  doc.setTextColor(0);
  
  // LEWY BOX - SPRZEDAWCA
  doc.rect(20, 60, 85, 40);
  doc.setFont("helvetica", "bold");
  doc.text("SPRZEDAWCA:", 25, 67);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text(normalizePL(seller.name) || "-", 25, 73);
  doc.text(normalizePL(seller.address) || "-", 25, 78);
  doc.text(`NIP: ${normalizePL(seller.nip) || "-"}`, 25, 83);
  doc.text(`Tel: ${normalizePL(seller.phone) || "-"}`, 25, 88);
  doc.text(`Email: ${normalizePL(seller.email) || "-"}`, 25, 93);

  // PRAWY BOX - NABYWCA
  doc.setFontSize(10);
  doc.rect(110, 60, 85, 40);
  doc.setFont("helvetica", "bold");
  doc.text("NABYWCA:", 115, 67);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text(normalizePL(invoiceData.client_name || invoiceData.client), 115, 73);
  doc.text(normalizePL(invoiceData.address) || "-", 115, 78);
  doc.text(`NIP: ${normalizePL(invoiceData.nip) || "-"}`, 115, 83);
  doc.text(`Email: ${normalizePL(invoiceData.email) || "-"}`, 115, 88);

  // Tabela pozycji
  doc.setFont("helvetica", "bold");
  doc.setTextColor(0);
  const startY = 110;
  doc.setFontSize(7);
  doc.text("Lp", 12, startY);
  doc.text("Opis", 22, startY);
  doc.text("Ilosc", 75, startY);
  doc.text("J.m.", 88, startY);
  doc.text("Cena", 100, startY);
  doc.text("Rabat", 114, startY);
  doc.text("Netto", 128, startY);
  doc.text("VAT%", 143, startY);
  doc.text("VAT", 156, startY);
  doc.text("Ryczalt", 168, startY);
  doc.text("Brutto", 188, startY);
  doc.line(10, startY + 2, 200, startY + 2);

  let y = startY + 8;
  const items = invoiceData.items || [];

  let totalNet = 0;
  let totalVAT = 0;
  let totalRyczalt = 0;
  let totalGross = 0;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7);
  
  items.forEach((item, idx) => {
    const quantity = parseFloat(item.quantity) || 0;
    const unitPrice = parseFloat(item.unit_price) || 0;
    const discountPercent = parseFloat(item.discount_percent) || 0;
    
    const netBeforeDiscount = quantity * unitPrice;
    const discountAmount = netBeforeDiscount * (discountPercent / 100);
    const netAmount = netBeforeDiscount - discountAmount;
    
    let vatAmount = 0;
    let ryczaltAmount = 0;
    
    if (item.ryczalt_rate) {
      ryczaltAmount = netAmount * (parseFloat(item.ryczalt_rate) / 100);
    }
    
    if (item.vat_rate) {
      vatAmount = netAmount * (parseFloat(item.vat_rate) / 100);
    }
    
    const grossAmount = parseFloat(item.gross_amount) || netAmount;
    
    totalNet += netAmount;
    totalVAT += vatAmount;
    totalRyczalt += ryczaltAmount;
    totalGross += grossAmount;

    // Rysuj pozycję
    doc.text(`${idx + 1}`, 12, y);
    doc.text(normalizePL(item.description || "-").substring(0, 20), 22, y);
    doc.text(String(item.quantity || "-"), 75, y);
    doc.text(normalizePL(item.unit || "szt"), 88, y);
    doc.text(String(item.unit_price || "-"), 100, y);
    doc.text(String(item.discount_percent || "0") + "%", 114, y);
    doc.text(netAmount.toFixed(2), 128, y);
    
    if (item.vat_rate) {
      doc.text(`${item.vat_rate}%`, 143, y);
      doc.text(vatAmount.toFixed(2), 156, y);
    } else {
      doc.text("-", 143, y);
      doc.text("-", 156, y);
    }
    
    if (item.ryczalt_rate) {
      doc.text(`R${item.ryczalt_rate}%`, 168, y);
    } else {
      doc.text("-", 168, y);
    }
    
    doc.text(grossAmount.toFixed(2), 188, y);
    
    if (item.additional_description) {
      y += 4;
      doc.setFontSize(6);
      doc.setTextColor(100);
      doc.text(normalizePL(item.additional_description).substring(0, 50), 22, y);
      doc.setTextColor(0);
      doc.setFontSize(7);
    }
    
    y += 6;
  });

  // Linia końcowa tabeli
  doc.line(10, y, 200, y);

  // ⬇️ ZAKTUALIZOWANE: Podsumowanie z jednakowym rozmiarem czcionki
  y += 10;
  
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text("Suma netto:", 20, y);
  doc.text(`${totalNet.toFixed(2)} PLN`, 75, y);
  
  y += 5;
  doc.text("Suma VAT:", 20, y);
  doc.text(`${totalVAT.toFixed(2)} PLN`, 75, y);
  
  if (totalRyczalt > 0) {
    y += 5;
    doc.text("Ryczalt (informacyjnie):", 20, y);
    doc.text(`${totalRyczalt.toFixed(2)} PLN`, 75, y);
  }
  
  y += 7;
  // ⬇️ ZMIENIONE: Ten sam rozmiar czcionki (9), tylko bold
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);  // ← Zmieniono z 12 na 9
  doc.text("RAZEM DO ZAPLATY:", 20, y);
  doc.text(`${totalGross.toFixed(2)} PLN`, 75, y);  // ← Zmieniono z 85 na 75

  // Status
  y += 10;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text(`Status: ${normalizePL(translateStatus(invoiceData.status))}`, 20, y);

  // Pola podpisu
  const signatureY = 260;
  
  doc.setLineWidth(0.3);
  doc.line(30, signatureY, 90, signatureY);
  doc.setFontSize(8);
  doc.text("Podpis osoby wystawiajacej", 60, signatureY + 5, { align: "center" });
  
  doc.line(120, signatureY, 180, signatureY);
  doc.text("Podpis osoby odbierajacej", 150, signatureY + 5, { align: "center" });

  doc.save(`Faktura_${normalizePL(invoiceData.number)}.pdf`);
};

=======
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


>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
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

<<<<<<< HEAD
// ⬇️ ZAKTUALIZOWANA funkcja previewInvoice
const previewInvoice = async (id) => {
  try {
    const res = await api.get(`/invoices/get_invoice/${id}`);
    const invoiceData = res.data;

    const doc = new jsPDF();
    const primaryColor = [102, 0, 204];
    
    // Logo w lewym górnym rogu
    try {
      const logo = new Image();
      logo.src = '/logo.png';
      doc.addImage(logo, 'PNG', 15, 10, 30, 30);
    } catch (err) {
      console.log('Nie można załadować logo');
    }

    // Numer faktury i daty w prawym górnym rogu
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(0);
    doc.text(`Faktura nr: ${normalizePL(invoiceData.number)}`, 200, 15, { align: "right" });
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text(`Data wystawienia: ${formatDate(invoiceData.issue_date)}`, 200, 22, { align: "right" });
    doc.text(`Termin platnosci: ${formatDate(invoiceData.due_date)}`, 200, 29, { align: "right" });

    // Tytuł FAKTURA
    doc.setTextColor(...primaryColor);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text("FAKTURA", 105, 50, { align: "center" });

    doc.setFontSize(10);
    doc.setDrawColor(...primaryColor);
    doc.setLineWidth(0.5);
    doc.setTextColor(0);
    
    // LEWY BOX - SPRZEDAWCA
    doc.rect(20, 60, 85, 40);
    doc.setFont("helvetica", "bold");
    doc.text("SPRZEDAWCA:", 25, 67);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text(normalizePL(sellerData.name) || "-", 25, 73);
    doc.text(normalizePL(sellerData.address) || "-", 25, 78);
    doc.text(`NIP: ${normalizePL(sellerData.nip) || "-"}`, 25, 83);
    doc.text(`Tel: ${normalizePL(sellerData.phone) || "-"}`, 25, 88);
    doc.text(`Email: ${normalizePL(sellerData.email) || "-"}`, 25, 93);

    // PRAWY BOX - NABYWCA
    doc.setFontSize(10);
    doc.rect(110, 60, 85, 40);
    doc.setFont("helvetica", "bold");
    doc.text("NABYWCA:", 115, 67);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text(normalizePL(invoiceData.client_name || invoiceData.client), 115, 73);
    doc.text(normalizePL(invoiceData.address) || "-", 115, 78);
    doc.text(`NIP: ${normalizePL(invoiceData.nip) || "-"}`, 115, 83);
    doc.text(`Email: ${normalizePL(invoiceData.email) || "-"}`, 115, 88);

    // Tabela pozycji
    doc.setFont("helvetica", "bold");
    doc.setTextColor(0);
    const startY = 110;
    doc.setFontSize(7);
    doc.text("Lp", 12, startY);
    doc.text("Opis", 22, startY);
    doc.text("Ilosc", 75, startY);
    doc.text("J.m.", 88, startY);
    doc.text("Cena", 100, startY);
    doc.text("Rabat", 114, startY);
    doc.text("Netto", 128, startY);
    doc.text("VAT%", 143, startY);
    doc.text("VAT", 156, startY);
    doc.text("Ryczalt", 168, startY);
    doc.text("Brutto", 188, startY);
    doc.line(10, startY + 2, 200, startY + 2);

    let y = startY + 8;
    const items = invoiceData.items || [];

    let totalNet = 0;
    let totalVAT = 0;
    let totalRyczalt = 0;
    let totalGross = 0;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7);
    
    items.forEach((item, idx) => {
      const quantity = parseFloat(item.quantity) || 0;
      const unitPrice = parseFloat(item.unit_price) || 0;
      const discountPercent = parseFloat(item.discount_percent) || 0;
      
      const netBeforeDiscount = quantity * unitPrice;
      const discountAmount = netBeforeDiscount * (discountPercent / 100);
      const netAmount = netBeforeDiscount - discountAmount;
      
      let vatAmount = 0;
      let ryczaltAmount = 0;
      
      if (item.ryczalt_rate) {
        ryczaltAmount = netAmount * (parseFloat(item.ryczalt_rate) / 100);
      }
      
      if (item.vat_rate) {
        vatAmount = netAmount * (parseFloat(item.vat_rate) / 100);
      }
      
      const grossAmount = parseFloat(item.gross_amount) || netAmount;
      
      totalNet += netAmount;
      totalVAT += vatAmount;
      totalRyczalt += ryczaltAmount;
      totalGross += grossAmount;

      doc.text(`${idx + 1}`, 12, y);
      doc.text(normalizePL(item.description || "-").substring(0, 20), 22, y);
      doc.text(String(item.quantity || "-"), 75, y);
      doc.text(normalizePL(item.unit || "szt"), 88, y);
      doc.text(String(item.unit_price || "-"), 100, y);
      doc.text(String(item.discount_percent || "0") + "%", 114, y);
      doc.text(netAmount.toFixed(2), 128, y);
      
      if (item.vat_rate) {
        doc.text(`${item.vat_rate}%`, 143, y);
        doc.text(vatAmount.toFixed(2), 156, y);
      } else {
        doc.text("-", 143, y);
        doc.text("-", 156, y);
      }
      
      if (item.ryczalt_rate) {
        doc.text(`R${item.ryczalt_rate}%`, 168, y);
      } else {
        doc.text("-", 168, y);
      }
      
      doc.text(grossAmount.toFixed(2), 188, y);
      
      if (item.additional_description) {
        y += 4;
        doc.setFontSize(6);
        doc.setTextColor(100);
        doc.text(normalizePL(item.additional_description).substring(0, 50), 22, y);
        doc.setTextColor(0);
        doc.setFontSize(7);
      }
      
      y += 6;
    });

    doc.line(10, y, 200, y);

    // ⬇️ ZAKTUALIZOWANE: Podsumowanie z jednakowym rozmiarem czcionki
    y += 10;
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text("Suma netto:", 20, y);
    doc.text(`${totalNet.toFixed(2)} PLN`, 75, y);
    
    y += 5;
    doc.text("Suma VAT:", 20, y);
    doc.text(`${totalVAT.toFixed(2)} PLN`, 75, y);
    
    if (totalRyczalt > 0) {
      y += 5;
      doc.text("Ryczalt (informacyjnie):", 20, y);
      doc.text(`${totalRyczalt.toFixed(2)} PLN`, 75, y);
    }
    
    y += 7;
    // ⬇️ ZMIENIONE: Ten sam rozmiar czcionki (9), tylko bold
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);  // ← Zmieniono z 12 na 9
    doc.text("RAZEM DO ZAPLATY:", 20, y);
    doc.text(`${totalGross.toFixed(2)} PLN`, 75, y);  // ← Zmieniono z 85 na 75

    y += 10;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text(`Status: ${normalizePL(translateStatus(invoiceData.status))}`, 20, y);

    // Pola podpisu
    const signatureY = 260;
    
    doc.setLineWidth(0.3);
    doc.line(30, signatureY, 90, signatureY);
    doc.setFontSize(8);
    doc.text("Podpis osoby wystawiajacej", 60, signatureY + 5, { align: "center" });
    
    doc.line(120, signatureY, 180, signatureY);
    doc.text("Podpis osoby odbierajacej", 150, signatureY + 5, { align: "center" });

    const pdfBlob = doc.output("blob");
    const pdfUrl = URL.createObjectURL(pdfBlob);
    window.open(pdfUrl, "_blank");
  } catch (err) {
    console.error(err);
    alert("Nie udalo sie wyswietlic podgladu faktury");
  }
};

=======
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
  useEffect(() => {
    fetchInvoices();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleAdd = async (e) => {
    e.preventDefault();
<<<<<<< HEAD
    
    const invalidItems = items.filter(
      item => !item.description || item.quantity <= 0 || item.unit_price < 0
    );
    
    if (invalidItems.length > 0) {
      alert("Wszystkie pozycje muszą mieć wypełniony opis, ilość > 0 i cenę >= 0");
      return;
    }

    try {
      const user_id = getUserIdFromToken();
      const payload = {
        ...form,
        user_id,
        items: items.map(item => ({
          description: item.description,
          quantity: parseFloat(item.quantity),
          unit_price: parseFloat(item.unit_price),
          vat_rate: item.is_ryczalt ? null : parseInt(item.vat_rate),
          additional_description: item.additional_description || null,
          unit: item.unit || "szt",
          discount_percent: parseFloat(item.discount_percent) || 0,
          ryczalt_rate: item.is_ryczalt ? parseInt(item.ryczalt_rate) : null,
        }))
      };

      if (!payload.status || !["draft", "sent", "paid", "overdue"].includes(payload.status)) {
        payload.status = "draft";
      }
=======
    try {
      const user_id = getUserIdFromToken();
      const payload = { ...form, user_id };

      // zawsze ustawiamy domyślny status, jeśli pusty lub niepoprawny
    if (!payload.status || !["draft", "sent", "paid", "overdue"].includes(payload.status)) {
      payload.status = "draft";
    }

>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc

      await api.post("/invoices/add_invoice", payload);

      setForm({
        client_id: "",
        invoice_number: "",
        issue_date: "",
        due_date: "",
<<<<<<< HEAD
        status: "draft",
      });
      setItems([{ 
        description: "", 
        quantity: 1, 
        unit_price: 0, 
        vat_rate: 23,
        additional_description: "",
        unit: "szt",
        discount_percent: 0,
        ryczalt_rate: null,
        is_ryczalt: false
      }]);

      fetchInvoices();
      alert("Faktura dodana pomyślnie!");
=======
        total_amount: "",
        status: "",
      });

      fetchInvoices();
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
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

<<<<<<< HEAD
  const generateInvoice = async (id) => {
    try {
      const res = await api.get(`/invoices/get_invoice/${id}`);
      const invoiceData = res.data;
      generateInvoicePDF(invoiceData, sellerData);
    } catch (err) {
      console.error(err);
      alert("Nie udało się wygenerować faktury");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Faktury</h2>

      <section style={{ marginBottom: 40, border: "1px solid #ddd", padding: 20, borderRadius: 8 }}>
        <h3>Dodaj fakturę</h3>

        <form onSubmit={handleAdd}>
          {/* Dane sprzedawcy */}
          <div style={{ 
            marginBottom: 30, 
            padding: 15, 
            backgroundColor: "#f0f8ff", 
            borderRadius: 5,
            border: "2px solid #4CAF50"
          }}>
            <h4 style={{ marginTop: 0, color: "#2196F3" }}>Dane sprzedawcy</h4>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <input
                name="name"
                placeholder="Imię i nazwisko / Nazwa firmy *"
                value={sellerData.name}
                onChange={handleSellerChange}
                required
                style={{ padding: 8 }}
              />
              <input
                name="nip"
                placeholder="NIP *"
                value={sellerData.nip}
                onChange={handleSellerChange}
                required
                style={{ padding: 8 }}
              />
              <input
                name="address"
                placeholder="Adres *"
                value={sellerData.address}
                onChange={handleSellerChange}
                required
                style={{ padding: 8, gridColumn: "1 / -1" }}
              />
              <input
                name="phone"
                placeholder="Telefon"
                value={sellerData.phone}
                onChange={handleSellerChange}
                style={{ padding: 8 }}
              />
              <input
                name="email"
                type="email"
                placeholder="Email"
                value={sellerData.email}
                onChange={handleSellerChange}
                style={{ padding: 8 }}
              />
            </div>
            
          </div>

          {/* Dane podstawowe faktury */}
          <div style={{ marginBottom: 20 }}>
            <h4>Dane faktury</h4>
            <input
              name="client_id"
              placeholder="Client ID"
              value={form.client_id}
              onChange={handleChange}
              required
              style={{ marginRight: 10, padding: 8 }}
            />
            <input
              name="invoice_number"
              placeholder="Nr faktury"
              value={form.invoice_number}
              onChange={handleChange}
              required
              style={{ marginRight: 10, padding: 8 }}
            />
            <input
              type="date"
              name="issue_date"
              value={form.issue_date}
              onChange={handleChange}
              style={{ marginRight: 10, padding: 8 }}
            />
            <input
              type="date"
              name="due_date"
              value={form.due_date}
              onChange={handleChange}
              style={{ marginRight: 10, padding: 8 }}
            />
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              style={{ padding: 8 }}
            >
              <option value="draft">Projekt</option>
  <option value="sent">Wysłana</option>
  <option value="paid">Opłacona</option>
  <option value="overdue">Zaległa</option>
            </select>
          </div>

          {/* Pozycje faktury */}
          <div style={{ marginBottom: 20 }}>
            <h4>Pozycje faktury</h4>
            
            {items.map((item, index) => (
              <div key={index} style={{ 
                marginBottom: 15, 
                padding: 15, 
                border: "1px solid #eee", 
                borderRadius: 5,
                backgroundColor: "#f9f9f9"
              }}>
                <div style={{ marginBottom: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <strong>Pozycja {index + 1}</strong>
                  
                  <div>
                    <label style={{ marginRight: 15 }}>
                      <input
                        type="checkbox"
                        checked={item.is_ryczalt}
                        onChange={(e) => handleItemChange(index, "is_ryczalt", e.target.checked)}
                        style={{ marginRight: 5 }}
                      />
                      Ryczałt
                    </label>
                    
                    {items.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeItem(index)}
                        style={{ 
                          backgroundColor: "#ff4444", 
                          color: "white",
                          border: "none",
                          padding: "5px 10px",
                          borderRadius: 3,
                          cursor: "pointer"
                        }}
                      >
                        Usuń
                      </button>
                    )}
                  </div>
                </div>

                <input
                  placeholder="Opis (np. Laptop Dell XPS)"
                  value={item.description}
                  onChange={(e) => handleItemChange(index, "description", e.target.value)}
                  required
                  style={{ width: "100%", marginBottom: 10, padding: 8 }}
                />

                <input
                  placeholder="Dodatkowy opis (opcjonalny)"
                  value={item.additional_description}
                  onChange={(e) => handleItemChange(index, "additional_description", e.target.value)}
                  style={{ width: "100%", marginBottom: 10, padding: 8, fontSize: "0.9em", fontStyle: "italic" }}
                />

                <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: "block", fontSize: "0.85em", marginBottom: 3 }}>Ilość</label>
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) => handleItemChange(index, "quantity", e.target.value)}
                      min="0.01"
                      step="0.01"
                      required
                      style={{ width: "100%", padding: 8 }}
                    />
                  </div>
                  
                  <div style={{ flex: 1 }}>
                    <label style={{ display: "block", fontSize: "0.85em", marginBottom: 3 }}>Jednostka</label>
                    <select
                      value={item.unit}
                      onChange={(e) => handleItemChange(index, "unit", e.target.value)}
                      style={{ width: "100%", padding: 8 }}
                    >
                      <option value="szt">szt</option>
                      <option value="usł">usł</option>
                      <option value="kg">kg</option>
                      <option value="l">l</option>
                      <option value="m">m</option>
                      <option value="m2">m²</option>
                      <option value="godz">godz</option>
                      <option value="kpl">kpl</option>
                    </select>
                  </div>
                  
                  <div style={{ flex: 1 }}>
                    <label style={{ display: "block", fontSize: "0.85em", marginBottom: 3 }}>Cena netto</label>
                    <input
                      type="number"
                      value={item.unit_price}
                      onChange={(e) => handleItemChange(index, "unit_price", e.target.value)}
                      min="0"
                      step="0.01"
                      required
                      style={{ width: "100%", padding: 8 }}
                    />
                  </div>
                </div>

                <div style={{ display: "flex", gap: 10, alignItems: "flex-end" }}>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: "block", fontSize: "0.85em", marginBottom: 3 }}>Rabat %</label>
                    <input
                      type="number"
                      value={item.discount_percent}
                      onChange={(e) => handleItemChange(index, "discount_percent", e.target.value)}
                      min="0"
                      max="100"
                      step="0.01"
                      style={{ width: "100%", padding: 8 }}
                    />
                  </div>
                  
                  {item.is_ryczalt ? (
                    <div style={{ flex: 1 }}>
                      <label style={{ display: "block", fontSize: "0.85em", marginBottom: 3 }}>Ryczałt %</label>
                      <select
                        value={item.ryczalt_rate || ""}
                        onChange={(e) => handleItemChange(index, "ryczalt_rate", e.target.value)}
                        style={{ width: "100%", padding: 8 }}
                      >
                        <option value="">Wybierz</option>
                        <option value="3">3%</option>
                        <option value="5">5,5%</option>
                        <option value="8">8,5%</option>
                        <option value="10">10%</option>
                        <option value="12">12,5%</option>
                        <option value="15">15%</option>
                        <option value="17">17%</option>
                        <option value="20">20%</option>
                      </select>
                    </div>
                  ) : (
                    <div style={{ flex: 1 }}>
                      <label style={{ display: "block", fontSize: "0.85em", marginBottom: 3 }}>VAT %</label>
                      <select
                        value={item.vat_rate}
                        onChange={(e) => handleItemChange(index, "vat_rate", e.target.value)}
                        style={{ width: "100%", padding: 8 }}
                      >
                        <option value="0">0%</option>
                        <option value="5">5%</option>
                        <option value="8">8%</option>
                        <option value="23">23%</option>
                      </select>
                    </div>
                  )}
                  
                  <div style={{ 
                    flex: 1, 
                    padding: 8, 
                    backgroundColor: "#e8f5e9", 
                    borderRadius: 3,
                    fontWeight: "bold",
                    textAlign: "center"
                  }}>
                    <div style={{ fontSize: "0.85em", marginBottom: 3 }}>Brutto</div>
                    <div>{calculateItemTotal(item)} PLN</div>
                  </div>
                </div>

                {item.is_ryczalt && item.ryczalt_rate && (
                  <div style={{ 
                    marginTop: 10, 
                    padding: 8, 
                    backgroundColor: "#fff3cd", 
                    borderRadius: 3,
                    fontSize: "0.9em"
                  }}>
                    Ryczałt do zapłaty: <strong>{calculateRyczalt(item)} PLN</strong>
                  </div>
                )}
              </div>
            ))}

            <button
              type="button"
              onClick={addItem}
              style={{ 
                padding: "10px 20px", 
                backgroundColor: "#4CAF50", 
                color: "white",
                border: "none",
                borderRadius: 5,
                cursor: "pointer",
                marginTop: 10
              }}
            >
              + Dodaj pozycję
            </button>

            <div style={{ 
              marginTop: 20, 
              padding: 15, 
              backgroundColor: "#e3f2fd", 
              borderRadius: 5,
              fontSize: 18,
              fontWeight: "bold"
            }}>
              SUMA FAKTURY: {calculateTotalAmount()} PLN
            </div>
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
              fontSize: 16,
              fontWeight: "bold"
            }}
          >
            Wystaw fakturę
          </button>
=======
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
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
        </form>
      </section>

      <section>
<<<<<<< HEAD
        <h3>Lista faktur</h3>
        {loading ? (
          <p>Ładowanie...</p>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ backgroundColor: "#f5f5f5" }}>
                <th style={{ padding: 10, border: "1px solid #ddd" }}>ID</th>
                <th style={{ padding: 10, border: "1px solid #ddd" }}>Nr</th>
                <th style={{ padding: 10, border: "1px solid #ddd" }}>Klient</th>
                <th style={{ padding: 10, border: "1px solid #ddd" }}>Kwota</th>
                <th style={{ padding: 10, border: "1px solid #ddd" }}>Utworzony przez</th>
                <th style={{ padding: 10, border: "1px solid #ddd" }}>Akcje</th>
=======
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
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
              </tr>
            </thead>

            <tbody>
              {invoices.map((i) => (
                <tr key={i.id || i.invoice_id}>
<<<<<<< HEAD
                  <td style={{ padding: 10, border: "1px solid #ddd" }}>{i.id || i.invoice_id}</td>
                  <td style={{ padding: 10, border: "1px solid #ddd" }}>{i.number || i.invoice_number}</td>
                  <td style={{ padding: 10, border: "1px solid #ddd" }}>{i.client || i.client_id}</td>
                  <td style={{ padding: 10, border: "1px solid #ddd" }}>{i.amount || i.total_amount}</td>
                  <td style={{ padding: 10, border: "1px solid #ddd" }}>{i.created_by || i.user_id}</td>

                  <td style={{ padding: 10, border: "1px solid #ddd" }}>
                    <button onClick={() => generateInvoice(i.id || i.invoice_id)}>
                      Pobierz PDF
                    </button>

                    <button onClick={() => previewInvoice(i.id || i.invoice_id)} style={{ marginLeft: 5 }}>
                      Podgląd
                    </button>

                    <button
=======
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
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
    style={{ marginLeft: 10, cursor: "not-allowed", opacity: 0.6 }}
    disabled
    title="Funkcja dostępna w kolejnych wersjach"
  >
    Przejdź do GOV
  </button>

<<<<<<< HEAD
                    <button
                      onClick={() => handleDelete(i.id || i.invoice_id)}
                      style={{ marginLeft: 5, backgroundColor: "#f44336", color: "white" }}
                    >
                      Usuń
                    </button>
                  </td>
=======
    <button
        onClick={() => handleDelete(i.id || i.invoice_id)}
        style={{ marginLeft: 10 }}
    >
        Usuń
    </button>
    
</td>

>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
<<<<<<< HEAD
}
=======
}
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
