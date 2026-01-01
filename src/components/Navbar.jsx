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
          <Link to="/">Accueil</Link>
          <Link to="/recherche">Rechercher</Link>
          
          {user?.role === 'admin' && (
            <Link to="/admin" style={{color: 'var(--accent)', fontWeight: 'bold'}}>Panel Admin</Link>
          )}

          {user ? (
            <div style={{display: 'flex', gap: '15px', alignItems: 'center'}}>
              <Link to="/publier" className="btn-primary" style={{padding: '8px 16px', width: 'auto'}}>Vendre</Link>
              <Link to="/mes-annonces">Mes annonces</Link>
              <span style={{fontSize: '0.9rem', color: 'var(--muted)'}}>Salut, {user.prenom}</span>
              <button onClick={handleLogout} className="btn-ghost" style={{padding: '6px 12px'}}>Déconnexion</button>
            </div>
          ) : (
            <div style={{display: 'flex', gap: '15px', alignItems: 'center'}}>
              <Link to="/connexion">Connexion</Link>
              <Link to="/inscription" className="btn-primary" style={{padding: '8px 16px', width: 'auto'}}>S'inscrire</Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}