import { createRoot } from 'react-dom/client';
import AboutMe from './AboutMe';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Could not find root element to mount to');
}

createRoot(rootElement).render(<AboutMe />);