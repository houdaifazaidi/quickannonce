import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { selectAcceptedAds } from '../features/ads/adsSlice';
import AdCard from '../components/AdCard';

export default function Home() {
  const ads = useSelector(selectAcceptedAds);
  const navigate = useNavigate();
  const user = useSelector(state => state.auth.currentUser);

  // Get unique categories from ads
  const categories = [
    { name: 'Informatique', icon: '💻', count: ads.filter(a => a.categorieId === 'Informatique').length },
    { name: 'Immobilier', icon: '🏠', count: ads.filter(a => a.categorieId === 'Immobilier').length },
    { name: 'Véhicules', icon: '🚗', count: ads.filter(a => a.categorieId === 'Véhicules').length },
  ];

  // Get latest ads (first 6)
  const latestAds = [...ads].sort((a, b) => new Date(b.datePoster) - new Date(a.datePoster)).slice(0, 6);

  return (
    <div style={{background: 'var(--bg)'}}>
      {/* Hero Section */}
      <div style={{
        background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
        color: 'white',
        padding: '80px 0',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{position: 'absolute', top: 0, right: 0, width: '400px', height: '400px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '50%', transform: 'translate(100px, -100px)'}}></div>
        <div style={{position: 'absolute', bottom: 0, left: 0, width: '300px', height: '300px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '50%', transform: 'translate(-100px, 100px)'}}></div>
        
        <div className="container" style={{position: 'relative', zIndex: 1}}>
          <h1 style={{fontSize: '3rem', marginBottom: '20px', fontWeight: '800', letterSpacing: '-1px'}}>
            Trouvez ce que vous cherchez
          </h1>
          <p style={{fontSize: '1.3rem', marginBottom: '40px', opacity: 0.95, fontWeight: '300', color: 'white'}}>
            Des milliers d'annonces à découvrir. Achetez, vendez et échangez facilement.
          </p>
          
          <div style={{display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap'}}>
            <button 
              onClick={() => navigate('/recherche')}
              className="btn-primary"
              style={{padding: '14px 40px', fontSize: '1rem', background: 'white', color: 'var(--primary)', fontWeight: '700'}}
            >
              Commencer à chercher
            </button>
            {!user && (
              <button 
                onClick={() => navigate('/inscription')}
                style={{
                  padding: '14px 40px',
                  fontSize: '1rem',
                  background: 'transparent',
                  color: 'white',
                  border: '2px solid white',
                  borderRadius: 'var(--radius)',
                  cursor: 'pointer',
                  fontWeight: '700',
                  transition: 'var(--transition)'
                }}
                onMouseEnter={e => e.target.style.background = 'rgba(255, 255, 255, 0.1)'}
                onMouseLeave={e => e.target.style.background = 'transparent'}
              >
                Créer une annonce
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="container" style={{padding: '60px 0'}}>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px', textAlign: 'center'}}>
          <div>
            <div style={{fontSize: '3rem', fontWeight: '800', color: 'var(--primary)', marginBottom: '8px'}}>
              {ads.length}+
            </div>
            <p style={{color: 'var(--text-light)', fontSize: '1rem'}}>Annonces actives</p>
          </div>
          <div>
            <div style={{fontSize: '3rem', fontWeight: '800', color: 'var(--accent)', marginBottom: '8px'}}>
              {new Set(ads.map(a => a.userId)).size}+
            </div>
            <p style={{color: 'var(--text-light)', fontSize: '1rem'}}>Vendeurs de confiance</p>
          </div>
          <div>
            <div style={{fontSize: '3rem', fontWeight: '800', color: 'var(--info)', marginBottom: '8px'}}>
              {categories.length}
            </div>
            <p style={{color: 'var(--text-light)', fontSize: '1rem'}}>Catégories disponibles</p>
          </div>
        </div>
      </div>

      {/* Categories Section */}
      <div className="container" style={{paddingBottom: '60px'}}>
        <h2 style={{marginBottom: '40px', textAlign: 'center'}}>Parcourir par catégorie</h2>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px'}}>
          {categories.map(cat => (
            <div
              key={cat.name}
              onClick={() => navigate('/recherche')}
              style={{
                background: 'linear-gradient(135deg, var(--border-light) 0%, var(--bg-light) 100%)',
                padding: '40px',
                borderRadius: 'var(--radius-lg)',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'var(--transition)',
                border: '1px solid var(--border)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
                e.currentTarget.style.borderColor = 'var(--primary)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                e.currentTarget.style.borderColor = 'var(--border)';
              }}
            >
              <div style={{fontSize: '3.5rem', marginBottom: '16px'}}>{cat.icon}</div>
              <h3 style={{marginBottom: '8px'}}>{cat.name}</h3>
              <p style={{color: 'var(--text-light)', marginBottom: 0}}>
                {cat.count} annonce{cat.count !== 1 ? 's' : ''}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Latest Ads Section */}
      <div style={{background: 'var(--card)', padding: '60px 0', borderTop: '1px solid var(--border)'}}>
        <div className="container">
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px'}}>
            <h2>Dernières annonces</h2>
            <button
              onClick={() => navigate('/recherche')}
              className="btn-ghost"
              style={{width: 'auto', padding: '10px 24px'}}
            >
              Voir tout →
            </button>
          </div>

          {latestAds.length > 0 ? (
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '24px'}}>
              {latestAds.map(ad => <AdCard key={ad.id} ad={ad} />)}
            </div>
          ) : (
            <div style={{
              background: 'var(--border-light)',
              padding: '60px 20px',
              borderRadius: 'var(--radius-lg)',
              textAlign: 'center',
              color: 'var(--text-light)'
            }}>
              <div style={{fontSize: '3rem', marginBottom: '16px'}}>📦</div>
              <p style={{fontSize: '1.1rem'}}>Aucune annonce disponible pour le moment</p>
              <p style={{marginBottom: 0}}>Revenez bientôt pour découvrir les dernières annonces</p>
            </div>
          )}
        </div>
      </div>

      {/* CTA Section */}
      {!user && (
        <div style={{
          background: 'linear-gradient(135deg, var(--accent) 0%, #009670 100%)',
          color: 'white',
          padding: '60px 0',
          textAlign: 'center'
        }}>
          <div className="container">
            <h2 style={{marginBottom: '20px', color: 'white'}}>Prêt à vendre ou louer ?</h2>
            <p style={{fontSize: '1.1rem', marginBottom: '32px', opacity: 0.95}}>
              Créez votre annonce en quelques minutes et touchez des milliers d'acheteurs
            </p>
            <button
              onClick={() => navigate('/inscription')}
              className="btn-primary"
              style={{padding: '14px 40px', fontSize: '1rem', background: 'white', color: 'var(--accent)', fontWeight: '700'}}
            >
              Créer une annonce gratuite
            </button>
          </div>
        </div>
      )}

      {/* Footer Section */}
      <div style={{background: 'var(--text)', color: 'white', padding: '40px 0', marginTop: '60px'}}>
        <div className="container" style={{textAlign: 'center'}}>
          <p style={{marginBottom: '0', opacity: 0.8}}>© 2026 QuickAnnonces. Tous droits réservés.</p>
        </div>
      </div>
    </div>
  );
}