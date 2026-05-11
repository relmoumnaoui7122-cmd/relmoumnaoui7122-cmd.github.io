/**
 * react/ProjectCard.js
 *
 * Composant React fonctionnel : ProjectCard
 * Affiche la carte d'un projet avec icône, titre, description,
 * technologies utilisées et lien GitHub.
 *
 * Props :
 *   - icon        {string}  — Classe Font Awesome (ex: "fa-code")
 *   - title       {string}  — Titre du projet
 *   - description {string}  — Description courte
 *   - techs       {Array}   — Tableau de strings (technologies)
 *   - githubUrl   {string}  — URL du dépôt GitHub
 *   - index       {number}  — Index pour délai d'animation (défaut 0)
 */

const ProjectCard = ({
  icon        = 'fa-folder',
  title       = 'Projet',
  description = '',
  techs       = [],
  githubUrl   = '#',
  index       = 0,
}) => {
  const [visible, setVisible] = React.useState(false);
  const cardRef = React.useRef(null);

  /* Apparition en cascade selon l'index */
  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), index * 150);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [index]);

  const cardStyle = {
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0)' : 'translateY(32px)',
    transition: 'opacity .6s ease, transform .6s ease',
  };

  return (
    <div className="project-card" ref={cardRef} style={cardStyle}>
      {/* Icône */}
      <div className="project-icon">
        <i className={`fas ${icon}`}></i>
      </div>

      {/* Titre */}
      <h3 className="project-title">{title}</h3>

      {/* Description */}
      <p className="project-desc">{description}</p>

      {/* Technologies */}
      <div className="project-tags">
        {techs.map((tech, i) => (
          <span key={i}>{tech}</span>
        ))}
      </div>

      {/* Lien GitHub */}
      <a
        href={githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="project-link"
      >
        <i className="fab fa-github"></i>
        Voir sur GitHub
        <i className="fas fa-arrow-right" style={{ fontSize: '.75rem' }}></i>
      </a>
    </div>
  );
};

// Export global
window.ProjectCard = ProjectCard;
