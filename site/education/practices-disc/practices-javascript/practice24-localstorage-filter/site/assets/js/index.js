'use strict';

(() => {
  const STORAGE_KEY = 'practice24-orders';
  const EXCLUDED_ORDER_NUMBER = '2341/4';
  const preview = document.querySelector('#orders-preview');
  const saveMessage = document.querySelector('#save-message');
  const statusText = document.querySelector('#status-text');
  const sourceCount = document.querySelector('#source-count');
  const savedCount = document.querySelector('#saved-count');

  const money = (value) => new Intl.NumberFormat('ru-RU', {
    style: 'currency', currency: 'RUB', maximumFractionDigits: 0,
  }).format(Number(value) || 0);

  const cell = (value, className = '') => {
    const element = document.createElement('td');
    if (className) element.className = className;
    element.textContent = value == null ? '—' : String(value);
    return element;
  };

  if (!Array.isArray(orders)) {
    preview.innerHTML = '<tr><td colspan="6" class="loading-cell">Не удалось загрузить исходный массив.</td></tr>';
    statusText.textContent = 'Ошибка источника';
    return;
  }

  const filteredOrders = orders.filter((item) => item?.order?.num !== EXCLUDED_ORDER_NUMBER);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredOrders));
    statusText.textContent = 'Сохранено в localStorage';
    saveMessage.textContent = `Готово: сохранено ${filteredOrders.length} из ${orders.length} заказов. Исключён № ${EXCLUDED_ORDER_NUMBER}.`;
  } catch (error) {
    statusText.textContent = 'Ошибка сохранения';
    saveMessage.textContent = 'Браузер не разрешил записать данные в localStorage. Проверьте настройки хранилища.';
    console.error('Не удалось сохранить заказы:', error);
  }

  sourceCount.textContent = String(orders.length).padStart(2, '0');
  savedCount.textContent = String(filteredOrders.length).padStart(2, '0');
  preview.replaceChildren();

  orders.forEach((item) => {
    const row = document.createElement('tr');
    const number = item?.order?.num ?? 'Без номера';
    row.append(
      cell(number),
      cell(`${item?.user?.name ?? ''} ${item?.user?.surname ?? ''}`.trim()),
      cell(item?.order?.order_date),
      cell(item?.order?.delivery_type),
      cell(money(item?.order?.total_price), 'align-right'),
    );
    const status = cell(number === EXCLUDED_ORDER_NUMBER ? 'Исключён' : 'Сохранён');
    status.classList.add(number === EXCLUDED_ORDER_NUMBER ? 'status-excluded' : 'status-saved');
    row.append(status);
    if (number === EXCLUDED_ORDER_NUMBER) row.classList.add('row-excluded');
    preview.append(row);
  });
})();
