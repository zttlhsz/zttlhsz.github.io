import { initSite } from './index.js';
import { initProjectPage } from './pages.js';

async function initApp() {
    await initSite();
    await initProjectPage();
}

initApp();
