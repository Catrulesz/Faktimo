// src/pages/ClientsPage.js
import { useEffect, useState } from "react";
import api from "../api/api";

export default function ClientsPage() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(false);
<<<<<<< HEAD
  const [form, setForm] = useState({ 
    name: "", 
    address: "", 
    nip: "", 
    email: "", 
    phone: "" 
  });
=======
  const [form, setForm] = useState({ name: "", address: "", nip: "", email: "", phone: "" });
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
  const [editingId, setEditingId] = useState(null);

  const fetchClients = async () => {
    setLoading(true);
    try {
      const res = await api.get("/clients/get_all_clients");
      setClients(res.data || []);
    } catch (err) {
      console.error(err);
      alert("Błąd pobierania klientów");
<<<<<<< HEAD
    } finally { 
      setLoading(false); 
    }
  };

  useEffect(() => { 
    fetchClients(); 
  }, []);

  const handleChange = (e) => 
    setForm({ ...form, [e.target.name]: e.target.value });
=======
    } finally { setLoading(false); }
  };

  useEffect(() => { fetchClients(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await api.post("/clients/add_client", form);
      setForm({ name: "", address: "", nip: "", email: "", phone: "" });
      fetchClients();
<<<<<<< HEAD
      alert("Klient dodany pomyślnie!");
=======
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || "Błąd dodawania klienta");
    }
  };

  const startEdit = (c) => {
    setEditingId(c.client_id);
<<<<<<< HEAD
    setForm({ 
      name: c.name || "", 
      address: c.address || "", 
      nip: c.nip || "", 
      email: c.email || "", 
      phone: c.phone || "" 
    });
=======
    setForm({ name: c.name || "", address: c.address || "", nip: c.nip || "", email: c.email || "", phone: c.phone || "" });
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!editingId) return alert("Brak wybranego klienta do edycji");
    try {
      await api.put(`/clients/update_client/${editingId}`, form);
      setEditingId(null);
      setForm({ name: "", address: "", nip: "", email: "", phone: "" });
      fetchClients();
<<<<<<< HEAD
      alert("Klient zaktualizowany pomyślnie!");
=======
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || "Błąd aktualizacji klienta");
    }
  };

  const handleDelete = async (id) => {
    if (!id) return alert("Brak id klienta");
    if (!window.confirm("Usunąć klienta?")) return;
    try {
      await api.delete(`/clients/delete_client/${id}`);
      fetchClients();
<<<<<<< HEAD
      alert("Klient usunięty pomyślnie!");
=======
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || "Błąd usuwania");
    }
  };

