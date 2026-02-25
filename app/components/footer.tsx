import { FaInstagram, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  const socialLinks = [
  { name: "Instagram", url: "https://instagram.com", icon: FaInstagram },
  { name: "LinkedIn", url: "https://cr.linkedin.com/", icon: FaLinkedin }
];

   return (
    <footer className="main-footer">
      <small>
        &copy; 2026 Nombre del Sitio. Todos los derechos reservados.
      </small>

      <nav aria-label="Enlaces legales">
        <ul className="footer-legal">
          <li>
            <a href="/privacy-policy" className="footer-link">
              Política de privacidad
            </a>
          </li>
        </ul>
      </nav>

      <nav aria-label="Redes sociales">
        <ul className="footer-social">
          {socialLinks.map(({ name, url, icon: Icon }) => (
            <li key={name}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="social-link"
              >
                <Icon aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </footer>
  );
}