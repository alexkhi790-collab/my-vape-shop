// script.js
document.addEventListener('DOMContentLoaded', () => {
  const catalog = document.getElementById('catalog');
  const orderFormContainer = document.getElementById('orderFormContainer');
  const orderForm = document.getElementById('orderForm');
  const productNameInput = document.getElementById('productName');
  const quantityInput = document.getElementById('quantity');
  const submitOrderBtn = document.getElementById('submitOrderBtn');
  const orderResult = document.getElementById('orderResult');

  // Обработчик клика на кнопку "Купить" внутри карточки
  catalog.addEventListener('click', (e) => {
    const target = e.target.closest('.buy-button');
    if (!target) return;

    const card = target.closest('.product-card');
    const name = card.dataset.name;
    // У вас можно хранить цену, можно не использовать здесь
    productNameInput.value = name;
    quantityInput.value = 1;
    orderResult.textContent = '';

    // Показываем форму заказа
    orderFormContainer.style.display = 'block';
    // Прокручиваем к форме, если нужно
    orderFormContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // Обработчик отправки формы
  orderForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const payload = {
      productName: productNameInput.value,
      quantity: quantityInput.value,
      name: document.getElementById('name').value,
      phone: document.getElementById('phone').value,
      address: document.getElementById('address').value
    };

    try {
      const res = await fetch('/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (res.ok) {
        orderResult.textContent = 'Благодарим! Ваш заказ отправлен. Номер: ' + (data.orderId || 'нет');
        orderForm.reset();
        orderFormContainer.style.display = 'none';
      } else {
        orderResult.textContent = 'Ошибка: ' + (data?.error || 'Не удалось отправить заказ');
      }
    } catch (err) {
      orderResult.textContent = 'Ошибка сети: не удалось отправить заказ';
    }
  });
});
