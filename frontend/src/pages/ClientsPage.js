// src/pages/ClientsPage.js
import { useEffect, useState } from "react";
import api from "../api/api";

export default function ClientsPage() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", address: "", nip: "", email: "", phone: "" });
  const [editingId, setEditingId] = useState(null);

  const fetchClients = async () => {
    setLoading(true);
    try {
      const res = await api.get("/clients/get_all_clients");
      setClients(res.data || []);
    } catch (err) {
      console.error(err);
      alert("Błąd pobierania klientów");
    } finally { setLoading(false); }
  };

  useEffect(() => { fetchClients(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await api.post("/clients/add_client", form);
      setForm({ name: "", address: "", nip: "", email: "", phone: "" });
      fetchClients();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || "Błąd dodawania klienta");
    }
  };

  const startEdit = (c) => {
    setEditingId(c.client_id);
    setForm({ name: c.name || "", address: c.address || "", nip: c.nip || "", email: c.email || "", phone: c.phone || "" });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!editingId) return alert("Brak wybranego klienta do edycji");
    try {
      await api.put(`/clients/update_client/${editingId}`, form);
      setEditingId(null);
      setForm({ name: "", address: "", nip: "", email: "", phone: "" });
      fetchClients();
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
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || "Błąd usuwania");
    }
  };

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
