import { ViteReactSSG } from 'vite-react-ssg';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/600.css';
import '@fontsource/space-grotesk/700.css';
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-sans/700.css';
import './index.css';
import { routes } from './App';

export const createRoot = ViteReactSSG({ routes });
