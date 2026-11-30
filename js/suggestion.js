import { submitSuggestion } from './supabase.js';

export function initSuggestionForm() {
  const suggestionForm = document.querySelector('#suggestionForm');
  const formStatus = document.querySelector('#formStatus');
  const anonymousCheckbox = document.querySelector('#anonymous');

  if (!suggestionForm || !formStatus) return;

  suggestionForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const submitButton = suggestionForm.querySelector('button[type="submit"]');
    if (submitButton) submitButton.disabled = true;

    try {
      const message = new FormData(suggestionForm).get('message');
      if (typeof message !== 'string' || !message.trim()) {
        throw new Error('Wpisz treść wiadomości.');
      }

      await submitSuggestion(message.trim(), anonymousCheckbox?.checked ?? true);
      formStatus.textContent = 'Dziękujemy! Twój pomysł został zapisany.';
      suggestionForm.reset();
      if (anonymousCheckbox) anonymousCheckbox.checked = true;
    } catch (error) {
      console.error('Nie udało się zapisać pomysłu.', error);
      formStatus.textContent = error instanceof Error
        ? `Nie udało się wysłać wiadomości. ${error.message}`
        : 'Nie udało się wysłać wiadomości.';
    } finally {
      if (submitButton) submitButton.disabled = false;
      window.setTimeout(() => {
        formStatus.textContent = '';
      }, 5000);
    }
  });
}
