import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../features/auth/authSlice';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const users = useSelector(state => state.users.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      dispatch(login(user));
      navigate('/');
    } else {
      alert("Email ou mot de passe incorrect");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 style={{textAlign: 'center', marginBottom: '24px'}}>Connexion</h1>
        <form onSubmit={handleLogin} className="login-form">
          <input type="email" placeholder="Email" className="input" required onChange={e => setEmail(e.target.value)} />
          <input type="password" placeholder="Mot de passe" className="input" required onChange={e => setPassword(e.target.value)} />
          <button type="submit" className="btn-primary">Se connecter</button>
        </form>
        <div className="login-footer">
          Pas de compte ? <Link to="/inscription">S'inscrire</Link>
        </div>
      </div>
    </div>
  );
}