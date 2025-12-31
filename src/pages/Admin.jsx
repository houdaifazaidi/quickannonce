import { useSelector, useDispatch } from 'react-redux';
import { updateEtat, deleteAnnoncesByUser } from '../features/ads/adsSlice';
import { deleteUser } from '../features/users/usersSlice';

export default function Admin() {
  const ads = useSelector(state => state.ads.items.filter(a => a.etat === 'en attente'));
  const users = useSelector(state => state.users.items.filter(u => u.role !== 'admin'));
  const dispatch = useDispatch();

  const handleBan = (id) => {
    if(confirm("Supprimer cet utilisateur et toutes ses annonces ?")) {
      dispatch(deleteUser(id)); // US6
      dispatch(deleteAnnoncesByUser(id)); // Cascade
    }
  };

  return (
    <div className="container" style={{padding: '40px 0'}}>
      <h2>Modération Annonces</h2>
      <div className="test-accounts" style={{marginTop: '20px'}}>
        {ads.map(ad => (
          <div key={ad.id} style={{display: 'flex', justifyContent: 'space-between', padding: '15px', borderBottom: '1px solid #eee'}}>
            <span>{ad.titre} - {ad.prix}€</span>
            <div style={{display: 'flex', gap: '10px'}}>
              <button onClick={() => dispatch(updateEtat({id: ad.id, etat: 'acceptee'}))} className="btn-primary" style={{background: 'var(--accent)'}}>Accepter</button>
              <button onClick={() => dispatch(updateEtat({id: ad.id, etat: 'refusee'}))} className="btn-primary" style={{background: 'var(--danger)'}}>Refuser</button>
            </div>
          </div>
        ))}
      </div>

      <h2 style={{marginTop: '40px'}}>Gestion Utilisateurs</h2>
      <div className="test-accounts">
        {users.map(u => (
          <div key={u.id} style={{display: 'flex', justifyContent: 'space-between', padding: '15px'}}>
            <span>{u.nom} {u.prenom} ({u.email})</span>
            <button onClick={() => handleBan(u.id)} className="btn-primary" style={{background: 'var(--danger)', width: 'auto'}}>Bannir</button>
          </div>
        ))}
      </div>
    </div>
  );
}