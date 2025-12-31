import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addAnnonce } from '../features/ads/adsSlice';
import { useNavigate } from 'react-router-dom';

export default function PostAd() {
  const user = useSelector(state => state.auth.currentUser);
  const [form, setForm] = useState({ titre: '', description: '', prix: 0, categorieId: 'Informatique' });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!user) return navigate('/connexion');
    dispatch(addAnnonce({ ...form, userId: user.id, datePoster: new Date().toISOString() }));
    alert("Annonce envoyée pour validation !");
    navigate('/');
  };

  return (
    <div className="container" style={{maxWidth: '600px', padding: '40px 0'}}>
      <div className="login-card">
        <h2>Déposer une annonce</h2>
        <form onSubmit={handleSubmit} style={{marginTop: '20px'}}>
          <label>Titre</label>
          <input className="input" required onChange={e => setForm({...form, titre: e.target.value})} />
          <label>Prix (€)</label>
          <input type="number" className="input" required onChange={e => setForm({...form, prix: Number(e.target.value)})} />
          <label>Catégorie</label>
          <select className="input" onChange={e => setForm({...form, categorieId: e.target.value})}>
            <option value="Informatique">Informatique</option>
            <option value="Immobilier">Immobilier</option>
            <option value="Véhicules">Véhicules</option>
          </select>
          <label>Description</label>
          <textarea className="input" style={{height: '100px'}} required onChange={e => setForm({...form, description: e.target.value})}></textarea>
          <button type="submit" className="btn-primary">Publier</button>
        </form>
      </div>
    </div>
  );
}