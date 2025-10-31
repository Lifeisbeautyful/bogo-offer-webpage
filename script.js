
const bundles = document.querySelectorAll('.bundle-container');
const totalDisplay = document.querySelector('.total strong');

bundles.forEach(bundle => {
  const radio = bundle.querySelector('input[type="radio"]');
  function selectBundle() {
    bundles.forEach(b => b.classList.remove('expanded'));
    bundle.classList.add('expanded');
    radio.checked = true;
    const price = parseFloat(bundle.dataset.price).toFixed(2);
    totalDisplay.textContent = `Total: $${price} USD`;
  }
  bundle.addEventListener('click', selectBundle);
  radio.addEventListener('change', selectBundle);
});
