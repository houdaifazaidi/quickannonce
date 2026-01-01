import { Link } from 'react-router-dom';

export default function AdCard({ ad }) {
  return (
    <Link to={`/annonce/${ad.id}`} style={{textDecoration: 'none', color: 'inherit'}}>
      <div className="card">
        <div className="card-img" style={{height: '180px', background: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
          {ad.image ? (
            <img 
              src={ad.image} 
              alt={ad.titre}
              style={{width: '100%', height: '100%', objectFit: 'cover'}}
            />
          ) : (
            <span style={{fontSize: '3rem'}}>📷</span>
          )}
        </div>
        <div className="card-body" style={{padding: '16px'}}>
          <div style={{color: 'var(--primary)', fontWeight: 'bold', fontSize: '1.2rem'}}>{ad.prix} €</div>
          <h3 style={{margin: '8px 0', fontSize: '1.1rem'}}>{ad.titre}</h3>
          <p style={{color: 'var(--muted)', fontSize: '0.9rem'}}>{ad.ville || 'France'}</p>
        </div>
      </div>
    </Link>
  );
}