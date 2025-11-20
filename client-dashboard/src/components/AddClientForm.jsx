import { useState } from "react";
import axios from "axios";

export default function AddClientForm() {
  const [data, setData] = useState({ Names:"", Sex:"", Address:"", Phone:"", Email:"" });

  const handleChange = (e) => {
    setData({...data, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/clients", data);
    alert("Client Added Successfully ✅");
  };

  return (
    
    <form onSubmit={handleSubmit} style={styles.form}>
      <h2>Add Client</h2>

      {["Names","Sex","Address","Phone","Email"].map(field => (
        <input key={field} name={field} placeholder={field}
          onChange={handleChange} style={styles.input} required/>
      ))}

      <button style={styles.btn}>Save</button>
    
    </form>
  );
}

const styles = {
  form:{ background:"#f7f4f4ff", padding:"20px", borderRadius:"10px", width:"350px"},
  input:{ display:"block", width:"100%", padding:"10px", marginBottom:"10px" },
  btn:{ padding:"10px", background:"green", color:"#fff", border:"none", width:"100%", cursor:"pointer" }
  
  
};