<<<<<<< HEAD
  const cancelEdit = () => {
    setEditingId(null);
    setForm({ name: "", address: "", nip: "", email: "", phone: "" });
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Zarządzanie klientami</h2>

      {/* Formularz dodawania/edycji */}
      <section 
        style={{ 
          marginBottom: 40, 
          border: "1px solid #ddd", 
          padding: 20, 
          borderRadius: 8,
          backgroundColor: editingId ? "#fff3cd" : "#f9f9f9"
        }}
      >
        <h3>
          {editingId ? "Edytuj klienta" : "Dodaj nowego klienta"}
        </h3>
        
        <form onSubmit={editingId ? handleUpdate : handleAdd}>
          <div style={{ 
            display: "grid", 
            gridTemplateColumns: "1fr 1fr", 
            gap: 15,
            marginBottom: 20 
          }}>
            <div>
              <label style={{ display: "block", marginBottom: 5, fontWeight: "bold" }}>
                Nazwa / Imię i nazwisko *
              </label>
              <input
                name="name"
                placeholder="np. ABC Sp. z o.o. lub Jan Kowalski"
                value={form.name}
                onChange={handleChange}
                required
                style={{ 
                  width: "100%", 
                  padding: 10,
                  border: "1px solid #ddd",
                  borderRadius: 5
                }}
              />
            </div>

            <div>
              <label style={{ display: "block", marginBottom: 5, fontWeight: "bold" }}>
                NIP
              </label>
              <input
                name="nip"
                placeholder="np. 1234567890"
                value={form.nip}
                onChange={handleChange}
                style={{ 
                  width: "100%", 
                  padding: 10,
                  border: "1px solid #ddd",
                  borderRadius: 5
                }}
              />
            </div>

            <div style={{ gridColumn: "1 / -1" }}>
              <label style={{ display: "block", marginBottom: 5, fontWeight: "bold" }}>
                Adres
              </label>
              <input
                name="address"
                placeholder="np. ul. Przykładowa 123, 00-001 Warszawa"
                value={form.address}
                onChange={handleChange}
                style={{ 
                  width: "100%", 
                  padding: 10,
                  border: "1px solid #ddd",
                  borderRadius: 5
                }}
              />
            </div>

            <div>
              <label style={{ display: "block", marginBottom: 5, fontWeight: "bold" }}>
                Email
              </label>
              <input
                name="email"
                type="email"
                placeholder="np. kontakt@firma.pl"
                value={form.email}
                onChange={handleChange}
                style={{ 
                  width: "100%", 
                  padding: 10,
                  border: "1px solid #ddd",
                  borderRadius: 5
                }}
              />
            </div>

            <div>
              <label style={{ display: "block", marginBottom: 5, fontWeight: "bold" }}>
                Telefon
              </label>
              <input
                name="phone"
                placeholder="np. +48 123 456 789"
                value={form.phone}
                onChange={handleChange}
                style={{ 
                  width: "100%", 
                  padding: 10,
                  border: "1px solid #ddd",
                  borderRadius: 5
                }}
              />
            </div>
          </div>

          <div style={{ display: "flex", gap: 10 }}>
            <button 
              type="submit"
              style={{
                padding: "12px 30px",
                backgroundColor: "#007bff",
                color: "white",
                border: "none",
                borderRadius: 5,
                cursor: "pointer",
                fontWeight: "bold",
                fontSize: 16
              }}
            >
              {editingId ? "Zapisz zmiany" : "Dodaj klienta"}
            </button>
            
            {editingId && (
              <button 
                type="button" 
                onClick={cancelEdit}
                style={{
                  padding: "12px 30px",
                  backgroundColor: "#6c757d",
                  color: "white",
                  border: "none",
                  borderRadius: 5,
                  cursor: "pointer",
                  fontWeight: "bold",
                  fontSize: 16
                }}
              >
                Anuluj
              </button>
            )}
          </div>
        </form>
      </section>

      {/* Lista klientów */}
      <section>
        <h3>Lista klientów</h3>
        
        {loading ? (
          <p>Ładowanie...</p>
        ) : clients.length === 0 ? (
          <p style={{ color: "#999", textAlign: "center", padding: 40 }}>
            Brak klientów. Dodaj pierwszego klienta powyżej.
          </p>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ backgroundColor: "#f5f5f5" }}>
                <th style={{ padding: 10, border: "1px solid #ddd", textAlign: "left" }}>ID</th>
                <th style={{ padding: 10, border: "1px solid #ddd", textAlign: "left" }}>Nazwa</th>
                <th style={{ padding: 10, border: "1px solid #ddd", textAlign: "left" }}>Adres</th>
                <th style={{ padding: 10, border: "1px solid #ddd", textAlign: "left" }}>Email</th>
                <th style={{ padding: 10, border: "1px solid #ddd", textAlign: "left" }}>NIP</th>
                <th style={{ padding: 10, border: "1px solid #ddd", textAlign: "left" }}>Telefon</th>
                <th style={{ padding: 10, border: "1px solid #ddd", textAlign: "center" }}>Akcje</th>
              </tr>
            </thead>
            <tbody>
              {clients.map((c) => (
                <tr 
                  key={c.client_id}
                  style={{
                    backgroundColor: editingId === c.client_id ? "#fff3cd" : "white"
                  }}
                >
                  <td style={{ padding: 10, border: "1px solid #ddd" }}>{c.client_id}</td>
                  <td style={{ padding: 10, border: "1px solid #ddd", fontWeight: "bold" }}>
                    {c.name}
                  </td>
                  <td style={{ padding: 10, border: "1px solid #ddd" }}>{c.address || "-"}</td>
                  <td style={{ padding: 10, border: "1px solid #ddd" }}>{c.email || "-"}</td>
                  <td style={{ padding: 10, border: "1px solid #ddd" }}>{c.nip || "-"}</td>
                  <td style={{ padding: 10, border: "1px solid #ddd" }}>{c.phone || "-"}</td>
                  <td style={{ padding: 10, border: "1px solid #ddd", textAlign: "center" }}>
                    <button 
                      onClick={() => startEdit(c)}
                      style={{
                        padding: "5px 15px",
                        backgroundColor: "#007bff",
                        color: "white",
                        border: "none",
                        borderRadius: 3,
                        cursor: "pointer",
                        marginRight: 5
                      }}
                    >
                      Edytuj
                    </button>
                    <button 
                      onClick={() => handleDelete(c.client_id)}
                      style={{
                        padding: "5px 15px",
                        backgroundColor: "#dc3545",
                        color: "white",
                        border: "none",
                        borderRadius: 3,
                        cursor: "pointer"
                      }}
                    >
                      Usuń
                    </button>
=======
  return (
    <div>
      <h2>Klienci</h2>
      <section style={{ marginBottom: 20 }}>
        <h3>{editingId ? "Edytuj klienta" : "Dodaj klienta"}</h3>
        <form onSubmit={editingId ? handleUpdate : handleAdd}>
          <input name="name" placeholder="Nazwa" value={form.name} onChange={handleChange} required />
          <input name="address" placeholder="Adres" value={form.address} onChange={handleChange} />
          <input name="nip" placeholder="NIP" value={form.nip} onChange={handleChange} />
          <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
          <input name="phone" placeholder="Telefon" value={form.phone} onChange={handleChange} />
          <button type="submit">{editingId ? "Zapisz" : "Dodaj"}</button>
          {editingId && <button type="button" onClick={() => { setEditingId(null); setForm({ name: "", address: "", nip: "", email: "", phone: "" }); }}>Anuluj</button>}
        </form>
      </section>

      <section>
        <h3>Lista</h3>
        {loading ? <p>Ładowanie...</p> : (
          <table>
            <thead><tr><th>ID</th><th>Nazwa</th><th>Adres</th><th>Email</th><th>NIP</th><th>Akcje</th></tr></thead>
            <tbody>
              {clients.map(c => (
                <tr key={c.client_id}>
                  <td>{c.client_id}</td>
                  <td>{c.name}</td>
                  <td>{c.address}</td>
                  <td>{c.email}</td>
                  <td>{c.nip}</td>
                  <td>
                    <button onClick={() => startEdit(c)}>Edytuj</button>
                    <button onClick={() => handleDelete(c.client_id)}>Usuń</button>
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
                  </td>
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
