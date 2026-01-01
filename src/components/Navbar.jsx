import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../features/auth/authSlice';

export default function Navbar() {
  const user = useSelector(state => state.auth.currentUser);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/connexion');
  };

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="brand">
          <div className="brand-logo">QA</div>
          <span className="brand-name">QuickAnnonces</span>
        </Link>
        
        <nav className="nav">
          <Link to="/" style={{fontWeight: '500'}}>Accueil</Link>
          <Link to="/recherche" style={{fontWeight: '500'}}>Rechercher</Link>
          
          {user?.role === 'admin' && (
            <Link to="/admin" style={{color: 'var(--danger)', fontWeight: '700', padding: '6px 12px', background: 'var(--danger-light)', borderRadius: 'var(--radius)'}}>🛡️ Admin</Link>
          )}

          {user ? (
            <div style={{display: 'flex', gap: '12px', alignItems: 'center', marginLeft: 'auto'}}>
              <Link to="/publier" className="btn-primary" style={{padding: '8px 16px', width: 'auto', fontSize: '0.9rem', color: 'white'}}>+ Poster annonce</Link>
              <Link to="/mes-annonces" style={{fontWeight: '500', color: 'var(--text-light)'}}>Mes annonces</Link>
              <div style={{width: '32px', height: '32px', background: 'var(--primary-light)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', fontWeight: '700', fontSize: '0.85rem'}}>{user.prenom.charAt(0).toUpperCase()}</div>
              <button onClick={handleLogout} className="btn-ghost" style={{padding: '6px 12px', fontSize: '0.9rem', whiteSpace: 'nowrap'}}>Déconnexion</button>
            </div>
          ) : (
            <div style={{display: 'flex', gap: '12px', alignItems: 'center', marginLeft: 'auto'}}>
              <Link to="/connexion" style={{fontWeight: '500', color: 'var(--text-light)', padding: '8px 12px'}}>Connexion</Link>
              <Link to="/inscription" className="btn-primary" style={{padding: '8px 16px', width: 'auto', fontSize: '0.9rem'}}>S'inscrire</Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}