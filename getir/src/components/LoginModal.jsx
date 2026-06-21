import { useState } from "react";

function LoginModal({ isOpen, onClose, onLogin }) {

  const [email, setEmail] = useState ('')
  const [password, setPassword] = useState ('')
   const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = onLogin(email, password);
    if (!success) {
      setError('Kullanıcı adı veya şifre yanlış');
      setEmail('');
      setPassword('');
    }
  };


  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="login-modal">
        <button
          type="button"
          className="modal-close-button"
          onClick={onClose}
          aria-label="Modalı kapat"
        >
          ×
        </button>

        <div className="modal-header">
          <h2 className="modal-title">Giriş Yap</h2>
          <p className="modal-description">
            Hesabına giriş yapmak için email ve şifreni gir.
          </p>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          <div className="modal-field">
            <label htmlFor="login-email" className="modal-label">
              Email
            </label>

            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="modal-input"
              placeholder="Email adresin"
            />
          </div>

          <div className="modal-field">
            <label htmlFor="login-password" className="modal-label">
              Şifre
            </label>

            <input
              id="login-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="modal-input"
              placeholder="Şifren"
            />
            {error && <p style={{ color: 'red', fontSize: '13px', marginTop: '4px' }}>{error}</p>}
          </div>

          <button type="submit" className="modal-submit-button">
            Giriş Yap
          </button>
        </form>

        <p className="modal-info">
          Hesabın yok mu? <a href="#">Kayıt ol</a>
        </p>
      </div>
    </div>
  );
}

export default LoginModal;