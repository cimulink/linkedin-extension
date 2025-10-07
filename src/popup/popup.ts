import { SettingsManager } from '../storage/settings-manager';
import { HistoryManager } from '../storage/history-manager';

class PopupController {
  private settingsManager = new SettingsManager();
  private historyManager = new HistoryManager();

  async init(): Promise<void> {
    await this.loadStatus();
    await this.loadStats();
    this.setupEventListeners();
  }

  private async loadStatus(): Promise<void> {
    const isConfigured = await this.settingsManager.isConfigured();
    const statusElement = document.getElementById('status');

    if (statusElement) {
      if (isConfigured) {
        statusElement.className = 'status configured';
        statusElement.innerHTML = `
          <div class="status-icon">✅</div>
          <div class="status-text">Ready to Use</div>
        `;
      } else {
        statusElement.className = 'status not-configured';
        statusElement.innerHTML = `
          <div class="status-icon">⚙️</div>
          <div class="status-text">Not Configured</div>
        `;
      }
    }
  }

  private async loadStats(): Promise<void> {
    const stats = await this.historyManager.getStats();

    const totalElement = document.getElementById('total-comments');
    const weekElement = document.getElementById('week-comments');
    const monthElement = document.getElementById('month-comments');

    if (totalElement) totalElement.textContent = stats.totalComments.toString();
    if (weekElement) weekElement.textContent = stats.thisWeek.toString();
    if (monthElement) monthElement.textContent = stats.thisMonth.toString();
  }

  private setupEventListeners(): void {
    const settingsBtn = document.getElementById('settings-btn');
    const clearHistoryBtn = document.getElementById('clear-history-btn');

    settingsBtn?.addEventListener('click', () => {
      chrome.runtime.openOptionsPage();
    });

    clearHistoryBtn?.addEventListener('click', async () => {
      if (confirm('Are you sure you want to clear all comment history?')) {
        await this.historyManager.clearAllHistory();
        await this.loadStats();
      }
    });
  }
}

// Initialize popup
const popup = new PopupController();
popup.init();
