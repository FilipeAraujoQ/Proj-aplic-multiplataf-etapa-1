import { useEffect, useState } from "react";
import api from "../api/api";
import Navbar from "../components/Navbar";

export default function Home() {
  const [denuncias, setDenuncias] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const res = await api.get("/denuncias");
      setDenuncias(res.data);
    }
    fetchData();
  }, []);

  return (
    <>
      <Navbar />

      <div style={styles.container}>
        {denuncias.map((d) => (
          <div key={d.id} style={styles.card}>
            
            {/* HEADER */}
            <div style={styles.header}>
              <strong>{d.bairro}</strong>
              <span>{d.rua}, {d.numero}</span>
            </div>

            {/* CONTEÚDO */}
            <div style={styles.body}>
              <h3>{d.titulo}</h3>
              <p>{d.descricao}</p>
            </div>

            {/* COMENTÁRIO */}
            {d.comentario && (
              <div style={styles.comment}>
                💬 {d.comentario}
              </div>
            )}

          </div>
        ))}
      </div>
    </>
  );
}


const styles = {
  container: {
    maxWidth: "500px",
    margin: "20px auto",
  },
  card: {
    background: "#fff",
    borderRadius: "10px",
    marginBottom: "20px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    overflow: "hidden",
  },
  header: {
    padding: "10px 15px",
    background: "#2e7d32",
    color: "#fff",
    display: "flex",
    flexDirection: "column",
  },
  body: {
    padding: "15px",
  },
  comment: {
    padding: "10px 15px",
    background: "#f1f1f1",
    fontStyle: "italic",
  },
};