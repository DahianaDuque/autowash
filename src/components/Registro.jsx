import { useState } from "react";
import { useNavigate } from "react-router-dom";

const RegisterForm = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nombre: "",
    telefono: "",
    identificacion: "",
    fechaNacimiento: "",
    password: "",
    confirmPassword: ""
  });

  const [errors, setErrors] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.nombre || !form.telefono || !form.identificacion || !form.fechaNacimiento || !form.password || !form.confirmPassword) {
      setErrors("Todos los campos son obligatorios.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setErrors("Las contraseñas no coinciden.");
      return;
    }

    setErrors("");

    // 👇 REDIRECCIÓN
    navigate("/home");
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Registro - AutoWash</h2>

      <form onSubmit={handleSubmit} style={styles.form}>

        <input
          type="text"
          name="nombre"
          placeholder="Nombre completo"
          value={form.nombre}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          type="tel"
          name="telefono"
          placeholder="Teléfono"
          value={form.telefono}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          type="text"
          name="identificacion"
          placeholder="Número de identificación"
          value={form.identificacion}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          type="date"
          name="fechaNacimiento"
          value={form.fechaNacimiento}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          type="password"
          name="password"
          placeholder="Contraseña"
          value={form.password}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          type="password"
          name="confirmPassword"
          placeholder="Validar contraseña"
          value={form.confirmPassword}
          onChange={handleChange}
          style={styles.input}
        />

        {errors && <p style={styles.error}>{errors}</p>}

        <button type="submit" style={styles.button}>Siguiente</button>

      </form>
    </div>
  );
};

// estilos...
const styles = {
  container: {
    maxWidth: "400px",
    margin: "50px auto",
    padding: "20px",
    borderRadius: "10px",
    backgroundColor: "#f4f4f4",
    boxShadow: "0 0 8px rgba(0,0,0,0.1)"
  },
  title: {
    textAlign: "center",
    marginBottom: "20px"
  },
  form: {
    display: "flex",
    flexDirection: "column"
  },
  input: {
    padding: "10px",
    marginBottom: "12px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    fontSize: "14px"
  },
  button: {
    padding: "12px",
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "16px"
  },
  error: {
    color: "red",
    marginBottom: "10px",
    fontSize: "14px"
  }
};

export default RegisterForm;
