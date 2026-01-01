import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectFilteredAds, setFilters } from '../features/ads/adsSlice';
import AdCard from '../components/AdCard';

export default function Search() {
  const filteredAds = useSelector(selectFilteredAds).filter(a => a.etat === 'acceptee');
  const dispatch = useDispatch();
  const [sortBy, setSortBy] = useState('newest');
  const [showFilters, setShowFilters] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  // Sort ads based on selected option
  const sortedAds = [...filteredAds].sort((a, b) => {
    switch(sortBy) {
      case 'newest':
        return new Date(b.datePoster) - new Date(a.datePoster);
      case 'oldest':
        return new Date(a.datePoster) - new Date(b.datePoster);
      case 'price-low':
        return a.prix - b.prix;
      case 'price-high':
        return b.prix - a.prix;
      default:
        return 0;
    }
  });

  // Pagination
  const totalPages = Math.ceil(sortedAds.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedAds = sortedAds.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div style={{background: 'var(--bg)', minHeight: 'calc(100vh - 100px)', padding: '40px 0'}}>
      <div className="container">
        {/* Header Section */}
        <div style={{marginBottom: '30px'}}>
          <h1 style={{margin: '0 0 8px 0', fontSize: '2.2rem', fontWeight: '800'}}>🔍 Rechercher des annonces</h1>
          <p style={{color: 'var(--muted)', margin: 0}}>Trouvez exactement ce que vous cherchez</p>
        </div>

        {/* Search and Filter Section */}
        <div style={{
          background: 'white',
          padding: '28px',
          borderRadius: '16px',
          marginBottom: '32px',
          boxShadow: 'var(--shadow-md)',
          border: '1px solid rgba(0, 0, 0, 0.05)',
          transition: 'all 0.3s ease'
        }}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px'}}>
            <h2 style={{margin: 0, fontSize: '1.3rem', fontWeight: '700'}}>Affiner votre recherche</h2>
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className="btn-primary"
              style={{background: 'var(--primary)', padding: '10px 16px', width: 'auto'}}
            >
              {showFilters ? '▼ Masquer' : '▶ Afficher'} filtres
            </button>
          </div>

          {showFilters && (
            <div style={{animation: 'slideDown 0.3s ease'}}>
              {/* Main search */}
              <div style={{marginBottom: '20px'}}>
                <label style={{display: 'block', marginBottom: '8px', fontWeight: '600', color: 'var(--text)'}}>Mots-clés</label>
                <input 
                  type="text" 
                  placeholder="🔍 Titre, description, marque..." 
                  className="input" 
                  onChange={(e) => dispatch(setFilters({ keyword: e.target.value }))} 
                  style={{fontSize: '1rem'}}
                />
              </div>

              {/* Filters grid */}
              <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '20px'}}>
                <div>
                  <label style={{display: 'block', marginBottom: '8px', fontWeight: '600', color: 'var(--text)'}}>Catégorie</label>
                  <select className="input" onChange={(e) => dispatch(setFilters({ category: e.target.value }))}>
                    <option value="">📁 Toutes les catégories</option>
                    <option value="Informatique">💻 Informatique</option>
                    <option value="Immobilier">🏠 Immobilier</option>
                    <option value="Véhicules">🚗 Véhicules</option>
                  </select>
                </div>

                <div>
                  <label style={{display: 'block', marginBottom: '8px', fontWeight: '600', color: 'var(--text)'}}>Ville</label>
                  <input 
                    type="text" 
                    placeholder="📍 Paris, Lyon..." 
                    className="input" 
                    onChange={(e) => dispatch(setFilters({ 
                      city: e.target.value.toLowerCase() 
                    }))} 
                  />
                </div>

                <div>
                  <label style={{display: 'block', marginBottom: '8px', fontWeight: '600', color: 'var(--text)'}}>Prix min (€)</label>
                  <input 
                    type="number" 
                    placeholder="0" 
                    min="0"
                    className="input" 
                    onChange={(e) => dispatch(setFilters({ minPrice: Number(e.target.value) || 0 }))} 
                  />
                </div>

                <div>
                  <label style={{display: 'block', marginBottom: '8px', fontWeight: '600', color: 'var(--text)'}}>Prix max (€)</label>
                  <input 
                    type="number" 
                    placeholder="999999" 
                    min="0"
                    className="input" 
                    onChange={(e) => dispatch(setFilters({ maxPrice: Number(e.target.value) || 999999 }))} 
                  />
                </div>

                <div>
                  <label style={{display: 'block', marginBottom: '8px', fontWeight: '600', color: 'var(--text)'}}>Trier par</label>
                  <select 
                    className="input" 
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="newest">⬇️ Plus récent</option>
                    <option value="oldest">⬆️ Plus ancien</option>
                    <option value="price-low">💰 Prix: bas → haut</option>
                    <option value="price-high">💎 Prix: haut → bas</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results Section */}
        <div style={{marginBottom: '24px'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <h2 style={{margin: 0, fontSize: '1.3rem', fontWeight: '700'}}>
              📊 Résultats 
              <span style={{
                display: 'inline-block',
                marginLeft: '12px',
                background: 'var(--primary)',
                color: 'white',
                padding: '6px 14px',
                borderRadius: '20px',
                fontSize: '0.95rem',
                fontWeight: '600'
              }}>
                {sortedAds.length} annonce{sortedAds.length !== 1 ? 's' : ''}
              </span>
            </h2>
          </div>
        </div>

        {/* Ads Grid or No Results */}
        {sortedAds.length > 0 ? (
          <>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px'}}>
              {paginatedAds.map(ad => <AdCard key={ad.id} ad={ad} />)}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '12px',
                marginTop: '40px',
                paddingTop: '30px',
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
        ) : (
          <div style={{
            background: 'white',
            padding: '80px 40px',
            borderRadius: '16px',
            textAlign: 'center',
            boxShadow: 'var(--shadow-md)',
            border: '2px dashed #ddd'
          }}>
            <div style={{fontSize: '4rem', marginBottom: '20px'}}>🔍</div>
            <h3 style={{margin: '0 0 10px 0', fontSize: '1.3rem', fontWeight: '700', color: 'var(--text)'}}>
              Aucune annonce trouvée
            </h3>
            <p style={{fontSize: '1rem', color: 'var(--muted)', marginBottom: '30px', lineHeight: '1.6'}}>
              Essayez de modifier vos critères de recherche ou parcourez toutes les annonces disponibles.
            </p>
            <div style={{display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap'}}>
              <button 
                onClick={() => {
                  dispatch(setFilters({ keyword: '', category: '', city: '', minPrice: 0, maxPrice: 999999 }));
                  setSortBy('newest');
                }}
                className="btn-primary"
                style={{background: 'var(--primary)', padding: '12px 24px'}}
              >
                🔄 Réinitialiser les filtres
              </button>
            </div>
          </div>
        )}
      </div>

      {/* CSS for animation */}
      <style>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}