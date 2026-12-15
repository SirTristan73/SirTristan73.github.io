document.querySelector('#year').textContent = new Date().getFullYear();
const copyButton = document.querySelector('#copy-discord');
const copyStatus = document.querySelector('#copy-status');
let feedbackTimer;
copyButton.addEventListener('click', async () => {
  clearTimeout(feedbackTimer);
  try {
    await navigator.clipboard.writeText('tristanthemad');
    copyStatus.textContent = 'Discord username copied.';
  } catch {
    copyStatus.textContent = 'Select and copy: tristanthemad';
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(copyButton.querySelector('span'));
    selection.removeAllRanges();
    selection.addRange(range);
  }
  feedbackTimer = setTimeout(() => { copyStatus.textContent = ''; }, 5000);
});
