import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { deleteAnnonce, updateAnnonce } from '../features/ads/adsSlice';
import { useNavigate } from 'react-router-dom';

// Compress image to Base64 with quality reduction
const compressImage = (file) => {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        // Resize to max 800px width
        let width = img.width;
        let height = img.height;
        if (width > 800) {
          height = (800 * height) / width;
          width = 800;
        }
        
        canvas.width = width;
        canvas.height = height;
        ctx.drawImage(img, 0, 0, width, height);
        
        // Compress with quality reduction
        resolve(canvas.toDataURL('image/jpeg', 0.7));
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
};

export default function UserAds() {
  const user = useSelector(state => state.auth.currentUser);
  const userAds = useSelector(state => state.ads.items.filter(a => a.userId === user?.id));
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ titre: '', description: '', prix: 0, categorieId: '', image: null });
  const [imagePreview, setImagePreview] = useState(null);
  const [isCompressing, setIsCompressing] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  if (!user) {
    return (
      <div className="container" style={{padding: '60px 20px', textAlign: 'center', minHeight: 'calc(100vh - 100px)'}}>
        <div style={{fontSize: '3rem', marginBottom: '20px'}}>🔒</div>
        <h2 style={{marginBottom: '10px'}}>Accès non autorisé</h2>
        <p style={{color: 'var(--muted)', marginBottom: '30px'}}>Vous devez être connecté pour accéder à cette page.</p>
        <button onClick={() => navigate('/connexion')} className="btn-primary" style={{background: 'var(--primary)'}}>
          Se connecter
        </button>
      </div>
    );
  }

  const handleEdit = (ad) => {
    setEditingId(ad.id);
    setEditForm({
      titre: ad.titre,
      description: ad.description,
      prix: ad.prix,
      categorieId: ad.categorieId,
      image: ad.image,
      ville: ad.ville
    });
    setImagePreview(ad.image);
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      setIsCompressing(true);
      try {
        const compressed = await compressImage(file);
        setEditForm({ ...editForm, image: compressed });
        setImagePreview(compressed);
      } catch (error) {
        alert('Erreur lors de la compression de l\'image');
      } finally {
        setIsCompressing(false);
      }
    }
  };

  const handleSaveEdit = (adId) => {
    dispatch(updateAnnonce({ 
      id: adId, 
      ...editForm 
    }));
    setEditingId(null);
    alert('Annonce mise à jour et remise en attente d\'approbation!');
  };

  const handleDelete = (id) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette annonce ?')) {
      dispatch(deleteAnnonce(id));
      alert('Annonce supprimée!');
    }
  };

  // Pagination
  const totalPages = Math.ceil(userAds.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedAds = userAds.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div style={{background: 'var(--bg)', minHeight: 'calc(100vh - 100px)', padding: '40px 0'}}>
      <div className="container">
        {/* Header Section */}
        <div style={{marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <div>
            <h1 style={{margin: '0 0 8px 0', fontSize: '2.2rem', fontWeight: '800'}}>Mes annonces</h1>
            <p style={{color: 'var(--muted)', margin: 0}}>Gérez vos annonces publiées</p>
          </div>
          <button 
            onClick={() => navigate('/publier')} 
            className="btn-primary" 
            style={{background: 'var(--primary)', padding: '12px 24px'}}
          >
            ➕ Nouvelle annonce
          </button>
        </div>
        
        {/* Stats Bar */}
        {userAds.length > 0 && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '15px',
            marginBottom: '40px'
          }}>
            <div style={{background: 'white', padding: '15px', borderRadius: '8px', textAlign: 'center', boxShadow: 'var(--shadow-sm)'}}>
              <div style={{fontSize: '1.8rem', fontWeight: '800', color: 'var(--primary)'}}>{userAds.length}</div>
              <p style={{margin: 0, fontSize: '0.85rem', color: 'var(--muted)'}}>Total</p>
            </div>
            <div style={{background: 'white', padding: '15px', borderRadius: '8px', textAlign: 'center', boxShadow: 'var(--shadow-sm)'}}>
              <div style={{fontSize: '1.8rem', fontWeight: '800', color: 'var(--accent)'}}>{userAds.filter(a => a.etat === 'acceptee').length}</div>
              <p style={{margin: 0, fontSize: '0.85rem', color: 'var(--muted)'}}>Acceptées</p>
            </div>
            <div style={{background: 'white', padding: '15px', borderRadius: '8px', textAlign: 'center', boxShadow: 'var(--shadow-sm)'}}>
              <div style={{fontSize: '1.8rem', fontWeight: '800', color: '#f39c12'}}>{userAds.filter(a => a.etat === 'en attente').length}</div>
              <p style={{margin: 0, fontSize: '0.85rem', color: 'var(--muted)'}}>En attente</p>
            </div>
            <div style={{background: 'white', padding: '15px', borderRadius: '8px', textAlign: 'center', boxShadow: 'var(--shadow-sm)'}}>
              <div style={{fontSize: '1.8rem', fontWeight: '800', color: 'var(--danger)'}}>{userAds.filter(a => a.etat === 'refusee').length}</div>
              <p style={{margin: 0, fontSize: '0.85rem', color: 'var(--muted)'}}>Refusées</p>
            </div>
          </div>
        )}
        
        {/* Ads List */}
        {userAds.length === 0 ? (
          <div style={{
            background: 'white',
            borderRadius: '12px',
            padding: '60px 30px',
            textAlign: 'center',
            boxShadow: 'var(--shadow-sm)',
            marginTop: '20px'
          }}>
            <div style={{fontSize: '3rem', marginBottom: '16px'}}>📭</div>
            <h3 style={{margin: '0 0 10px 0'}}>Aucune annonce publiée</h3>
            <p style={{color: 'var(--muted)', marginBottom: '30px'}}>Commencez par créer votre première annonce!</p>
            <button 
              onClick={() => navigate('/poster-annonce')} 
              className="btn-primary" 
              style={{background: 'var(--primary)'}}
            >
              Créer une annonce
            </button>
          </div>
        ) : (
          <>
          <div style={{display: 'grid', gap: '20px'}}>
            {paginatedAds.map(ad => (
            <div key={ad.id} style={{
              background: 'white',
              borderRadius: '12px',
              padding: '24px',
              boxShadow: 'var(--shadow-md)',
              transition: 'all 0.3s ease',
              border: '1px solid rgba(0, 0, 0, 0.05)'
            }}
            onMouseEnter={e => e.currentTarget.style.boxShadow = 'var(--shadow-lg)'}
            onMouseLeave={e => e.currentTarget.style.boxShadow = 'var(--shadow-md)'}
            >
              {editingId === ad.id ? (
                // Edit mode
                <div>
                  <h3 style={{margin: '0 0 20px 0', color: 'var(--primary)'}}>✏️ Modifier l'annonce</h3>
                  <div style={{display: 'grid', gap: '16px'}}>
                    <div>
                      <label style={{display: 'block', fontWeight: '600', marginBottom: '6px', color: 'var(--text)'}}>Titre</label>
                      <input 
                        className="input" 
                        value={editForm.titre} 
                        onChange={e => setEditForm({...editForm, titre: e.target.value})}
                        placeholder="Titre de votre annonce"
                      />
                    </div>
                    <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px'}}>
                      <div>
                        <label style={{display: 'block', fontWeight: '600', marginBottom: '6px', color: 'var(--text)'}}>Ville</label>
                        <input 
                          className="input" 
                          placeholder="Ex: Paris"
                          value={editForm.ville}
                          onChange={e => setEditForm({...editForm, ville: e.target.value})}
                        />
                      </div>
                      <div>
                        <label style={{display: 'block', fontWeight: '600', marginBottom: '6px', color: 'var(--text)'}}>Prix (€)</label>
                        <input 
                          type="number" 
                          className="input" 
                          value={editForm.prix}
                          onChange={e => setEditForm({...editForm, prix: Number(e.target.value)})}
                        />
                      </div>
                    </div>
                    <div>
                      <label style={{display: 'block', fontWeight: '600', marginBottom: '6px', color: 'var(--text)'}}>Catégorie</label>
                      <select 
                        className="input" 
                        value={editForm.categorieId}
                        onChange={e => setEditForm({...editForm, categorieId: e.target.value})}
                      >
                        <option value="">Sélectionner une catégorie</option>
                        <option value="Informatique">Informatique</option>
                        <option value="Immobilier">Immobilier</option>
                        <option value="Véhicules">Véhicules</option>
                      </select>
                    </div>
                    <div>
                      <label style={{display: 'block', fontWeight: '600', marginBottom: '6px', color: 'var(--text)'}}>Image</label>
                      <input 
                        type="file" 
                        className="input" 
                        accept="image/*" 
                        onChange={handleImageChange}
                        disabled={isCompressing}
                      />
                      {isCompressing && <p style={{color: 'var(--primary)', fontSize: '0.9rem', marginTop: '8px'}}>⏳ Compression en cours...</p>}
                    </div>
                    {imagePreview && (
                      <div style={{marginTop: '8px'}}>
                        <p style={{fontSize: '0.85rem', color: 'var(--muted)', marginBottom: '8px'}}>Aperçu:</p>
                        <img src={imagePreview} alt="Preview" style={{maxWidth: '100%', maxHeight: '200px', borderRadius: '8px', boxShadow: 'var(--shadow-md)'}} />
                      </div>
                    )}
                    <div>
                      <label style={{display: 'block', fontWeight: '600', marginBottom: '6px', color: 'var(--text)'}}>Description</label>
                      <textarea 
                        className="input" 
                        style={{height: '120px', resize: 'vertical'}}
                        value={editForm.description}
                        onChange={e => setEditForm({...editForm, description: e.target.value})}
                        placeholder="Décrivez votre annonce en détail..."
                      ></textarea>
                    </div>
                    <div style={{display: 'flex', gap: '12px', marginTop: '20px', borderTop: '1px solid #eee', paddingTop: '20px'}}>
                      <button 
                        onClick={() => handleSaveEdit(ad.id)} 
                        className="btn-primary"
                        style={{background: 'var(--accent)', flex: 1}}
                      >
                        ✓ Enregistrer
                      </button>
                      <button 
                        onClick={() => setEditingId(null)} 
                        className="btn-primary"
                        style={{background: '#6c757d', flex: 1}}
                      >
                        ✕ Annuler
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                // View mode
                <div style={{display: 'flex', gap: '20px'}}>
                  {/* Image */}
                  {ad.image ? (
                    <div style={{
                      width: '180px',
                      height: '180px',
                      borderRadius: '12px',
                      overflow: 'hidden',
                      backgroundColor: '#eee',
                      flexShrink: 0,
                      boxShadow: 'var(--shadow-md)'
                    }}>
                      <img 
                        src={ad.image} 
                        alt={ad.titre}
                        style={{width: '100%', height: '100%', objectFit: 'cover'}}
                      />
                    </div>
                  ) : (
                    <div style={{
                      width: '180px',
                      height: '180px',
                      borderRadius: '12px',
                      backgroundColor: '#f0f0f0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      fontSize: '3rem'
                    }}>
                      📷
                    </div>
                  )}
                  
                  {/* Content */}
                  <div style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
                    <div>
                      <div style={{display: 'flex', alignItems: 'start', justifyContent: 'space-between', gap: '12px', marginBottom: '12px'}}>
                        <h3 style={{margin: 0, fontSize: '1.3rem', fontWeight: '700', color: 'var(--text)', flex: 1}}>
                          {ad.titre}
                        </h3>
                        <span style={{
                          padding: '6px 14px',
                          borderRadius: '6px',
                          fontSize: '0.8rem',
                          fontWeight: '600',
                          whiteSpace: 'nowrap',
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

                      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px', marginBottom: '16px'}}>
                        <div>
                          <p style={{margin: '0 0 4px 0', color: 'var(--muted)', fontSize: '0.85rem', fontWeight: '600'}}>Catégorie</p>
                          <p style={{margin: 0, fontWeight: '500'}}>{ad.categorieId}</p>
                        </div>
                        <div>
                          <p style={{margin: '0 0 4px 0', color: 'var(--muted)', fontSize: '0.85rem', fontWeight: '600'}}>Ville</p>
                          <p style={{margin: 0, fontWeight: '500'}}>📍 {ad.ville || 'Non spécifiée'}</p>
                        </div>
                        <div>
                          <p style={{margin: '0 0 4px 0', color: 'var(--muted)', fontSize: '0.85rem', fontWeight: '600'}}>Prix</p>
                          <p style={{margin: 0, fontSize: '1.2rem', fontWeight: '700', color: 'var(--primary)'}}>
                            {ad.prix} €
                          </p>
                        </div>
                      </div>

                      <p style={{margin: '0', color: '#555', fontSize: '0.95rem', lineHeight: '1.5', marginBottom: '8px'}}>
                        {ad.description}
                      </p>
                      <p style={{margin: 0, fontSize: '0.8rem', color: 'var(--muted)'}}>
                        📅 {new Date(ad.datePoster).toLocaleDateString('fr-FR')}
                      </p>
                    </div>

                    {/* Action Buttons */}
                    <div style={{display: 'flex', gap: '10px', marginTop: '20px', borderTop: '1px solid #eee', paddingTop: '16px'}}>
                      <button 
                        onClick={() => handleEdit(ad)} 
                        className="btn-primary"
                        style={{background: 'var(--accent)', flex: 1}}
                      >
                        ✏️ Modifier
                      </button>
                      <button 
                        onClick={() => handleDelete(ad.id)} 
                        className="btn-primary"
                        style={{background: 'var(--danger)', flex: 1}}
                      >
                        🗑️ Supprimer
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '12px',
            marginTop: '30px',
            paddingTop: '20px',
            borderTop: '1px solid #eee'
          }}>
            <button
              onClick={() => {
                setCurrentPage(Math.max(1, currentPage - 1));
                window.scrollTo({top: 0, behavior: 'smooth'});
              }}
              disabled={currentPage === 1}
              className="btn-primary"
              style={{
                background: currentPage === 1 ? '#ddd' : 'var(--primary)',
                cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                padding: '10px 16px'
              }}
            >
              ← Précédent
            </button>

            <div style={{
              display: 'flex',
              gap: '6px',
              alignItems: 'center'
            }}>
              {Array.from({length: totalPages}, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  onClick={() => {
                    setCurrentPage(page);
                    window.scrollTo({top: 0, behavior: 'smooth'});
                  }}
                  className="btn-primary"
                  style={{
                    background: page === currentPage ? 'var(--primary)' : 'white',
                    color: page === currentPage ? 'white' : 'var(--primary)',
                    border: '2px solid var(--primary)',
                    padding: '8px 12px',
                    minWidth: '36px',
                    fontWeight: page === currentPage ? '700' : '500'
                  }}
                >
                  {page}
                </button>
              ))}
            </div>

            <button
              onClick={() => {
                setCurrentPage(Math.min(totalPages, currentPage + 1));
                window.scrollTo({top: 0, behavior: 'smooth'});
              }}
              disabled={currentPage === totalPages}
              className="btn-primary"
              style={{
                background: currentPage === totalPages ? '#ddd' : 'var(--primary)',
                cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                padding: '10px 16px'
              }}
            >
              Suivant →
            </button>

            <span style={{
              marginLeft: '12px',
              fontSize: '0.9rem',
              color: 'var(--muted)',
              fontWeight: '500'
            }}>
              Page {currentPage} sur {totalPages}
            </span>
          </div>
        )}
        </>
        )}
      </div>
    </div>
  );
}
