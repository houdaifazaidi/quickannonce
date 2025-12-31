import { useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function AdDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const ad = useSelector(state => state.ads.items.find(a => a.id === id));

  if (!ad) return <div className="container">Annonce introuvable.</div>;

  return (
    <div className="container" style={{padding: '40px 0'}}>
      <button onClick={() => navigate(-1)} className="btn-ghost" style={{marginBottom: '20px'}}>← Retour</button>
      <div className="card" style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', padding: '30px', background: 'white'}}>
        <div style={{background: '#f1f5f9', borderRadius: '12px', height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem'}}>
          📷
        </div>
        <div>
          <span style={{background: '#eef2ff', color: 'var(--primary)', padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold'}}>
            {ad.categorieId}
          </span>
          <h1 style={{margin: '15px 0'}}>{ad.titre}</h1>
          <div style={{fontSize: '2rem', fontWeight: '800', color: 'var(--primary)', marginBottom: '20px'}}>{ad.prix} €</div>
          
          <div style={{borderTop: '1px solid var(--border)', paddingTop: '20px'}}>
            <h3>Description</h3>
            <p style={{color: 'var(--muted)', lineHeight: '1.6'}}>{ad.description}</p>
          </div>

          <div style={{marginTop: '30px', padding: '20px', background: '#f8fafc', borderRadius: '12px'}}>
            <p>Vendu par : <b>Utilisateur #{ad.userId}</b></p>
            <button className="btn-primary">Contacter le vendeur</button>
          </div>
        </div>
      </div>
    </div>
  );
}