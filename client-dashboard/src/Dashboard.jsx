import React, { useState } from "react";
import AddClientForm from "./components/AddClientForm";
import EditDeleteClient from "./components/EditDeleteClient";
import ClientList from "./components/ClientList";

export default function Dashboard() {
  const [activePage, setActivePage] = useState("list");

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      {/* Sidebar */}
      <div style={{
        width: "220px",
        background: "#020629ff",
        padding: "20px",
        color: "white"
      }}>
        <h2 style={{ marginBottom: "30px", color:"#fff" }}>Client Dashboard</h2>

        <button onClick={() => setActivePage("add")} style={styles.btn}>
          ➕ Add New Client
        </button>

        <button onClick={() => setActivePage("edit")} style={styles.btn}>
          ✏️ Edit / Delete
        </button>

        <button onClick={() => setActivePage("list")} style={styles.btn}>
          📋 Client List
        </button>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: "30px", background: "#F4F4F4" }}>
        {activePage === "add" && <AddClientForm />}
        {activePage === "edit" && <EditDeleteClient />}
        {activePage === "list" && <ClientList />}
      </div>
    </div>
  );
}

const styles = {
  btn: {
    display: "block",
    width: "100%",
    marginBottom: "14px",
    padding: "12px",
    background: "white",
    color: "#0D47A1",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold"
  },
};
