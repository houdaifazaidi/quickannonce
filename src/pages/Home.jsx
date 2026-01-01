import { useSelector } from 'react-redux';
import { selectAcceptedAds } from '../features/ads/adsSlice';
import AdCard from '../components/AdCard';

export default function Home() {
  const ads = useSelector(selectAcceptedAds);

  return (
    <div className="container" style={{padding: '40px 0'}}>
      <h1 style={{marginBottom: '32px'}}>Les meilleures annonces</h1>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '24px'}}>
        {ads.length > 0 ? ads.map(ad => <AdCard key={ad.id} ad={ad} />) : <p>Aucune annonce pour le moment.</p>}
      </div>
    </div>
  );
}