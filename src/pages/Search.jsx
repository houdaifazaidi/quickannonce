import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectFilteredAds, setFilters } from '../features/ads/adsSlice';
import AdCard from '../components/AdCard';

export default function Search() {
  const filteredAds = useSelector(selectFilteredAds).filter(a => a.etat === 'acceptee');
  const dispatch = useDispatch();
  const [sortBy, setSortBy] = useState('newest');
  const [showFilters, setShowFilters] = useState(true);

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

  return (
    <div className="container" style={{padding: '40px 0'}}>
      {/* Search and Filter Section */}
      <div style={{background: 'white', padding: '24px', borderRadius: '16px', marginBottom: '32px', border: '1px solid var(--border)'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <h2 style={{margin: 0}}>Que recherchez-vous ?</h2>
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className="btn-ghost"
            style={{width: 'auto', padding: '6px 12px', fontSize: '0.9rem'}}
          >
            {showFilters ? '▼ Masquer' : '▶ Afficher'} les filtres
          </button>
        </div>

        {showFilters && (
          <div style={{marginTop: '20px'}}>
            {/* Main search */}
            <div style={{marginBottom: '16px'}}>
              <input 
                type="text" 
                placeholder="Mots-clés (titre, description)..." 
                className="input" 
                onChange={(e) => dispatch(setFilters({ keyword: e.target.value }))} 
              />
            </div>

            {/* Filters grid */}
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px', marginBottom: '16px'}}>
              <div>
                <label style={{display: 'block', marginBottom: '8px', fontSize: '0.9rem', fontWeight: '500'}}>Catégorie</label>
                <select className="input" onChange={(e) => dispatch(setFilters({ category: e.target.value }))}>
                  <option value="">Toutes les catégories</option>
                  <option value="Informatique">Informatique</option>
                  <option value="Immobilier">Immobilier</option>
                  <option value="Véhicules">Véhicules</option>
                </select>
              </div>

              <div>
                <label style={{display: 'block', marginBottom: '8px', fontSize: '0.9rem', fontWeight: '500'}}>Ville</label>
                <input 
                  type="text" 
                  placeholder="Ex: Paris, Lyon..." 
                  className="input" 
                  onChange={(e) => dispatch(setFilters({ 
                    city: e.target.value.toLowerCase() 
                  }))} 
                />
              </div>

              <div>
                <label style={{display: 'block', marginBottom: '8px', fontSize: '0.9rem', fontWeight: '500'}}>Prix minimum (€)</label>
                <input 
                  type="number" 
                  placeholder="0" 
                  min="0"
                  className="input" 
                  onChange={(e) => dispatch(setFilters({ minPrice: Number(e.target.value) || 0 }))} 
                />
              </div>

              <div>
                <label style={{display: 'block', marginBottom: '8px', fontSize: '0.9rem', fontWeight: '500'}}>Prix maximum (€)</label>
                <input 
                  type="number" 
                  placeholder="1000000" 
                  min="0"
                  className="input" 
                  onChange={(e) => dispatch(setFilters({ maxPrice: Number(e.target.value) || 1000000 }))} 
                />
              </div>

              <div>
                <label style={{display: 'block', marginBottom: '8px', fontSize: '0.9rem', fontWeight: '500'}}>Trier par</label>
                <select 
                  className="input" 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="newest">Plus récent</option>
                  <option value="oldest">Plus ancien</option>
                  <option value="price-low">Prix: bas vers haut</option>
                  <option value="price-high">Prix: haut vers bas</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Results Section */}
      <div style={{marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <h3 style={{margin: 0}}>
          Résultats ({sortedAds.length} annonce{sortedAds.length !== 1 ? 's' : ''})
        </h3>
      </div>

      {/* Ads Grid or No Results */}
      {sortedAds.length > 0 ? (
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '24px'}}>
          {sortedAds.map(ad => <AdCard key={ad.id} ad={ad} />)}
        </div>
      ) : (
        <div style={{
          background: '#f8fafc',
          padding: '60px 20px',
          borderRadius: '12px',
          textAlign: 'center',
          color: 'var(--muted)'
        }}>
          <div style={{fontSize: '3rem', marginBottom: '16px'}}>🔍</div>
          <p style={{fontSize: '1.1rem', marginBottom: '8px'}}>Aucune annonce trouvée</p>
          <p style={{fontSize: '0.9rem'}}>Essayez de modifier vos critères de recherche</p>
        </div>
      )}
    </div>
  );
}