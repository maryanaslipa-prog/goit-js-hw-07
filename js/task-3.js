const input = document.querySelector('#name-input');
const span = document.querySelector('#name-output');

input.addEventListener('input', () => {
  const cleanValue = input.value.trim();
  if (cleanValue.length !== 0) {
    span.textContent = cleanValue;
  }
  if (cleanValue.length === 0) span.textContent = `Anonymous`;
});
