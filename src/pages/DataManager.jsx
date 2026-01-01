import { useState } from 'react';

export default function DataManager() {
  const [feedbackMessage, setFeedbackMessage] = useState('');

  const handleDownload = () => {
    try {
      const data = {
        auth_user: localStorage.getItem('auth_user'),
        users: localStorage.getItem('users'),
        ads: localStorage.getItem('ads'),
      };

      const jsonString = JSON.stringify(data, null, 2);
      const blob = new Blob([jsonString], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `localStorage_backup_${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setFeedbackMessage('✓ Données téléchargées avec succès!');
      setTimeout(() => setFeedbackMessage(''), 3000);
    } catch (error) {
      setFeedbackMessage('✗ Erreur lors du téléchargement: ' + error.message);
    }
  };

  const handleUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target.result);
        
        // Validate and restore
        if (json.auth_user) localStorage.setItem('auth_user', json.auth_user);
        if (json.users) localStorage.setItem('users', json.users);
        if (json.ads) localStorage.setItem('ads', json.ads);

        setFeedbackMessage('✓ Données restaurées avec succès! La page va recharger...');
        setTimeout(() => {
          window.location.reload();
        }, 1500);
      } catch (error) {
        setFeedbackMessage('✗ Format JSON invalide: ' + error.message);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="container" style={{maxWidth: '600px', padding: '40px 0'}}>
      <div className="login-card">
        <h2>Gestionnaire de Données</h2>
        <p style={{color: 'var(--muted)', fontSize: '0.9rem', marginTop: '10px'}}>
          Téléchargez ou restaurez vos données de l'application (localStorage).
        </p>

        <div style={{marginTop: '30px', display: 'flex', flexDirection: 'column', gap: '20px'}}>
          {/* Download Section */}
          <div style={{padding: '20px', border: '1px solid #eee', borderRadius: '8px'}}>
            <h3 style={{marginTop: 0}}>Télécharger les données</h3>
            <p style={{color: 'var(--muted)', fontSize: '0.9rem'}}>
              Exportez toutes vos données au format JSON.
            </p>
            <button 
              onClick={handleDownload} 
              className="btn-primary"
              style={{width: '100%', marginTop: '10px'}}
            >
              ⬇️ Télécharger en JSON
            </button>
          </div>

          {/* Upload Section */}
          <div style={{padding: '20px', border: '1px solid #eee', borderRadius: '8px'}}>
            <h3 style={{marginTop: 0}}>Restaurer les données</h3>
            <p style={{color: 'var(--muted)', fontSize: '0.9rem'}}>
              Téléchargez un fichier JSON précédemment sauvegardé.
            </p>
            <label style={{display: 'block', marginTop: '10px'}}>
              <input 
                type="file" 
                accept=".json"
                onChange={handleUpload}
                style={{display: 'none'}}
              />
              <div 
                style={{
                  padding: '20px',
                  border: '2px dashed var(--accent)',
                  borderRadius: '8px',
                  textAlign: 'center',
                  cursor: 'pointer',
                  backgroundColor: '#f9f9f9',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.backgroundColor = '#f0f0f0';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.backgroundColor = '#f9f9f9';
                }}
              >
                📁 Cliquez pour sélectionner un fichier JSON
              </div>
            </label>
          </div>

          {/* Feedback Message */}
          {feedbackMessage && (
            <div 
              style={{
                padding: '15px',
                borderRadius: '8px',
                backgroundColor: feedbackMessage.startsWith('✓') ? '#d4edda' : '#f8d7da',
                color: feedbackMessage.startsWith('✓') ? '#155724' : '#721c24',
                textAlign: 'center',
                fontSize: '0.95rem'
              }}
            >
              {feedbackMessage}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
