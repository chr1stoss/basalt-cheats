'use strict';

(() => {
  const STORAGE_KEY = 'practice24-orders';
  const list = document.querySelector('#orders-list');
  const search = document.querySelector('#order-search');
  const resultCount = document.querySelector('#result-count');
  const money = (value) => new Intl.NumberFormat('ru-RU', {
    style: 'currency', currency: 'RUB', maximumFractionDigits: 0,
  }).format(Number(value) || 0);

  let storedOrders = [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    storedOrders = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(storedOrders)) storedOrders = [];
  } catch (error) {
    console.error('Не удалось прочитать localStorage:', error);
    storedOrders = [];
  }

  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = String(text);
    return node;
  };

  const addPair = (parent, label, value) => {
    const item = make('div', 'detail-pair');
    item.append(make('span', 'detail-label', label), make('b', 'detail-value', value || '—'));
    parent.append(item);
  };

  function render() {
    const query = search.value.trim().toLocaleLowerCase('ru-RU');
    const visibleOrders = storedOrders.filter((item) => {
      const customer = `${item?.user?.name ?? ''} ${item?.user?.surname ?? ''}`;
      const number = item?.order?.num ?? '';
      return `${customer} ${number}`.toLocaleLowerCase('ru-RU').includes(query);
    });
    resultCount.textContent = `${visibleOrders.length} ${visibleOrders.length === 1 ? 'заказ' : 'заказов'}`;
    list.replaceChildren();

    if (!storedOrders.length) {
      const empty = make('div', 'empty-state');
      empty.append(make('h2', '', 'Пока нет сохранённых заказов'), make('p', '', 'Сначала откройте index.html, чтобы отфильтровать исходный массив и записать его в localStorage.'), make('a', 'button button-primary', 'Вернуться к данным'));
      empty.querySelector('a').href = 'index.html';
      list.append(empty);
      return;
    }
    if (!visibleOrders.length) {
      list.append(make('div', 'empty-state', 'По вашему запросу ничего не найдено.'));
      return;
    }

    visibleOrders.forEach((item, index) => {
      const card = make('article', 'order-card');
      const heading = make('div', 'order-card-head');
      const titleWrap = make('div', 'order-title-wrap');
      titleWrap.append(make('span', 'order-index', `ЗАПИСЬ ${String(index + 1).padStart(2, '0')}`), make('h2', '', `Заказ № ${item?.order?.num ?? '—'}`));
      heading.append(titleWrap, make('strong', 'order-total', money(item?.order?.total_price)));
      const meta = make('div', 'order-meta');
      meta.append(make('span', '', item?.order?.order_date ?? 'Дата не указана'), make('span', '', item?.order?.delivery_type ?? 'Способ доставки не указан'), make('span', 'discount-tag', `Скидка ${item?.order?.discount ?? '—'}`));
      const details = make('div', 'order-details');
      const customer = make('section', 'detail-section');
      customer.append(make('h3', '', 'Покупатель'));
      addPair(customer, 'Имя', `${item?.user?.name ?? ''} ${item?.user?.surname ?? ''}`.trim());
      addPair(customer, 'E-mail', item?.user?.email);
      addPair(customer, 'Телефон', item?.user?.phone);
      const address = make('section', 'detail-section');
      address.append(make('h3', '', 'Получение заказа'));
      addPair(address, 'Город', item?.order?.adress?.city);
      addPair(address, 'Улица', item?.order?.adress?.street);
      addPair(address, 'Дом', item?.order?.adress?.house);
      details.append(customer, address);
      const products = make('section', 'products-section');
      products.append(make('h3', '', `Товары · ${(item?.products ?? []).length}`));
      (Array.isArray(item?.products) ? item.products : []).forEach((product) => {
        const productRow = make('div', 'product-row');
        const productInfo = make('div', 'product-info');
        productInfo.append(make('b', '', product?.name ?? 'Товар без названия'), make('span', '', `${product?.brand || product?.firm || product?.model || product?.category || 'Товар'} · Артикул ${product?.articul ?? '—'}`));
        productRow.append(productInfo, make('strong', '', money(product?.price)));
        products.append(productRow);
      });
      card.append(heading, meta, details, products);
      list.append(card);
    });
  }

  search.addEventListener('input', render);
  render();
})();
