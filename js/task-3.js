const input = document.querySelector('input');
const span = document.querySelector('span');

input.addEventListener('input', event => {
  event.target.value;
  const cleanValue = input.value.trim();
  if (cleanValue.length !== 0) {
    span.textContent = cleanValue;
  }
  if (cleanValue.length === 0) span.textContent = `Anonymous`;
});
