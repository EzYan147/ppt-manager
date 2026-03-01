import React from 'react';
import ReactDOM from 'react-dom/client';
import { create } from 'zustand';
import './styles.css';

type AppState = {
  initialized: boolean;
};

const useAppStore = create<AppState>(() => ({
  initialized: true
}));

function App() {
  const initialized = useAppStore((state) => state.initialized);

  return (
    <main className="app-shell">
      <h1>{initialized ? 'Canvas App Ready' : 'Initializing...'}</h1>
    </main>
  );
}

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
