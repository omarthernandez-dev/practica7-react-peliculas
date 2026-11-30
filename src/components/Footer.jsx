export function Footer() {
  return (
    <footer className="institutional-footer">
      <div className="footer-content">
        <img
          src="/logo-cucei.png"
          alt="Escudo CUCEI - Universidad de Guadalajara"
          className="footer-logo"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
        <div className="footer-info">
          <p><strong>Universidad de Guadalajara</strong> — Centro Universitario de Ciencias Exactas e Ingenierías (CUCEI)</p>
          <p><strong>Carrera:</strong> Ingeniería Informática | <strong>Ciclo:</strong> 2026-B</p>
          <p><strong>Alumno:</strong> Omar Torres Hernández | <strong>Código:</strong> 218767619</p>
          <p><strong>Profesor:</strong> Mtro. Zeus Cobián</p>
        </div>
      </div>
    </footer>
  );
}