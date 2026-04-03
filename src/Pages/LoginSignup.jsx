import React, { useState, useContext } from 'react';
import './LoginSignup.css';
import { ShopContext } from '../Context/ShopContext';
import { useNavigate } from 'react-router-dom';

const LoginSignup = () => {
  const { login, register, loading } = useContext(ShopContext);
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(false);
  const [agreed, setAgreed]   = useState(false);
  const [error, setError]     = useState('');
  const [form, setForm]       = useState({ name: '', email: '', password: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    setError('');
    if (!form.email || !form.password) return setError('Veuillez remplir tous les champs.');
    if (!isLogin && !form.name)        return setError('Veuillez entrer votre nom.');
    if (!isLogin && !agreed)           return setError('Veuillez accepter les conditions.');

    const res = isLogin
      ? await login(form.email, form.password)
      : await register(form.name, form.email, form.password);

    if (res.error) return setError(res.error);
    navigate('/');
  };

  return (
    <div className="loginsignup">
      <div className="loginsignup-container">
        <h1>{isLogin ? 'Connexion' : 'Créer un compte'}</h1>

        {error && <p className="loginsignup-error">{error}</p>}

        <div className="loginsignup-fields">
          {!isLogin && (
            <input type="text" name="name" placeholder="Votre prénom et nom"
              value={form.name} onChange={handleChange} />
          )}
          <input type="email" name="email" placeholder="Adresse e-mail"
            value={form.email} onChange={handleChange} />
          <input type="password" name="password" placeholder="Mot de passe"
            value={form.password} onChange={handleChange}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()} />
        </div>

        <button onClick={handleSubmit} disabled={loading}>
          {loading ? 'Chargement...' : isLogin ? 'Se connecter' : 'Continuer'}
        </button>

        {!isLogin && (
          <div className="loginsignup-agree">
            <input type="checkbox" id="agree" checked={agreed} onChange={() => setAgreed(!agreed)} />
            <label htmlFor="agree">En continuant, j'accepte les conditions d'utilisation et la politique de confidentialité.</label>
          </div>
        )}

        <p className="loginsignup-login">
          {isLogin ? "Pas encore de compte ?" : 'Déjà un compte ?'}
          <span onClick={() => { setIsLogin(!isLogin); setError(''); }}>
            {isLogin ? ' Créer un compte' : ' Se connecter'}
          </span>
        </p>
      </div>
    </div>
  );
};

export default LoginSignup;
