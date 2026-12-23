import { createRoot, type Root } from 'react-dom/client';
import { setHass, type Hass } from './api';
import { App } from './App';
import { connectLive } from './liveStore';
import { hasUnsavedChanges, keepUnsaved, saveNow } from './planStore';
import styles from './styles.css?inline';
import { uiStore } from './ui';

/** The page in the sidebar. Home Assistant puts it in a frame of its own and keeps `hass` up to date. */
class PresenceProPanel extends HTMLElement {
  private root: Root | null = null;
  private started = false;
  private isNarrow = false;
  private sidebar: string | undefined;

  set hass(hass: Hass) {
    setHass(hass);
    document.documentElement.dataset.theme = hass.themes?.darkMode ? 'dark' : 'light';
    this.sidebar = hass.dockedSidebar;
    this.updateMenuButton();
    if (this.started) return;
    this.started = true;
    void connectLive();
  }

  set narrow(narrow: boolean) {
    this.isNarrow = narrow;
    this.updateMenuButton();
  }

  private updateMenuButton(): void {
    const menuButton = this.isNarrow || this.sidebar === 'always_hidden';
    if (uiStore.get().menuButton !== menuButton) uiStore.set({ menuButton });
  }

  connectedCallback(): void {
    const style = document.createElement('style');
    style.textContent = styles;
    document.head.append(style);
    this.root = createRoot(this);
    this.root.render(<App onMenu={() => this.dispatchEvent(new Event('hass-toggle-menu', { bubbles: true, composed: true }))} />);
  }

  disconnectedCallback(): void {
    keepUnsaved();
    void saveNow();
    this.root?.unmount();
  }
}

customElements.define('presence-pro-panel', PresenceProPanel);

// Leaving the page takes the frame away, so what is not saved yet has to go now.
window.addEventListener('pagehide', () => {
  keepUnsaved();
  void saveNow();
});
window.addEventListener('beforeunload', (e) => {
  if (hasUnsavedChanges()) e.preventDefault();
});
