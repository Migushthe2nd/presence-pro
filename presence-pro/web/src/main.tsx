import { createRoot } from 'react-dom/client';
import { App } from './App';
import { connectLive } from './liveStore';
import { hasUnsavedChanges, loadPlan } from './planStore';
import './styles.css';

void loadPlan();
connectLive();
window.addEventListener('beforeunload', (e) => {
  if (hasUnsavedChanges()) e.preventDefault();
});
createRoot(document.getElementById('root')!).render(<App />);
