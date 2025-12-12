import { useZoomSDK } from './hooks/useZoomSDK';
import UserInfo from './components/UserInfo';
import MeetingContext from './components/MeetingContext';
import NotificationDemo from './components/NotificationDemo';
import LoadingSpinner from './components/LoadingSpinner';
import './App.css';

function App() {
  const { sdk, loading, error } = useZoomSDK();

  if (loading) {
    return (
      <div className="app">
        <div className="app-container">
          <h1>Zoom App</h1>
          <LoadingSpinner />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app">
        <div className="app-container">
          <h1>Zoom App</h1>
          <div className="error-container">
            <p className="error-message">Failed to initialize Zoom SDK</p>
            <p className="error-details">{error}</p>
            <p className="error-hint">
              Make sure you're running this app inside a Zoom meeting environment.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="app-container">
        <header className="app-header">
          <h1>Zoom App</h1>
          <p className="app-subtitle">Simple Zoom App with SDK Integration</p>
        </header>
        
        <main className="app-main">
          <UserInfo sdk={sdk} />
          <MeetingContext sdk={sdk} />
          <NotificationDemo sdk={sdk} />
        </main>
      </div>
    </div>
  );
}

export default App;
