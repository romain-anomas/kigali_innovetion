import { useEffect, useState } from "react";
import axios from "axios";

export default function ClientList() {
  const [clients, setClients] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/clients").then(res => setClients(res.data));
  }, []);

  return (
    <div class="all">
      <h2>Client List</h2>
      <table border="3" cellPadding="10">
        <thead>
          <tr><th>ID</th><th>Name</th><th>Phone</th><th>Email</th></tr>
        </thead>
        <tbody>
          {clients.map(c => (
            <tr key={c.ID}><td>{c.ID}</td><td>{c.Names}</td><td>{c.Phone}</td><td>{c.Email}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
