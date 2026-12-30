const status = document.querySelector('#copy-status');
async function copyCommand(button) {
  const command = button.dataset.copy;
  if (!command) return;
  try {
    await navigator.clipboard.writeText(command);
    button.textContent = 'Copied!';
    status.textContent = 'Command copied to clipboard.';
  } catch {
    status.textContent = 'Clipboard unavailable. Select the command text and copy it manually.';
    button.textContent = 'Copy manually';
  }
}
for (const button of document.querySelectorAll('[data-copy]')) {
  button.addEventListener('click', () => copyCommand(button));
}
