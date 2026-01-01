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

  if (!user) {
    return (
      <div className="container" style={{padding: '40px 0', textAlign: 'center'}}>
        <p>Vous devez être connecté pour accéder à cette page.</p>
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

  return (
    <div className="container" style={{padding: '40px 0'}}>
      <h2>Mes annonces</h2>
      
      {userAds.length === 0 ? (
        <p style={{marginTop: '20px', color: 'var(--muted)'}}>Vous n'avez pas encore créé d'annonce.</p>
      ) : (
        <div style={{marginTop: '20px'}}>
          {userAds.map(ad => (
            <div key={ad.id} style={{
              border: '1px solid #eee', 
              borderRadius: '8px',
              padding: '20px', 
              marginBottom: '20px',
              backgroundColor: '#fff'
            }}>
              {editingId === ad.id ? (
                // Edit mode
                <div>
                  <h3>Modifier l'annonce</h3>
                  <div style={{marginTop: '15px'}}>
                    <label>Titre</label>
                    <input 
                      className="input" 
                      value={editForm.titre} 
                      onChange={e => setEditForm({...editForm, titre: e.target.value})}
                    />
                    <label>Ville</label>
                    <input 
                      className="input" 
                      placeholder="Ex: Paris"
                      value={editForm.ville}
                      onChange={e => setEditForm({...editForm, ville: e.target.value})}
                    />
                    <label>Prix (€)</label>
                    <input 
                      type="number" 
                      className="input" 
                      value={editForm.prix}
                      onChange={e => setEditForm({...editForm, prix: Number(e.target.value)})}
                    />
                    <label>Catégorie</label>
                    <select 
                      className="input" 
                      value={editForm.categorieId}
                      onChange={e => setEditForm({...editForm, categorieId: e.target.value})}
                    >
                      <option value="Informatique">Informatique</option>
                      <option value="Immobilier">Immobilier</option>
                      <option value="Véhicules">Véhicules</option>
                    </select>
                    <label>Image</label>
                    <input 
                      type="file" 
                      className="input" 
                      accept="image/*" 
                      onChange={handleImageChange}
                      disabled={isCompressing}
                    />
                    {isCompressing && <p style={{color: 'var(--muted)', fontSize: '0.9rem'}}>Compression en cours...</p>}
                    {imagePreview && (
                      <div style={{marginTop: '15px', maxHeight: '150px', overflow: 'hidden'}}>
                        <img src={imagePreview} alt="Preview" style={{maxWidth: '100%', maxHeight: '150px', borderRadius: '4px'}} />
                      </div>
                    )}
                    <label>Description</label>
                    <textarea 
                      className="input" 
                      style={{height: '100px'}}
                      value={editForm.description}
                      onChange={e => setEditForm({...editForm, description: e.target.value})}
                    ></textarea>
                    <div style={{marginTop: '15px', display: 'flex', gap: '10px'}}>
                      <button 
                        onClick={() => handleSaveEdit(ad.id)} 
                        className="btn-primary"
                        style={{background: 'var(--accent)'}}
                      >
                        Enregistrer
                      </button>
                      <button 
                        onClick={() => setEditingId(null)} 
                        className="btn-ghost"
                      >
                        Annuler
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                // View mode
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: '20px'}}>
                  <div style={{flex: 1}}>
                    <h3 style={{margin: '0 0 8px 0'}}>{ad.titre}</h3>
                    <p style={{margin: '4px 0', color: 'var(--muted)', fontSize: '0.9rem'}}>
                      Catégorie: {ad.categorieId}
                    </p>
                    <p style={{margin: '4px 0', color: 'var(--muted)', fontSize: '0.9rem'}}>
                      Ville: {ad.ville || 'Non spécifiée'}
                    </p>
                    <p style={{margin: '4px 0', fontSize: '1.1rem', fontWeight: 'bold', color: 'var(--primary)'}}>
                      {ad.prix} €
                    </p>
                    <p style={{margin: '4px 0', color: 'var(--muted)', fontSize: '0.9rem'}}>
                      État: <span style={{
                        padding: '2px 8px',
                        borderRadius: '4px',
                        backgroundColor: 
                          ad.etat === 'acceptee' ? '#d4edda' :
                          ad.etat === 'refusee' ? '#f8d7da' : '#fff3cd',
                        color:
                          ad.etat === 'acceptee' ? '#155724' :
                          ad.etat === 'refusee' ? '#721c24' : '#856404'
                      }}>{ad.etat}</span>
                    </p>
                    <p style={{margin: '8px 0', color: '#666', fontSize: '0.9rem'}}>
                      {ad.description}
                    </p>
                  </div>
                  {ad.image && (
                    <div style={{
                      width: '150px',
                      height: '150px',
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
                  <div style={{display: 'flex', flexDirection: 'column', gap: '8px'}}>
                    <button 
                      onClick={() => handleEdit(ad)} 
                      className="btn-primary"
                      style={{background: 'var(--accent)', width: '100px'}}
                    >
                      Modifier
                    </button>
                    <button 
                      onClick={() => handleDelete(ad.id)} 
                      className="btn-primary"
                      style={{background: 'var(--danger)', width: '100px'}}
                    >
                      Supprimer
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
