import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../features/auth/authSlice';

export default function Navbar() {
  const user = useSelector(state => state.auth.currentUser);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="brand">
          <div className="brand-logo">Q</div>
          <span className="brand-name">QuickAnnonces</span>
        </Link>
        <nav className="nav">
          <Link to="/">Accueil</Link>
          <Link to="/recherche">Rechercher</Link>
          {user?.role === 'admin' && <Link to="/admin">Admin</Link>}
          {user ? (
            <>
              <Link to="/publier" className="btn-primary" style={{padding: '10px 20px'}}>Publier</Link>
              <button onClick={() => { dispatch(logout()); navigate('/'); }} className="btn-ghost">Déconnexion</button>
            </>
          ) : (
            <div style={{display: 'flex', gap: '15px', alignItems: 'center'}}>
              <Link to="/connexion">Connexion</Link>
              <Link to="/inscription" className="btn-primary" style={{padding: '10px 20px'}}>S'inscrire</Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}