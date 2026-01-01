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
  const [pendingPage, setPendingPage] = useState(1);
  const [refusedPage, setRefusedPage] = useState(1);
  const [usersPage, setUsersPage] = useState(1);
  const itemsPerPage = 5;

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

  // Pagination for each section
  const pendingPages = Math.ceil(ads.length / itemsPerPage);
  const pendingStart = (pendingPage - 1) * itemsPerPage;
  const paginatedPending = ads.slice(pendingStart, pendingStart + itemsPerPage);

  const refusedPages = Math.ceil(refusedAds.length / itemsPerPage);
  const refusedStart = (refusedPage - 1) * itemsPerPage;
  const paginatedRefused = refusedAds.slice(refusedStart, refusedStart + itemsPerPage);

  const usersPages = Math.ceil(users.length / itemsPerPage);
  const usersStart = (usersPage - 1) * itemsPerPage;
  const paginatedUsers = users.slice(usersStart, usersStart + itemsPerPage);

  const cardStyle = {
    background: 'white',
    borderRadius: '12px',
    padding: '20px',
    boxShadow: 'var(--shadow-md)',
    transition: 'all 0.3s ease',
    border: '1px solid rgba(0, 0, 0, 0.05)',
    cursor: 'pointer'
  };

  const refusedCardStyle = {
    ...cardStyle,
    border: '2px solid #ffe0e0'
  };

  return (
    <div style={{background: 'var(--bg)', minHeight: 'calc(100vh - 100px)', padding: '40px 0'}}>
      <div className="container">
        {/* Header Section */}
        <div style={{marginBottom: '40px'}}>
          <h1 style={{margin: '0 0 8px 0', fontSize: '2.2rem', fontWeight: '800'}}>🛡️ Panel d'Administration</h1>
          <p style={{color: 'var(--muted)', margin: 0}}>Modérez les annonces et gérez les utilisateurs</p>
        </div>

        {/* Stats Bar */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '15px',
          marginBottom: '40px'
        }}>
          <div style={{background: 'white', padding: '15px', borderRadius: '8px', textAlign: 'center', boxShadow: 'var(--shadow-sm)'}}>
            <div style={{fontSize: '1.8rem', fontWeight: '800', color: '#f39c12'}}>{ads.length}</div>
            <p style={{margin: 0, fontSize: '0.85rem', color: 'var(--muted)'}}>En attente</p>
          </div>
          <div style={{background: 'white', padding: '15px', borderRadius: '8px', textAlign: 'center', boxShadow: 'var(--shadow-sm)'}}>
            <div style={{fontSize: '1.8rem', fontWeight: '800', color: 'var(--danger)'}}>{refusedAds.length}</div>
            <p style={{margin: 0, fontSize: '0.85rem', color: 'var(--muted)'}}>Refusées</p>
          </div>
          <div style={{background: 'white', padding: '15px', borderRadius: '8px', textAlign: 'center', boxShadow: 'var(--shadow-sm)'}}>
            <div style={{fontSize: '1.8rem', fontWeight: '800', color: 'var(--primary)'}}>{users.length}</div>
            <p style={{margin: 0, fontSize: '0.85rem', color: 'var(--muted)'}}>Utilisateurs</p>
          </div>
        </div>

        {/* Pending Ads Section */}
        <div style={{marginBottom: '40px'}}>
          <h2 style={{margin: '0 0 20px 0', fontSize: '1.5rem', fontWeight: '700'}}>⏳ Modération Annonces (En attente)</h2>
          {ads.length === 0 ? (
            <div style={{
              background: 'white',
              borderRadius: '12px',
              padding: '40px',
              textAlign: 'center',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <p style={{fontSize: '1.2rem', color: 'var(--muted)'}}>✓ Aucune annonce en attente de modération</p>
            </div>
          ) : (
            <div>
              <div style={{display: 'grid', gap: '16px'}}>
                {paginatedPending.map(ad => (
                  <div 
                    key={ad.id} 
                    style={cardStyle}
                    onMouseEnter={(e) => e.currentTarget.style.boxShadow = 'var(--shadow-lg)'}
                    onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'var(--shadow-md)'}
                  >
                    <div style={{display: 'flex', gap: '16px'}}>
                      {ad.image ? (
                        <div style={{
                          width: '140px',
                          height: '140px',
                          borderRadius: '12px',
                          overflow: 'hidden',
                          backgroundColor: '#eee',
                          flexShrink: 0,
                          boxShadow: 'var(--shadow-md)'
                        }}>
                          <img src={ad.image} alt={ad.titre} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                        </div>
                      ) : (
                        <div style={{
                          width: '140px',
                          height: '140px',
                          borderRadius: '12px',
                          backgroundColor: '#f0f0f0',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          fontSize: '2.5rem'
                        }}>
                          📷
                        </div>
                      )}
                      <div style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
                        <div>
                          <h3 style={{margin: '0 0 8px 0', fontSize: '1.1rem', fontWeight: '700'}}>{ad.titre}</h3>
                          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px', marginBottom: '12px'}}>
                            <div>
                              <p style={{margin: '0 0 4px 0', fontSize: '0.8rem', color: 'var(--muted)', fontWeight: '600'}}>Prix</p>
                              <p style={{margin: 0, fontWeight: '600', color: 'var(--primary)', fontSize: '1.1rem'}}>{ad.prix}€</p>
                            </div>
                            <div>
                              <p style={{margin: '0 0 4px 0', fontSize: '0.8rem', color: 'var(--muted)', fontWeight: '600'}}>Catégorie</p>
                              <p style={{margin: 0, fontWeight: '500'}}>{ad.categorieId}</p>
                            </div>
                            <div>
                              <p style={{margin: '0 0 4px 0', fontSize: '0.8rem', color: 'var(--muted)', fontWeight: '600'}}>Ville</p>
                              <p style={{margin: 0, fontWeight: '500'}}>📍 {ad.ville || 'N/A'}</p>
                            </div>
                          </div>
                          <p style={{margin: '8px 0 0 0', fontSize: '0.9rem', color: '#555', lineHeight: '1.4'}}>
                            {ad.description}
                          </p>
                          <p style={{margin: '8px 0 0 0', fontSize: '0.8rem', color: 'var(--muted)'}}>
                            👤 Par: {getUserName(ad.userId)}
                          </p>
                        </div>
                      </div>
                      <div style={{display: 'flex', gap: '10px', flexDirection: 'column'}}>
                        <button 
                          onClick={() => dispatch(updateEtat({id: ad.id, etat: 'acceptee'}))} 
                          className="btn-primary" 
                          style={{background: 'var(--accent)', padding: '10px 16px'}}
                        >
                          ✓ Accepter
                        </button>
                        <button 
                          onClick={() => dispatch(updateEtat({id: ad.id, etat: 'refusee'}))} 
                          className="btn-primary" 
                          style={{background: 'var(--danger)', padding: '10px 16px'}}
                        >
                          ✕ Refuser
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {pendingPages > 1 && (
                <div style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: '10px',
                  marginTop: '20px',
                  paddingTop: '15px',
                  borderTop: '1px solid #eee'
                }}>
                  <button
                    onClick={() => setPendingPage(Math.max(1, pendingPage - 1))}
                    disabled={pendingPage === 1}
                    className="btn-primary"
                    style={{
                      background: pendingPage === 1 ? '#ddd' : 'var(--primary)',
                      cursor: pendingPage === 1 ? 'not-allowed' : 'pointer',
                      padding: '8px 12px',
                      fontSize: '0.85rem'
                    }}
                  >
                    ← Préc.
                  </button>
                  {Array.from({length: pendingPages}, (_, i) => i + 1).map(page => (
                    <button
                      key={page}
                      onClick={() => setPendingPage(page)}
                      className="btn-primary"
                      style={{
                        background: page === pendingPage ? 'var(--primary)' : 'white',
                        color: page === pendingPage ? 'white' : 'var(--primary)',
                        border: '2px solid var(--primary)',
                        padding: '6px 10px',
                        minWidth: '32px',
                        fontSize: '0.8rem',
                        fontWeight: page === pendingPage ? '700' : '500'
                      }}
                    >
                      {page}
                    </button>
                  ))}
                  <button
                    onClick={() => setPendingPage(Math.min(pendingPages, pendingPage + 1))}
                    disabled={pendingPage === pendingPages}
                    className="btn-primary"
                    style={{
                      background: pendingPage === pendingPages ? '#ddd' : 'var(--primary)',
                      cursor: pendingPage === pendingPages ? 'not-allowed' : 'pointer',
                      padding: '8px 12px',
                      fontSize: '0.85rem'
                    }}
                  >
                    Suiv. →
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Refused Ads Section */}
        <div style={{marginBottom: '40px'}}>
          <h2 style={{margin: '0 0 20px 0', fontSize: '1.5rem', fontWeight: '700'}}>✕ Annonces Refusées</h2>
          {refusedAds.length === 0 ? (
            <div style={{
              background: 'white',
              borderRadius: '12px',
              padding: '40px',
              textAlign: 'center',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <p style={{fontSize: '1.2rem', color: 'var(--muted)'}}>✓ Aucune annonce refusée</p>
            </div>
          ) : (
            <div>
              <div style={{display: 'grid', gap: '16px'}}>
                {paginatedRefused.map(ad => (
                  <div 
                    key={ad.id} 
                    style={refusedCardStyle}
                    onMouseEnter={(e) => e.currentTarget.style.boxShadow = 'var(--shadow-lg)'}
                    onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'var(--shadow-md)'}
                  >
                    <div style={{display: 'flex', gap: '16px'}}>
                      {ad.image ? (
                        <div style={{
                          width: '140px',
                          height: '140px',
                          borderRadius: '12px',
                          overflow: 'hidden',
                          backgroundColor: '#eee',
                          flexShrink: 0,
                          boxShadow: 'var(--shadow-md)'
                        }}>
                          <img src={ad.image} alt={ad.titre} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                        </div>
                      ) : (
                        <div style={{
                          width: '140px',
                          height: '140px',
                          borderRadius: '12px',
                          backgroundColor: '#f0f0f0',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          fontSize: '2.5rem'
                        }}>
                          📷
                        </div>
                      )}
                      <div style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
                        <div>
                          <h3 style={{margin: '0 0 8px 0', fontSize: '1.1rem', fontWeight: '700'}}>{ad.titre}</h3>
                          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px', marginBottom: '12px'}}>
                            <div>
                              <p style={{margin: '0 0 4px 0', fontSize: '0.8rem', color: 'var(--muted)', fontWeight: '600'}}>Prix</p>
                              <p style={{margin: 0, fontWeight: '600', color: 'var(--primary)', fontSize: '1.1rem'}}>{ad.prix}€</p>
                            </div>
                            <div>
                              <p style={{margin: '0 0 4px 0', fontSize: '0.8rem', color: 'var(--muted)', fontWeight: '600'}}>Catégorie</p>
                              <p style={{margin: 0, fontWeight: '500'}}>{ad.categorieId}</p>
                            </div>
                            <div>
                              <p style={{margin: '0 0 4px 0', fontSize: '0.8rem', color: 'var(--muted)', fontWeight: '600'}}>Ville</p>
                              <p style={{margin: 0, fontWeight: '500'}}>📍 {ad.ville || 'N/A'}</p>
                            </div>
                          </div>
                          <p style={{margin: '8px 0 0 0', fontSize: '0.9rem', color: '#555', lineHeight: '1.4'}}>
                            {ad.description}
                          </p>
                          <p style={{margin: '8px 0 0 0', fontSize: '0.8rem', color: 'var(--muted)'}}>
                            👤 Par: {getUserName(ad.userId)}
                          </p>
                        </div>
                      </div>
                      <div style={{display: 'flex', gap: '10px', flexDirection: 'column'}}>
                        <button 
                          onClick={() => dispatch(updateEtat({id: ad.id, etat: 'acceptee'}))} 
                          className="btn-primary" 
                          style={{background: 'var(--accent)', padding: '10px 16px'}}
                        >
                          ✓ Accepter
                        </button>
                        <button 
                          onClick={() => {
                            if(confirm('Supprimer cette annonce définitivement ?')) {
                              dispatch(deleteAnnonce(ad.id));
                            }
                          }} 
                          className="btn-primary" 
                          style={{background: '#999', padding: '10px 16px'}}
                        >
                          🗑️ Supprimer
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {refusedPages > 1 && (
                <div style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: '10px',
                  marginTop: '20px',
                  paddingTop: '15px',
                  borderTop: '1px solid #eee'
                }}>
                  <button
                    onClick={() => setRefusedPage(Math.max(1, refusedPage - 1))}
                    disabled={refusedPage === 1}
                    className="btn-primary"
                    style={{
                      background: refusedPage === 1 ? '#ddd' : 'var(--primary)',
                      cursor: refusedPage === 1 ? 'not-allowed' : 'pointer',
                      padding: '8px 12px',
                      fontSize: '0.85rem'
                    }}
                  >
                    ← Préc.
                  </button>
                  {Array.from({length: refusedPages}, (_, i) => i + 1).map(page => (
                    <button
                      key={page}
                      onClick={() => setRefusedPage(page)}
                      className="btn-primary"
                      style={{
                        background: page === refusedPage ? 'var(--primary)' : 'white',
                        color: page === refusedPage ? 'white' : 'var(--primary)',
                        border: '2px solid var(--primary)',
                        padding: '6px 10px',
                        minWidth: '32px',
                        fontSize: '0.8rem',
                        fontWeight: page === refusedPage ? '700' : '500'
                      }}
                    >
                      {page}
                    </button>
                  ))}
                  <button
                    onClick={() => setRefusedPage(Math.min(refusedPages, refusedPage + 1))}
                    disabled={refusedPage === refusedPages}
                    className="btn-primary"
                    style={{
                      background: refusedPage === refusedPages ? '#ddd' : 'var(--primary)',
                      cursor: refusedPage === refusedPages ? 'not-allowed' : 'pointer',
                      padding: '8px 12px',
                      fontSize: '0.85rem'
                    }}
                  >
                    Suiv. →
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* User Management Section */}
        <div>
          <h2 style={{margin: '0 0 20px 0', fontSize: '1.5rem', fontWeight: '700'}}>👥 Gestion Utilisateurs</h2>
          {users.length === 0 ? (
            <div style={{
              background: 'white',
              borderRadius: '12px',
              padding: '40px',
              textAlign: 'center',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <p style={{fontSize: '1.2rem', color: 'var(--muted)'}}>Aucun utilisateur non-admin</p>
            </div>
          ) : (
            <div>
              <div style={{display: 'grid', gap: '12px'}}>
                {paginatedUsers.map(u => (
                  <div 
                    key={u.id} 
                    style={{
                      background: 'white',
                      borderRadius: '12px',
                      padding: '16px',
                      boxShadow: 'var(--shadow-sm)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      transition: 'all 0.3s ease',
                      border: '1px solid rgba(0, 0, 0, 0.05)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    <div>
                      <h4 style={{margin: '0 0 4px 0', fontSize: '1rem', fontWeight: '700'}}>
                        👤 {u.prenom} {u.nom}
                      </h4>
                      <p style={{margin: 0, fontSize: '0.85rem', color: 'var(--muted)'}}>✉️ {u.email}</p>
                      <p style={{margin: '6px 0 0 0', fontSize: '0.8rem', color: '#999'}}>
                        {getUserAds(u.id).length} annonce{getUserAds(u.id).length !== 1 ? 's' : ''}
                      </p>
                    </div>
                    <div style={{display: 'flex', gap: '10px'}}>
                      <button 
                        onClick={() => setSelectedUserId(selectedUserId === u.id ? null : u.id)} 
                        className="btn-primary" 
                        style={{background: 'var(--primary)', padding: '10px 16px'}}
                      >
                        {selectedUserId === u.id ? '▼ Masquer' : '▶ Voir'} annonces
                      </button>
                      <button 
                        onClick={() => handleBan(u.id)} 
                        className="btn-primary" 
                        style={{background: 'var(--danger)', padding: '10px 16px'}}
                      >
                        🚫 Bannir
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {usersPages > 1 && (
                <div style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: '10px',
                  marginTop: '20px',
                  paddingTop: '15px',
                  borderTop: '1px solid #eee'
                }}>
                  <button
                    onClick={() => setUsersPage(Math.max(1, usersPage - 1))}
                    disabled={usersPage === 1}
                    className="btn-primary"
                    style={{
                      background: usersPage === 1 ? '#ddd' : 'var(--primary)',
                      cursor: usersPage === 1 ? 'not-allowed' : 'pointer',
                      padding: '8px 12px',
                      fontSize: '0.85rem'
                    }}
                  >
                    ← Préc.
                  </button>
                  {Array.from({length: usersPages}, (_, i) => i + 1).map(page => (
                    <button
                      key={page}
                      onClick={() => setUsersPage(page)}
                      className="btn-primary"
                      style={{
                        background: page === usersPage ? 'var(--primary)' : 'white',
                        color: page === usersPage ? 'white' : 'var(--primary)',
                        border: '2px solid var(--primary)',
                        padding: '6px 10px',
                        minWidth: '32px',
                        fontSize: '0.8rem',
                        fontWeight: page === usersPage ? '700' : '500'
                      }}
                    >
                      {page}
                    </button>
                  ))}
                  <button
                    onClick={() => setUsersPage(Math.min(usersPages, usersPage + 1))}
                    disabled={usersPage === usersPages}
                    className="btn-primary"
                    style={{
                      background: usersPage === usersPages ? '#ddd' : 'var(--primary)',
                      cursor: usersPage === usersPages ? 'not-allowed' : 'pointer',
                      padding: '8px 12px',
                      fontSize: '0.85rem'
                    }}
                  >
                    Suiv. →
                  </button>
                </div>
              )}

              {selectedUserId && (
                <div style={{
                  marginTop: '30px',
                  padding: '24px',
                  background: 'white',
                  borderRadius: '12px',
                  border: '2px solid var(--primary)',
                  boxShadow: 'var(--shadow-md)'
                }}>
                  <h3 style={{marginTop: 0, marginBottom: '20px', fontSize: '1.3rem', fontWeight: '700'}}>
                    📦 Annonces de {getUserName(selectedUserId)}
                  </h3>
                  {getUserAds(selectedUserId).length === 0 ? (
                    <p style={{color: 'var(--muted)', textAlign: 'center', padding: '30px'}}>
                      Cet utilisateur n'a pas d'annonces.
                    </p>
                  ) : (
                    <div style={{display: 'grid', gap: '16px', marginBottom: '20px'}}>
                      {getUserAds(selectedUserId).map(ad => (
                        <div key={ad.id} style={{
                          background: '#f8f9fa',
                          padding: '16px',
                          borderRadius: '12px',
                          border: '1px solid #e0e0e0',
                          display: 'flex',
                          gap: '16px'
                        }}>
                          {ad.image ? (
                            <div style={{
                              width: '120px',
                              height: '120px',
                              borderRadius: '8px',
                              overflow: 'hidden',
                              backgroundColor: '#eee',
                              flexShrink: 0,
                              boxShadow: 'var(--shadow-sm)'
                            }}>
                              <img 
                                src={ad.image} 
                                alt={ad.titre}
                                style={{width: '100%', height: '100%', objectFit: 'cover'}}
                              />
                            </div>
                          ) : (
                            <div style={{
                              width: '120px',
                              height: '120px',
                              borderRadius: '8px',
                              backgroundColor: '#eee',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexShrink: 0,
                              fontSize: '2rem'
                            }}>
                              📷
                            </div>
                          )}
                          <div style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
                            <div>
                              <h4 style={{margin: '0 0 8px 0', fontSize: '1rem', fontWeight: '700'}}>{ad.titre}</h4>
                              <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px', marginBottom: '10px'}}>
                                <div>
                                  <p style={{margin: '0 0 4px 0', fontSize: '0.8rem', color: 'var(--muted)', fontWeight: '600'}}>Prix</p>
                                  <p style={{margin: 0, fontWeight: '600', color: 'var(--primary)'}}>{ad.prix}€</p>
                                </div>
                                <div>
                                  <p style={{margin: '0 0 4px 0', fontSize: '0.8rem', color: 'var(--muted)', fontWeight: '600'}}>Catégorie</p>
                                  <p style={{margin: 0, fontWeight: '500'}}>{ad.categorieId}</p>
                                </div>
                                <div>
                                  <p style={{margin: '0 0 4px 0', fontSize: '0.8rem', color: 'var(--muted)', fontWeight: '600'}}>État</p>
                                  <span style={{
                                    padding: '4px 10px',
                                    borderRadius: '6px',
                                    fontSize: '0.8rem',
                                    fontWeight: '600',
                                    backgroundColor: 
                                      ad.etat === 'acceptee' ? '#d4edda' :
                                      ad.etat === 'refusee' ? '#f8d7da' : '#fff3cd',
                                    color:
                                      ad.etat === 'acceptee' ? '#155724' :
                                      ad.etat === 'refusee' ? '#721c24' : '#856404'
                                  }}>
                                    {ad.etat === 'acceptee' ? '✓ Acceptée' : ad.etat === 'refusee' ? '✕ Refusée' : '⏳ En attente'}
                                  </span>
                                </div>
                              </div>
                              <p style={{margin: '8px 0 0 0', fontSize: '0.9rem', color: '#555', lineHeight: '1.4'}}>
                                {ad.description}
                              </p>
                              <p style={{margin: '6px 0 0 0', fontSize: '0.8rem', color: 'var(--muted)'}}>
                                📍 {ad.ville || 'Non spécifiée'} • 📅 {new Date(ad.datePoster).toLocaleDateString('fr-FR')}
                              </p>
                            </div>
                          </div>
                          <div style={{display: 'flex', flexDirection: 'column', gap: '6px'}}>
                            {ad.etat !== 'acceptee' && (
                              <button 
                                onClick={() => dispatch(updateEtat({id: ad.id, etat: 'acceptee'}))} 
                                className="btn-primary" 
                                style={{background: 'var(--accent)', padding: '8px 12px', fontSize: '0.85rem'}}
                              >
                                ✓ Accepter
                              </button>
                            )}
                            {ad.etat !== 'en attente' && (
                              <button 
                                onClick={() => dispatch(updateEtat({id: ad.id, etat: 'en attente'}))} 
                                className="btn-primary" 
                                style={{background: '#4a90e2', padding: '8px 12px', fontSize: '0.85rem'}}
                              >
                                ⏳ Attente
                              </button>
                            )}
                            {ad.etat !== 'refusee' && (
                              <button 
                                onClick={() => dispatch(updateEtat({id: ad.id, etat: 'refusee'}))} 
                                className="btn-primary" 
                                style={{background: '#f5a623', padding: '8px 12px', fontSize: '0.85rem'}}
                              >
                                ✕ Refuser
                              </button>
                            )}
                            <button 
                              onClick={() => {
                                if(confirm('Supprimer cette annonce définitivement ?')) {
                                  dispatch(deleteAnnonce(ad.id));
                                }
                              }} 
                              className="btn-primary" 
                              style={{background: '#d9534f', padding: '8px 12px', fontSize: '0.85rem'}}
                            >
                              🗑️ Suppr.
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  <button 
                    onClick={() => setSelectedUserId(null)}
                    className="btn-primary"
                    style={{background: '#6c757d', padding: '10px 20px'}}
                  >
                    ✕ Fermer
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
