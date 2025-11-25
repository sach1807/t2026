let count = 0;
const btn = document.getElementById('btn');
const countEl = document.getElementById('count');

btn.addEventListener('click', () => {
  count += 1;
  countEl.textContent = count;
});
