import { useState } from "react";
import api from "../api/api";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await api.post("/users/register", { nome, email, senha });
      alert("Cadastro realizado!");
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Erro no cadastro");
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleRegister} style={styles.card}>
        <h2 style={styles.title}>Cadastro</h2>

        <input style={styles.input} placeholder="Nome" onChange={(e) => setNome(e.target.value)} />
        <input style={styles.input} placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input style={styles.input} type="password" placeholder="Senha" onChange={(e) => setSenha(e.target.value)} />

        <button style={styles.button}>Cadastrar</button>

        <p style={styles.text}>
          Já tem conta?{" "}
          <Link to="/" style={styles.link}>
            Fazer login
          </Link>
        </p>
      </form>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#e8f5e9",
    padding: "20px",
  },
  card: {
    width: "100%",
    maxWidth: "400px",
    background: "#fff",
    padding: "30px",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  title: {
    marginBottom: "20px",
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
  text: {
    marginTop: "10px",
  },
  link: {
    color: "#2e7d32",
    fontWeight: "bold",
    textDecoration: "none",
  },
};