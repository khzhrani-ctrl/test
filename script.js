const OWNER_EMAIL = 'filmmakermoqtased@gmail.com';

const FINISH_LABELS = {
  'gold': 'gold (#C9A227)',
  'antique bronze': 'antique bronze (#7A6A4F)',
  'palm green': 'palm green (#23543F)',
};

function buildPrompt({ finish, symbol, format, printType, engravingText }) {
  const finishLabel = FINISH_LABELS[finish] || finish;
  return [
    'Luxury Saudi heritage souvenir artwork poster titled "ATHAR".',
    `Deep black background, ${finishLabel} accents.`,
    'Minimalist geometric Sadu weave pattern border (triangles/diamonds) framing the composition.',
    `Centerpiece: an elegant minimalist line-art silhouette of ${symbol}, rendered in ${finishLabel}.`,
    `Small engraved-style text near the bottom reading "${engravingText}".`,
    'Elegant, editorial, museum-print aesthetic — not a generic tourist poster.',
    'Serif/Arabic calligraphic typography feel.',
    `${format} format suitable for printing as a ${printType}.`,
  ].join('\n');
}

function getSelectedValue(name) {
  const input = document.querySelector(`input[name="${name}"]:checked`);
  return input ? input.value : '';
}

function getSelectedPrintType() {
  const input = document.querySelector('input[name="format"]:checked');
  return input ? input.dataset.printType : '';
}

document.getElementById('order-form').addEventListener('submit', (event) => {
  event.preventDefault();

  const finish = getSelectedValue('finish');
  const symbol = getSelectedValue('symbol');
  const format = getSelectedValue('format');
  const printType = getSelectedPrintType();
  const engravingText = document.getElementById('engraving-text').value.trim();
  const customerName = document.getElementById('customer-name').value.trim();
  const customerEmail = document.getElementById('customer-email').value.trim();

  if (!engravingText || !customerName || !customerEmail) {
    return;
  }

  const prompt = buildPrompt({ finish, symbol, format, printType, engravingText });

  const resultSection = document.getElementById('result');
  const promptOutput = document.getElementById('prompt-output');
  promptOutput.textContent = prompt;
  resultSection.hidden = false;
  resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

  const emailSubject = `ATHAR Order — ${engravingText}`;
  const emailBody = [
    `New ATHAR order from ${customerName} (${customerEmail})`,
    '',
    `Finish: ${finish}`,
    `Symbol: ${symbol}`,
    `Format: ${format} (${printType})`,
    `Engraving: ${engravingText}`,
    '',
    'Canva prompt:',
    prompt,
  ].join('\n');

  const emailBtn = document.getElementById('email-btn');
  emailBtn.href = `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
});

document.getElementById('copy-btn').addEventListener('click', async () => {
  const promptOutput = document.getElementById('prompt-output');
  const copyBtn = document.getElementById('copy-btn');
  try {
    await navigator.clipboard.writeText(promptOutput.textContent);
    const originalLabel = copyBtn.textContent;
    copyBtn.textContent = 'Copied!';
    setTimeout(() => { copyBtn.textContent = originalLabel; }, 1500);
  } catch (err) {
    // Clipboard API unavailable — fall back to manual selection.
    const range = document.createRange();
    range.selectNode(promptOutput);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
  }
});
