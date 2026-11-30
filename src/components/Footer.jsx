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
          <p><strong>Institución:</strong> CUCEI - Universidad de Guadalajara</p>
          <p><strong>Carrera:</strong> Ingeniería Informática | <strong>Materia:</strong> Desarrollo de aplicaciones Web en la nube y moviles</p>
          <p><strong>Alumno:</strong> Omar Torres Hernández (Código: 218767619)</p>
          <p><strong>Profesor:</strong> Mtro. Zeus Cobián</p>
          <p><strong>Calendario escolar:</strong> 2026-B | <strong>Mes y año:</strong> Noviembre 2026</p>
        </div>
      </div>
    </footer>
  );
}