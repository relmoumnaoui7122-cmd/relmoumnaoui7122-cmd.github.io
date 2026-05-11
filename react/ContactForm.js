/**
 * react/ContactForm.js
 *
 * Composant React fonctionnel : ContactForm
 * Formulaire de contact avec 4 champs : Nom, Email, Sujet, Message.
 * Validation déléguée à window.validateCVForm() (jQuery — main.js).
 *
 * Props : aucune (composant autonome avec état local)
 */

const ContactForm = () => {
  const [fields, setFields] = React.useState({ name:'', email:'', subject:'', message:'' });
  const [errors, setErrors] = React.useState({});
  const [sending, setSending] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);

  const validate = () => {
    if (window.validateCVForm) return window.validateCVForm(fields);
    const errs = {};
    if (!fields.name.trim())    errs.name    = 'Le nom est requis.';
    if (!fields.email.trim())   errs.email   = "L'email est requis.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim()))
                                errs.email   = 'Adresse email invalide.';
    if (!fields.subject.trim()) errs.subject = 'Le sujet est requis.';
    if (!fields.message.trim()) errs.message = 'Le message est requis.';
    else if (fields.message.trim().length < 20)
                                errs.message = 'Message trop court (min 20 caractères).';
    return { valid: Object.keys(errs).length === 0, errors: errs };
  };

  const onChange = e => {
    const { name, value } = e.target;
    setFields(p => ({...p, [name]: value}));
    if (errors[name]) setErrors(p => ({...p, [name]: ''}));
  };

  const handleSubmit = () => {
    const result = validate();
    if (!result.valid) { setErrors(result.errors); return; }
    setSending(true);
    setTimeout(() => { setSending(false); setSubmitted(true); }, 1600);
  };

  if (submitted) return (
    <div className="form-success">
      <i className="fas fa-check-circle"></i>
      <strong>Merci {fields.name} ! Message bien reçu 🎉</strong>
      <p style={{marginTop:'8px', color:'var(--muted)', fontSize:'.9rem'}}>
        Je vous répondrai dans les plus brefs délais.
      </p>
      <button className="btn btn-outline" style={{marginTop:'20px'}}
        onClick={() => { setSubmitted(false); setFields({name:'',email:'',subject:'',message:''}); setErrors({}); }}>
        Envoyer un autre message
      </button>
    </div>
  );

  return (
    <div className="contact-form">
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="cf-name">Nom complet</label>
          <input id="cf-name" type="text" name="name" placeholder="Ex : Ahmed Benali"
            value={fields.name} onChange={onChange} className={errors.name ? 'error' : ''} autoComplete="name" />
          <span className="error-msg">{errors.name||''}</span>
        </div>
        <div className="form-group">
          <label htmlFor="cf-email">Email</label>
          <input id="cf-email" type="email" name="email" placeholder="exemple@email.com"
            value={fields.email} onChange={onChange} className={errors.email ? 'error' : ''} autoComplete="email" />
          <span className="error-msg">{errors.email||''}</span>
        </div>
      </div>
      <div className="form-group">
        <label htmlFor="cf-subject">Sujet</label>
        <input id="cf-subject" type="text" name="subject" placeholder="Ex : Proposition de stage, Collaboration..."
          value={fields.subject} onChange={onChange} className={errors.subject ? 'error' : ''} />
        <span className="error-msg">{errors.subject||''}</span>
      </div>
      <div className="form-group">
        <label htmlFor="cf-message">Message</label>
        <textarea id="cf-message" name="message" rows="6"
          placeholder="Bonjour Rida, je souhaite vous contacter au sujet de..."
          value={fields.message} onChange={onChange} className={errors.message ? 'error' : ''} />
        <span className="error-msg">{errors.message||''}</span>
      </div>
      <div className="form-submit">
        <button type="button" className="btn btn-primary" onClick={handleSubmit} disabled={sending}
          style={{display:'flex', alignItems:'center', justifyContent:'center', gap:'10px'}}>
          {sending
            ? <React.Fragment><i className="fas fa-spinner fa-spin"></i> Envoi en cours…</React.Fragment>
            : <React.Fragment><i className="fas fa-paper-plane"></i> Envoyer le message</React.Fragment>
          }
        </button>
      </div>
    </div>
  );
};

window.ContactForm = ContactForm;
