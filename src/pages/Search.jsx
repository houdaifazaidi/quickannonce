import { useSelector, useDispatch } from 'react-redux';
import { selectFilteredAds, setFilters } from '../features/ads/adsSlice';
import AdCard from '../components/AdCard';

export default function Search() {
  const ads = useSelector(selectFilteredAds).filter(a => a.etat === 'acceptee');
  const dispatch = useDispatch();

  return (
    <div className="container" style={{padding: '40px 0'}}>
      <div style={{background: 'white', padding: '24px', borderRadius: '16px', marginBottom: '32px', border: '1px solid var(--border)'}}>
        <h2>Que recherchez-vous ?</h2>
        <div style={{display: 'flex', gap: '16px', marginTop: '16px'}}>
          <input 
            type="text" 
            placeholder="Mots-clés..." 
            className="input" 
            onChange={(e) => dispatch(setFilters({ keyword: e.target.value }))} 
          />
          <select className="input" onChange={(e) => dispatch(setFilters({ category: e.target.value }))}>
            <option value="">Toutes les catégories</option>
            <option value="Informatique">Informatique</option>
            <option value="Immobilier">Immobilier</option>
            <option value="Véhicules">Véhicules</option>
          </select>
        </div>
      </div>

      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '24px'}}>
        {ads.map(ad => <AdCard key={ad.id} ad={ad} />)}
      </div>
    </div>
  );
}