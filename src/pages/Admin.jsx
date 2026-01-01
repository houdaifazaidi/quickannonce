import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateEtat, deleteAnnonce, deleteAnnoncesByUser, selectRefusedAds } from '../features/ads/adsSlice';
import { deleteUser } from '../features/users/usersSlice';

export default function Admin() {
  const ads = useSelector(state => state.ads.items.filter(a => a.etat === 'en attente'));
  const refusedAds = useSelector(selectRefusedAds);
  const users = useSelector(state => state.users.items.filter(u => u.role !== 'admin'));
  const allUsers = useSelector(state => state.users.items);
  const allAds = useSelector(state => state.ads.items);
  const dispatch = useDispatch();
  const [selectedUserId, setSelectedUserId] = useState(null);

  const getUserName = (userId) => {
    const user = allUsers.find(u => u.id === userId);
    return user ? `${user.prenom} ${user.nom}` : 'Utilisateur supprimé';
  };

  const getUserAds = (userId) => {
    return allAds.filter(ad => ad.userId === userId);
  };

  const handleBan = (id) => {
    if(confirm("Supprimer cet utilisateur et toutes ses annonces ?")) {
      dispatch(deleteUser(id));
      dispatch(deleteAnnoncesByUser(id));
    }
  };

  return (
    <div className="container" style={{padding: '40px 0'}}>
      <h2>Panel d'Administration</h2>

      {/* Pending Ads Section */}
      <div style={{marginTop: '30px', borderTop: '2px solid #eee', paddingTop: '30px'}}>
        <h3>Modération Annonces (En attente)</h3>
        <div className="test-accounts" style={{marginTop: '20px'}}>
          {ads.length === 0 ? (
            <p style={{color: 'var(--muted)'}}>Aucune annonce en attente de modération.</p>
          ) : (
            ads.map(ad => (
              <div key={ad.id} style={{
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'start',
                padding: '15px', 
                borderBottom: '1px solid #eee',
                gap: '15px'
              }}>
                <div style={{flex: 1}}>
                  <div style={{fontWeight: 'bold'}}>{ad.titre}</div>
                  <div style={{fontSize: '0.9rem', color: 'var(--muted)'}}>
                    {ad.prix}€ • {ad.categorieId}
                  </div>
                  <div style={{fontSize: '0.85rem', color: '#666', marginTop: '5px'}}>
                    Par: {getUserName(ad.userId)}
                  </div>
                  {ad.image && (
                    <div style={{marginTop: '10px', width: '80px', height: '80px', borderRadius: '4px', overflow: 'hidden', backgroundColor: '#eee'}}>
                      <img src={ad.image} alt={ad.titre} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                    </div>
                  )}
                </div>
                <div style={{display: 'flex', gap: '10px'}}>
                  <button 
                    onClick={() => dispatch(updateEtat({id: ad.id, etat: 'acceptee'}))} 
                    className="btn-primary" 
                    style={{background: 'var(--accent)', width: '100px', fontSize: '0.9rem'}}
                  >
                    Accepter
                  </button>
                  <button 
                    onClick={() => dispatch(updateEtat({id: ad.id, etat: 'refusee'}))} 
                    className="btn-primary" 
                    style={{background: 'var(--danger)', width: '100px', fontSize: '0.9rem'}}
                  >
                    Refuser
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Refused Ads Section */}
      <div style={{marginTop: '30px', borderTop: '2px solid #eee', paddingTop: '30px'}}>
        <h3>Annonces Refusées</h3>
        <div className="test-accounts" style={{marginTop: '20px'}}>
          {refusedAds.length === 0 ? (
            <p style={{color: 'var(--muted)'}}>Aucune annonce refusée.</p>
          ) : (
            refusedAds.map(ad => (
              <div key={ad.id} style={{
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'start',
                padding: '15px', 
                borderBottom: '1px solid #eee',
                gap: '15px',
                backgroundColor: '#fff5f5'
              }}>
                <div style={{flex: 1}}>
                  <div style={{fontWeight: 'bold'}}>{ad.titre}</div>
                  <div style={{fontSize: '0.9rem', color: 'var(--muted)'}}>
                    {ad.prix}€ • {ad.categorieId}
                  </div>
                  <div style={{fontSize: '0.85rem', color: '#666', marginTop: '5px'}}>
                    Par: {getUserName(ad.userId)}
                  </div>
                  {ad.image && (
                    <div style={{marginTop: '10px', width: '80px', height: '80px', borderRadius: '4px', overflow: 'hidden', backgroundColor: '#eee'}}>
                      <img src={ad.image} alt={ad.titre} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                    </div>
                  )}
                </div>
                <div style={{display: 'flex', gap: '10px', flexDirection: 'column'}}>
                  <button 
                    onClick={() => dispatch(updateEtat({id: ad.id, etat: 'acceptee'}))} 
                    className="btn-primary" 
                    style={{background: 'var(--accent)', width: '100px', fontSize: '0.9rem'}}
                  >
                    Accepter
                  </button>
                  <button 
                    onClick={() => dispatch(deleteAnnonce(ad.id))} 
                    className="btn-primary" 
                    style={{background: '#999', width: '100px', fontSize: '0.9rem'}}
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* User Management Section */}
      <div style={{marginTop: '30px', borderTop: '2px solid #eee', paddingTop: '30px'}}>
        <h2>Gestion Utilisateurs</h2>
        <div className="test-accounts">
          {users.length === 0 ? (
            <p style={{color: 'var(--muted)'}}>Aucun utilisateur non-admin.</p>
          ) : (
            users.map(u => (
              <div key={u.id} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px', borderBottom: '1px solid #eee'}}>
                <span>{u.nom} {u.prenom} ({u.email})</span>
                <div style={{display: 'flex', gap: '10px'}}>
                  <button 
                    onClick={() => setSelectedUserId(selectedUserId === u.id ? null : u.id)} 
                    className="btn-primary" 
                    style={{background: 'var(--primary)', width: 'auto', padding: '6px 12px', fontSize: '0.9rem'}}
                  >
                    {selectedUserId === u.id ? '▼ Masquer' : '▶ Voir'} annonces
                  </button>
                  <button 
                    onClick={() => handleBan(u.id)} 
                    className="btn-primary" 
                    style={{background: 'var(--danger)', width: 'auto', padding: '6px 12px', fontSize: '0.9rem'}}
                  >
                    Bannir
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* User Ads Details Section */}
        {selectedUserId && (
          <div style={{
            marginTop: '30px',
            padding: '20px',
            background: '#f8fafc',
            borderRadius: '12px',
            border: '2px solid var(--border)'
          }}>
            <h3 style={{marginTop: 0}}>Annonces de {getUserName(selectedUserId)}</h3>
            {getUserAds(selectedUserId).length === 0 ? (
              <p style={{color: 'var(--muted)'}}>Cet utilisateur n'a pas d'annonces.</p>
            ) : (
              <div style={{display: 'flex', flexDirection: 'column', gap: '15px'}}>
                {getUserAds(selectedUserId).map(ad => (
                  <div key={ad.id} style={{
                    background: 'white',
                    padding: '15px',
                    borderRadius: '8px',
                    border: '1px solid #eee',
                    display: 'flex',
                    gap: '15px',
                    alignItems: 'start'
                  }}>
                    {ad.image && (
                      <div style={{
                        width: '100px',
                        height: '100px',
                        borderRadius: '8px',
                        overflow: 'hidden',
                        backgroundColor: '#eee',
                        flexShrink: 0
                      }}>
                        <img 
                          src={ad.image} 
                          alt={ad.titre}
                          style={{width: '100%', height: '100%', objectFit: 'cover'}}
                        />
                      </div>
                    )}
                    <div style={{flex: 1}}>
                      <h4 style={{margin: '0 0 8px 0'}}>{ad.titre}</h4>
                      <p style={{margin: '4px 0', fontSize: '0.9rem', color: 'var(--muted)'}}>
                        {ad.prix}€ • {ad.categorieId} • {ad.ville}
                      </p>
                      <p style={{margin: '4px 0', fontSize: '0.85rem', color: '#666'}}>
                        {ad.description}
                      </p>
                      <p style={{margin: '8px 0 0 0', fontSize: '0.9rem'}}>
                        État actuel: <span style={{
                          padding: '2px 8px',
                          borderRadius: '4px',
                          backgroundColor: 
                            ad.etat === 'acceptee' ? '#d4edda' :
                            ad.etat === 'refusee' ? '#f8d7da' : '#fff3cd',
                          color:
                            ad.etat === 'acceptee' ? '#155724' :
                            ad.etat === 'refusee' ? '#721c24' : '#856404',
                          fontWeight: 'bold'
                        }}>{ad.etat}</span>
                      </p>
                    </div>
                    <div style={{display: 'flex', flexDirection: 'column', gap: '8px', flexShrink: 0}}>
                      {ad.etat !== 'acceptee' && (
                        <button 
                          onClick={() => dispatch(updateEtat({id: ad.id, etat: 'acceptee'}))} 
                          className="btn-primary" 
                          style={{background: 'var(--accent)', width: '95px', fontSize: '0.85rem', padding: '6px 8px'}}
                        >
                          Accepter
                        </button>
                      )}
                      {ad.etat !== 'en attente' && (
                        <button 
                          onClick={() => dispatch(updateEtat({id: ad.id, etat: 'en attente'}))} 
                          className="btn-primary" 
                          style={{background: '#4a90e2', width: '95px', fontSize: '0.85rem', padding: '6px 8px'}}
                        >
                          Attente
                        </button>
                      )}
                      {ad.etat !== 'refusee' && (
                        <button 
                          onClick={() => dispatch(updateEtat({id: ad.id, etat: 'refusee'}))} 
                          className="btn-primary" 
                          style={{background: '#f5a623', width: '95px', fontSize: '0.85rem', padding: '6px 8px'}}
                        >
                          Refuser
                        </button>
                      )}
                      <button 
                        onClick={() => {
                          if(confirm('Supprimer cette annonce définitivement ?')) {
                            dispatch(deleteAnnonce(ad.id));
                          }
                        }} 
                        className="btn-primary" 
                        style={{background: '#d9534f', width: '95px', fontSize: '0.85rem', padding: '6px 8px'}}
                      >
                        Supprimer
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <button 
              onClick={() => setSelectedUserId(null)}
              className="btn-ghost"
              style={{marginTop: '15px', width: 'auto', padding: '6px 12px'}}
            >
              Fermer
            </button>
          </div>
        )}
      </div>
    </div>
  );
}