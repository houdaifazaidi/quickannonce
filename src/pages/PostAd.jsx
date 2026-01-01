import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addAnnonce } from '../features/ads/adsSlice';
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

export default function PostAd() {
  const user = useSelector(state => state.auth.currentUser);
  const [form, setForm] = useState({ titre: '', description: '', prix: 0, categorieId: 'Informatique', image: null, ville: '' });
  const [imagePreview, setImagePreview] = useState(null);
  const [isCompressing, setIsCompressing] = useState(false);
  const [errors, setErrors] = useState({});
  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div style={{background: 'var(--bg)', minHeight: 'calc(100vh - 100px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px'}}>
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '60px 40px',
          textAlign: 'center',
          maxWidth: '400px',
          boxShadow: 'var(--shadow-md)',
          border: '1px solid rgba(0, 0, 0, 0.05)'
        }}>
          <div style={{fontSize: '3rem', marginBottom: '20px'}}>🔐</div>
          <h2 style={{margin: '0 0 10px 0'}}>Connexion requise</h2>
          <p style={{color: 'var(--muted)', marginBottom: '30px'}}>Connectez-vous pour publier une annonce</p>
          <button onClick={() => navigate('/connexion')} className="btn-primary" style={{background: 'var(--primary)', padding: '12px 32px'}}>
            Se connecter
          </button>
        </div>
      </div>
    );
  }

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setErrors({...errors, image: 'L\'image doit être inférieure à 5 MB'});
        return;
      }
      setIsCompressing(true);
      try {
        const compressed = await compressImage(file);
        setForm({ ...form, image: compressed });
        setImagePreview(compressed);
        setErrors({...errors, image: ''});
      } catch (error) {
        setErrors({...errors, image: 'Erreur lors de la compression de l\'image'});
      } finally {
        setIsCompressing(false);
      }
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!form.titre.trim()) newErrors.titre = 'Le titre est requis';
    if (!form.ville.trim()) newErrors.ville = 'La ville est requise';
    if (!form.prix || form.prix < 0) newErrors.prix = 'Le prix doit être valide';
    if (!form.description.trim()) newErrors.description = 'La description est requise';
    if (form.description.length < 10) newErrors.description = 'La description doit contenir au moins 10 caractères';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    dispatch(addAnnonce({ ...form, userId: user.id, datePoster: new Date().toISOString() }));
    alert("✓ Annonce envoyée pour validation !");
    navigate('/');
  };

  return (
    <div style={{background: 'var(--bg)', minHeight: 'calc(100vh - 100px)', padding: '40px 0'}}>
      <div className="container" style={{maxWidth: '650px'}}>
        {/* Header */}
        <div style={{marginBottom: '40px', textAlign: 'center'}}>
          <h1 style={{margin: '0 0 8px 0', fontSize: '2.2rem', fontWeight: '800'}}>📝 Déposer une annonce</h1>
          <p style={{color: 'var(--muted)', margin: 0}}>Partagez votre produit ou service avec notre communauté</p>
        </div>

        {/* Form Card */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '32px',
          boxShadow: 'var(--shadow-md)',
          border: '1px solid rgba(0, 0, 0, 0.05)'
        }}>
          <form onSubmit={handleSubmit}>
            {/* Title */}
            <div style={{marginBottom: '24px'}}>
              <label style={{display: 'block', marginBottom: '8px', fontWeight: '600', color: 'var(--text)'}}>
                ✓ Titre <span style={{color: 'var(--danger)'}}>*</span>
              </label>
              <input 
                className="input" 
                placeholder="Ex: iPhone 13 Pro 128GB Bleu"
                value={form.titre}
                onChange={e => {
                  setForm({...form, titre: e.target.value});
                  if (errors.titre) setErrors({...errors, titre: ''});
                }}
                style={{borderColor: errors.titre ? 'var(--danger)' : ''}}
              />
              {errors.titre && <p style={{color: 'var(--danger)', fontSize: '0.85rem', margin: '6px 0 0 0'}}>{errors.titre}</p>}
            </div>

            {/* City and Category Row */}
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px'}}>
              <div>
                <label style={{display: 'block', marginBottom: '8px', fontWeight: '600', color: 'var(--text)'}}>
                  📍 Ville <span style={{color: 'var(--danger)'}}>*</span>
                </label>
                <input 
                  className="input" 
                  placeholder="Ex: Paris"
                  value={form.ville}
                  onChange={e => {
                    setForm({...form, ville: e.target.value});
                    if (errors.ville) setErrors({...errors, ville: ''});
                  }}
                  style={{borderColor: errors.ville ? 'var(--danger)' : ''}}
                />
                {errors.ville && <p style={{color: 'var(--danger)', fontSize: '0.85rem', margin: '6px 0 0 0'}}>{errors.ville}</p>}
              </div>

              <div>
                <label style={{display: 'block', marginBottom: '8px', fontWeight: '600', color: 'var(--text)'}}>
                  📁 Catégorie <span style={{color: 'var(--danger)'}}>*</span>
                </label>
                <select 
                  className="input" 
                  value={form.categorieId}
                  onChange={e => setForm({...form, categorieId: e.target.value})}
                >
                  <option value="Informatique">💻 Informatique</option>
                  <option value="Immobilier">🏠 Immobilier</option>
                  <option value="Véhicules">🚗 Véhicules</option>
                </select>
              </div>
            </div>

            {/* Price */}
            <div style={{marginBottom: '24px'}}>
              <label style={{display: 'block', marginBottom: '8px', fontWeight: '600', color: 'var(--text)'}}>
                💰 Prix (€) <span style={{color: 'var(--danger)'}}>*</span>
              </label>
              <input 
                type="number" 
                className="input" 
                placeholder="0"
                min="0"
                value={form.prix}
                onChange={e => {
                  setForm({...form, prix: Number(e.target.value)});
                  if (errors.prix) setErrors({...errors, prix: ''});
                }}
                style={{borderColor: errors.prix ? 'var(--danger)' : ''}}
              />
              {errors.prix && <p style={{color: 'var(--danger)', fontSize: '0.85rem', margin: '6px 0 0 0'}}>{errors.prix}</p>}
            </div>

            {/* Image */}
            <div style={{marginBottom: '24px'}}>
              <label style={{display: 'block', marginBottom: '8px', fontWeight: '600', color: 'var(--text)'}}>
                🖼️ Image (optionnel)
              </label>
              <div style={{
                border: '2px dashed #ddd',
                borderRadius: '12px',
                padding: '20px',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                backgroundColor: '#fafafa'
              }}
              onDragOver={e => {
                e.preventDefault();
                e.currentTarget.style.borderColor = 'var(--primary)';
                e.currentTarget.style.backgroundColor = 'rgba(0, 102, 255, 0.05)';
              }}
              onDragLeave={e => {
                e.currentTarget.style.borderColor = '#ddd';
                e.currentTarget.style.backgroundColor = '#fafafa';
              }}
              onDrop={e => {
                e.preventDefault();
                e.currentTarget.style.borderColor = '#ddd';
                e.currentTarget.style.backgroundColor = '#fafafa';
                const file = e.dataTransfer.files[0];
                if (file) handleImageChange({target: {files: [file]}});
              }}
              >
                <input 
                  type="file" 
                  className="input" 
                  accept="image/*" 
                  onChange={handleImageChange}
                  disabled={isCompressing}
                  style={{display: 'none'}}
                  id="file-input"
                />
                <label htmlFor="file-input" style={{cursor: 'pointer', display: 'block'}}>
                  <div style={{fontSize: '2rem', marginBottom: '10px'}}>📸</div>
                  <p style={{margin: '0 0 6px 0', fontWeight: '600', color: 'var(--text)'}}>Glissez-déposez une image ou cliquez</p>
                  <p style={{margin: 0, fontSize: '0.85rem', color: 'var(--muted)'}}>JPG, PNG (max 5 MB)</p>
                </label>
              </div>
              {isCompressing && (
                <p style={{color: 'var(--primary)', fontSize: '0.9rem', marginTop: '10px', fontWeight: '600'}}>⏳ Compression en cours...</p>
              )}
              {errors.image && <p style={{color: 'var(--danger)', fontSize: '0.85rem', margin: '10px 0 0 0'}}>{errors.image}</p>}
              {imagePreview && (
                <div style={{marginTop: '16px'}}>
                  <p style={{fontSize: '0.85rem', color: 'var(--muted)', marginBottom: '8px'}}>Aperçu:</p>
                  <img 
                    src={imagePreview} 
                    alt="Preview" 
                    style={{
                      maxWidth: '100%',
                      maxHeight: '250px',
                      borderRadius: '12px',
                      boxShadow: 'var(--shadow-md)',
                      border: '1px solid #eee'
                    }} 
                  />
                </div>
              )}
            </div>

            {/* Description */}
            <div style={{marginBottom: '28px'}}>
              <label style={{display: 'block', marginBottom: '8px', fontWeight: '600', color: 'var(--text)'}}>
                📝 Description <span style={{color: 'var(--danger)'}}>*</span>
              </label>
              <textarea 
                className="input" 
                placeholder="Décrivez votre produit/service en détail... (minimum 10 caractères)"
                value={form.description}
                onChange={e => {
                  setForm({...form, description: e.target.value});
                  if (errors.description) setErrors({...errors, description: ''});
                }}
                style={{
                  borderColor: errors.description ? 'var(--danger)' : '',
                  height: '130px',
                  resize: 'vertical'
                }}
              ></textarea>
              <div style={{display: 'flex', justifyContent: 'space-between', marginTop: '6px'}}>
                <div>
                  {errors.description && <p style={{color: 'var(--danger)', fontSize: '0.85rem', margin: 0}}>{errors.description}</p>}
                </div>
                <p style={{margin: 0, fontSize: '0.8rem', color: 'var(--muted)'}}>
                  {form.description.length} / 10+ caractères
                </p>
              </div>
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              className="btn-primary"
              style={{
                background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
                padding: '14px 32px',
                width: '100%',
                fontSize: '1rem',
                fontWeight: '700',
                letterSpacing: '0.5px'
              }}
            >
              🚀 Publier l'annonce
            </button>

            {/* Helper Text */}
            <p style={{
              margin: '20px 0 0 0',
              fontSize: '0.85rem',
              color: 'var(--muted)',
              textAlign: 'center',
              lineHeight: '1.5'
            }}>
              Votre annonce sera modérée avant d'être visible.<br />
              Les champs marqués de <span style={{color: 'var(--danger)'}}>*</span> sont obligatoires.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}