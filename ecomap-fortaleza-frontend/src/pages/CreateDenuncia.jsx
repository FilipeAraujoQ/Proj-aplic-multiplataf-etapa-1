import { useState } from "react";
import api from "../api/api";
import Navbar from "../components/Navbar";

export default function CreateDenuncia() {
  const [form, setForm] = useState({
    titulo: "",
    descricao: "",
    bairro: "",
    rua: "",
    numero: "",
    comentario: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/denuncias", form);
      alert("Denúncia criada com sucesso!");
    } catch (err) {
      console.error(err);
      alert("Erro ao criar denúncia");
    }
  };

  return (
    <>
      <Navbar />

      <div style={styles.page}>
        <form style={styles.card} onSubmit={handleSubmit}>
          <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
            Nova Denúncia
          </h2>

          <input name="titulo" placeholder="Título" style={styles.input} onChange={handleChange} />
          <textarea name="descricao" placeholder="Descrição" style={styles.input} onChange={handleChange} />
          <input name="bairro" placeholder="Bairro" style={styles.input} onChange={handleChange} />
          <input name="rua" placeholder="Rua" style={styles.input} onChange={handleChange} />
          <input name="numero" placeholder="Número" style={styles.input} onChange={handleChange} />
          <input name="comentario" placeholder="Comentário adicional" style={styles.input} onChange={handleChange} />

          <button style={styles.button}>Enviar denúncia</button>
        </form>
      </div>
    </>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#e8f5e9",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  },
  card: {
    width: "100%",
    maxWidth: "400px",
    background: "#fff",
    padding: "30px",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
  },
  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  button: {
    width: "100%",
    padding: "12px",
    background: "#2e7d32",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};