import { useEffect, useState } from "react";
import axios from "axios";

export default function EditDeleteClient() {
  const [clients, setClients] = useState([]);
  const [editingClient, setEditingClient] = useState(null);
  const [formData, setFormData] = useState({
    Names: "",
    Sex: "",
    Address: "",
    Phone: "",
    Email: "",
  });

  // Load clients
  const loadClients = async () => {
    const res = await axios.get("http://localhost:5000/clients");
    setClients(res.data);
  };

  useEffect(() => {
    loadClients();
  }, []);

  // Delete client
  const deleteClient = async (id) => {
    if (window.confirm("Are you sure you want to delete this client? ❌")) {
      await axios.delete(`http://localhost:5000/clients/${id}`);
      alert("Client Deleted ✅");
      setClients(clients.filter(c => c.ID !== id));
    }
  };

  // Start editing
  const startEdit = (client) => {
    setEditingClient(client.ID);
    setFormData({
      Names: client.Names,
      Sex: client.Sex,
      Address: client.Address,
      Phone: client.Phone,
      Email: client.Email,
    });
  };

  // Save edited client
  const saveEdit = async (e) => {
    e.preventDefault();
    await axios.put(`http://localhost:5000/clients/${editingClient}`, formData);
    alert("Client Updated ✅");
    setEditingClient(null);
    loadClients();
  };

  return (
    <div>
      <h2>Edit / Delete Clients</h2>

      {clients.map(c => (
        <div key={c.ID} style={styles.card}>
          {editingClient === c.ID ? (
            // Edit form
            <form onSubmit={saveEdit}>
              <input
                type="text"
                placeholder="Names"
                value={formData.Names}
                onChange={(e) => setFormData({ ...formData, Names: e.target.value })}
                style={styles.input}
                required
              />
              <input
                type="text"
                placeholder="Sex"
                value={formData.Sex}
                onChange={(e) => setFormData({ ...formData, Sex: e.target.value })}
                style={styles.input}
              />
              <input
                type="text"
                placeholder="Address"
                value={formData.Address}
                onChange={(e) => setFormData({ ...formData, Address: e.target.value })}
                style={styles.input}
              />
              <input
                type="text"
                placeholder="Phone"
                value={formData.Phone}
                onChange={(e) => setFormData({ ...formData, Phone: e.target.value })}
                style={styles.input}
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={formData.Email}
                onChange={(e) => setFormData({ ...formData, Email: e.target.value })}
                style={styles.input}
                required
              />
              <div style={{ marginTop: "8px" }}>
                <button type="submit" style={styles.save}>Save</button>
                <button type="button" style={styles.cancel} onClick={() => setEditingClient(null)}>Cancel</button>
              </div>
            </form>
          ) : (
            <>
              <strong>{c.Names}</strong> | {c.Sex} | {c.Address} | {c.Phone} | {c.Email}
              <div style={{ float: "right" }}>
                <button style={styles.edit} onClick={() => startEdit(c)}>Edit</button>
                <button style={styles.del} onClick={() => deleteClient(c.ID)}>Delete</button>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

const styles = {
  card: { 
    background: "#0d0d0d", 
    color: "white",
    padding: "12px", 
    margin: "8px 0", 
    borderRadius: "6px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between"
  },
  del: { background: "red", color: "white", padding: "6px 10px", border: "none", marginLeft: "5px", cursor: "pointer", borderRadius: "4px" },
  edit: { background: "green", color: "white", padding: "6px 10px", border: "none", cursor: "pointer", borderRadius: "4px" },
  input: { padding: "6px", marginRight: "5px", borderRadius: "4px", border: "1px solid #ccc", marginBottom: "5px", width: "calc(100% - 12px)" },
  save: { background: "green", color: "white", padding: "6px 10px", border: "none", marginRight: "5px", cursor: "pointer", borderRadius: "4px" },
  cancel: { background: "gray", color: "white", padding: "6px 10px", border: "none", cursor: "pointer", borderRadius: "4px" },
};
