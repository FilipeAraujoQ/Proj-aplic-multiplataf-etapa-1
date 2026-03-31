import { useNavigate, useLocation } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const isHome = location.pathname === "/home";
  const isNova = location.pathname === "/nova";

  return (
    <div style={styles.nav}>
      <h3 style={{ cursor: "pointer" }} onClick={() => navigate("/home")}>
        EcoMap 🌱
      </h3>

      <div>
        {/* Se estiver na HOME → mostra Nova Denúncia */}
        {isHome && (
          <button onClick={() => navigate("/nova")} style={styles.btn}>
            Nova Denúncia
          </button>
        )}

        {/* Se estiver na NOVA → mostra Home */}
        {isNova && (
          <button onClick={() => navigate("/home")} style={styles.btn}>
            Home
          </button>
        )}

        {/* Botão sair sempre aparece */}
        <button onClick={logout} style={styles.logout}>
          Sair
        </button>
      </div>
    </div>
  );
}

const styles = {
  nav: {
    width: "100%",
    padding: "15px 20px",
    background: "#2e7d32",
    color: "#fff",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  btn: {
    marginRight: "10px",
    padding: "8px 12px",
    cursor: "pointer",
    border: "none",
  },
  logout: {
    background: "red",
    color: "#fff",
    border: "none",
    padding: "8px 12px",
    cursor: "pointer",
  },
};