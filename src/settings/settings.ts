import { SettingsManager } from '../storage/settings-manager';
import { UserSettings } from '../types';

class SettingsController {
  private settingsManager = new SettingsManager();
  private providerSelect: HTMLSelectElement;
  private modelInput: HTMLInputElement;
  private apiKeyInput: HTMLInputElement;
  private analyzeImagesCheckbox: HTMLInputElement;
  private messageDiv: HTMLDivElement;
  private form: HTMLFormElement;

  constructor() {
    this.providerSelect = document.getElementById('provider') as HTMLSelectElement;
    this.modelInput = document.getElementById('model') as HTMLInputElement;
    this.apiKeyInput = document.getElementById('api-key') as HTMLInputElement;
    this.analyzeImagesCheckbox = document.getElementById('analyze-images') as HTMLInputElement;
    this.messageDiv = document.getElementById('message') as HTMLDivElement;
    this.form = document.getElementById('settings-form') as HTMLFormElement;
  }

  async init(): Promise<void> {
    await this.loadSettings();
    this.setupEventListeners();
  }

  private async loadSettings(): Promise<void> {
    const settings = await this.settingsManager.getSettings();

    this.providerSelect.value = settings.llmProvider;
    this.apiKeyInput.value = settings.apiKey;
    this.analyzeImagesCheckbox.checked = settings.analyzeImages;

    if (settings.modelName) {
      this.modelInput.value = settings.modelName;
    }

    this.toggleModelInput();
  }

  private setupEventListeners(): void {
    this.providerSelect.addEventListener('change', () => {
      this.toggleModelInput();
    });

    this.form.addEventListener('submit', async (e) => {
      e.preventDefault();
      await this.saveSettings();
    });

    const testKeyBtn = document.getElementById('test-key-btn');
    testKeyBtn?.addEventListener('click', async () => {
      await this.testApiKey();
    });
  }

  private toggleModelInput(): void {
    const modelGroup = document.getElementById('model-group');
    if (this.providerSelect.value === 'openrouter') {
      if (modelGroup) modelGroup.style.display = 'block';
    } else {
      if (modelGroup) modelGroup.style.display = 'none';
    }
  }

  private async saveSettings(): Promise<void> {
    try {
      const settings: Partial<UserSettings> = {
        llmProvider: this.providerSelect.value as 'openrouter' | 'gemini',
        apiKey: this.apiKeyInput.value.trim(),
        analyzeImages: this.analyzeImagesCheckbox.checked,
      };

      if (this.providerSelect.value === 'openrouter' && this.modelInput.value.trim()) {
        settings.modelName = this.modelInput.value.trim();
      }

      if (!settings.apiKey) {
        this.showMessage('Please enter an API key', 'error');
        return;
      }

      await this.settingsManager.saveSettings(settings);
      this.showMessage('Settings saved successfully!', 'success');
    } catch (error) {
      this.showMessage(`Error saving settings: ${error}`, 'error');
    }
  }

  private async testApiKey(): Promise<void> {
    const apiKey = this.apiKeyInput.value.trim();
    const provider = this.providerSelect.value;

    if (!apiKey) {
      this.showMessage('Please enter an API key first', 'error');
      return;
    }

    this.showMessage('Testing API key...', 'success');

    try {
      const response = await chrome.runtime.sendMessage({
        type: 'VALIDATE_API_KEY',
        payload: { provider, apiKey },
      });

      if (response.success) {
        this.showMessage('API key is valid! ✓', 'success');
      } else {
        this.showMessage(`API key validation failed: ${response.error}`, 'error');
      }
    } catch (error) {
      this.showMessage(`Error testing API key: ${error}`, 'error');
    }
  }

  private showMessage(text: string, type: 'success' | 'error'): void {
    this.messageDiv.textContent = text;
    this.messageDiv.className = `message ${type}`;

    if (type === 'success') {
      setTimeout(() => {
        this.messageDiv.className = 'message';
      }, 3000);
    }
  }
}

// Initialize settings
const settings = new SettingsController();
settings.init();
