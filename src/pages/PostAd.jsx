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
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      setIsCompressing(true);
      try {
        const compressed = await compressImage(file);
        setForm({ ...form, image: compressed });
        setImagePreview(compressed);
      } catch (error) {
        alert('Erreur lors de la compression de l\'image');
      } finally {
        setIsCompressing(false);
      }
    }
  };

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
          <label>Ville</label>
          <input className="input" placeholder="Ex: Paris" required onChange={e => setForm({...form, ville: e.target.value})} />
          <label>Prix (€)</label>
          <input type="number" className="input" required onChange={e => setForm({...form, prix: Number(e.target.value)})} />
          <label>Catégorie</label>
          <select className="input" onChange={e => setForm({...form, categorieId: e.target.value})}>
            <option value="Informatique">Informatique</option>
            <option value="Immobilier">Immobilier</option>
            <option value="Véhicules">Véhicules</option>
          </select>
          <label>Image</label>
          <input type="file" className="input" accept="image/*" onChange={handleImageChange} disabled={isCompressing} />
          {isCompressing && <p style={{color: 'var(--muted)', fontSize: '0.9rem'}}>Compression en cours...</p>}
          {imagePreview && (
            <div style={{marginTop: '15px', maxHeight: '200px', overflow: 'hidden'}}>
              <img src={imagePreview} alt="Preview" style={{maxWidth: '100%', maxHeight: '200px', borderRadius: '4px'}} />
            </div>
          )}
          <label>Description</label>
          <textarea className="input" style={{height: '100px'}} required onChange={e => setForm({...form, description: e.target.value})}></textarea>
          <button type="submit" className="btn-primary">Publier</button>
        </form>
      </div>
    </div>
  );
}