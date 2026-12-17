import { createRoot } from 'react-dom/client';
import { App } from './App';
import './styles/global.css';

const root = document.getElementById('root');
if (!root) throw new Error('Elemento #root ausente no index.html.');

createRoot(root).render(<App />);
