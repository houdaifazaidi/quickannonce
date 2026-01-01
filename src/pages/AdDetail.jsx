import { useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function AdDetail() {
  const { id } = useParams();
  const ad = useSelector(state => state.ads.items.find(a => a.id === id));
  const navigate = useNavigate();

  if (!ad) return <div className="container">Annonce introuvable.</div>;

  return (
    <div className="container" style={{padding: '40px 0'}}>
      <button onClick={() => navigate(-1)} className="btn-ghost" style={{marginBottom: '20px', width: 'auto'}}>← Retour</button>
      <div className="card" style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', padding: '40px', background: 'white'}}>
        <div style={{background: '#f1f5f9', borderRadius: '15px', height: '400px', display: 'grid', placeItems: 'center', fontSize: '4rem', overflow: 'hidden'}}>
          {ad.image ? (
            <img src={ad.image} alt={ad.titre} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
          ) : (
            <span>📷</span>
          )}
        </div>
        <div>
          <h1 style={{fontSize: '2.5rem', marginBottom: '10px'}}>{ad.titre}</h1>
          <div style={{fontSize: '2rem', color: 'var(--primary)', fontWeight: '800', marginBottom: '20px'}}>{ad.prix} €</div>
          <div style={{marginBottom: '20px', padding: '10px', background: '#f8fafc', borderRadius: '8px'}}>
             <b>Catégorie:</b> {ad.categorieId} | <b>Ville:</b> {ad.ville || 'Non spécifiée'}
          </div>
          <h3>Description</h3>
          <p style={{lineHeight: '1.6', color: '#4b5563'}}>{ad.description}</p>
          <button className="btn-primary" style={{marginTop: '30px'}}>Contacter le vendeur</button>
        </div>
      </div>
    </div>
  );
}