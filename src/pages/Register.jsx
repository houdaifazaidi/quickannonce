import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { registerUser } from '../features/users/usersSlice';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [form, setForm] = useState({ nom: '', prenom: '', email: '', password: '' });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.password.length < 6) return alert("Le mot de passe doit faire au moins 6 caractères");
    dispatch(registerUser({ ...form, id: Date.now().toString(), role: 'user' }));
    navigate('/connexion');
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Inscription</h2>
        <form onSubmit={handleSubmit} className="login-form">
          <input className="input" placeholder="Nom" required onChange={e => setForm({...form, nom: e.target.value})} />
          <input className="input" placeholder="Prénom" required onChange={e => setForm({...form, prenom: e.target.value})} />
          <input className="input" type="email" placeholder="Email" required onChange={e => setForm({...form, email: e.target.value})} />
          <input className="input" type="password" placeholder="Mot de passe" required onChange={e => setForm({...form, password: e.target.value})} />
          <button type="submit" className="btn-primary">Créer mon compte</button>
        </form>
      </div>
    </div>
  );
}