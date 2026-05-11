/**
 * react/SkillBar.js
 *
 * Composant React fonctionnel : SkillBar
 * Affiche une barre de compétence animée au scroll (IntersectionObserver).
 *
 * Props :
 *   - label  {string}  — Nom de la compétence
 *   - level  {number}  — Pourcentage (0–100)
 *   - delay  {number}  — Délai d'animation en ms (effet cascade), défaut 0
 *
 * Utilisé dans la section #skills via le composant SkillBarsSection
 * pour afficher les outils & technologies (VS Code, Git, Linux, Figma).
 */

const SkillBar = ({ label = 'Compétence', level = 50, delay = 0 }) => {
  const [animated, setAnimated] = React.useState(false);
  const barRef = React.useRef(null);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setAnimated(true), delay);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (barRef.current) observer.observe(barRef.current);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div className="skill-item" ref={barRef} style={{ marginBottom: '20px' }}>
      <div style={{ display:'flex', justifyContent:'space-between', fontSize:'.85rem', fontWeight:'500', color:'var(--text)', marginBottom:'8px' }}>
        <span>{label}</span>
        <span style={{ color:'var(--gold)' }}>{animated ? `${level}%` : '0%'}</span>
      </div>
      <div style={{ height:'6px', background:'var(--border)', borderRadius:'99px', overflow:'hidden' }}>
        <div style={{
          width: animated ? `${level}%` : '0%',
          height: '100%',
          background: 'linear-gradient(90deg, var(--gold), var(--gold-light))',
          borderRadius: '99px',
          transition: 'width 1.2s cubic-bezier(.4,0,.2,1)',
        }} />
      </div>
    </div>
  );
};

window.SkillBar = SkillBar;
