// 📌 1. ПРАВИЛО ІМЕНУВАННЯ ЗМІННИХ (МАПІНГ З HTML)
// При створенні змінних у JavaScript, які відповідають елементам інтерфейсу з HTML-атрибутами у форматі kebab-case (через дефіс, наприклад: specification-id, contract-type), суворо дотримуватися стилю camelCase для назв змінних (наприклад: specificationId, contractType).
// Мета: Зберігати пряму семантичну та логічну відповідність між розміткою та кодом, водночас не порушуючи правила синтаксису JavaScript для ідентифікаторів.



// 1. ЗМІННІ ТА ЕЛЕМЕНТИ DOM
// 1.1. Кнопки вкладок
// 1.2. Контейнери вмісту вкладок
// 1.3. Елементи вкладки "Товари"
// 1.4. Елементи вкладки "Контрагенти"
// 1.5. Елементи вкладки "Договори"
// 1.6. Елементи вкладки "Специфікації" (усередині договору)

// 2. ПЕРЕМИКАННЯ ВКЛАДОК
// 2.1. Перемикання активної вкладки — switchTab()
// 2.2. Обробники подій для кнопок вкладок та активація
// 2.3. Початкова активація вкладки "Договори" при завантаженні сторінки
// 3. ЛОГІКА РОБОТИ З ТОВАРАМИ

// 3.1. Відкриття модального вікна для створення товару — openAddProductModal()
// 3.2. Обробник кліку на кнопку "Додати товар"
// 3.3. Закриття модального вікна "Товари" — closeAddProductModal()
// 3.4. Обробник кліку на хрестик модального вікна "Товари"
// 3.5. Збір даних з форми товару — getProductFormData()
// 3.6. Відправка даних товару на сервер (POST / PUT) — sendProductOnServer()
// 3.7. Обробник кліку на кнопку "Зберегти" у модальному вікні товару
// 3.8. Завантаження всіх товарів з сервера (GET) — loadProducts()
// 3.9. Відображення списку товарів у вигляді таблиці — renderProducts()
// 3.10. Завантаження даних товару для редагування — loadProductDetalis()
// 3.11. Прив'язка подій до кнопок "Редагувати" у таблиці товарів — attachEditProductEvents()
// 3.12. Видалення товару на сервері (DELETE) — deleteProductOnServer()
// 3.13. Прив'язка подій до кнопок "Видалити" у таблиці товарів — attachDeleteProductEvents()

// 4. ЛОГІКА РОБОТИ З КОНТРАГЕНТАМИ
// 4.1. Відкриття модального вікна для створення контрагента — openAddCounterpartyModal()
// 4.2. Обробник кліку на кнопку "Додати Контрагента"
// 4.3. Закриття модального вікна "Контрагенти" — closeAddCounterpartyModal()
// 4.4. Обробник кліку на хрестик модального вікна "Контрагенти"
// 4.5. Збір даних з форми контрагента — getCounterpartyFormData()
// 4.6. Відправка даних контрагента на сервер (POST / PUT) — sendCounterpartyOnServer()
// 4.7. Обробник кліку на кнопку "Зберегти" у модальному вікні контрагента
// 4.8. Завантаження всіх контрагентів з сервера (GET) — loadCounterparties()
// 4.9. Відображення списку контрагентів у вигляді таблиці — renderCounterparties()
// 4.10. Завантаження даних контрагента для редагування — loadCounterpartyDetalis()
// 4.11. Прив'язка подій до кнопок "Редагувати" у таблиці контрагентів — attachEditCounterpartyEvents()
// 4.12. Видалення контрагента на сервері (DELETE) — deleteCounterpartyOnServer()
// 4.13. Прив'язка подій до кнопок "Видалити" у таблиці контрагентів — attachDeleteCounterpartyEvents()

// 5. ЛОГІКА РОБОТИ З ДОГОВОРАМИ
// 5.1. Відкриття модального вікна для створення договору — openAddContracttModal()
// 5.2. Обробник кліку на кнопку "Додати договір"
// 5.3. Закриття модального вікна "Договори" — closeAddContractModal()
// 5.4. Обробник кліку на хрестик модального вікна "Договори"
// 5.5. Збір даних з форми договору — getContractFormData()
// 5.6. Відправка даних договору на сервер (POST / PUT) — sendContractOnServer()
// 5.7. Обробник кліку на кнопку "Зберегти" у модальному вікні договору
// 5.8. Завантаження контрагентів для списку, що випадає — loadCounterpartiesForSelect()
// 5.9. Завантаження всіх договорів з сервера (GET) — loadContracts()
// 5.10. Відображення списку договорів у вигляді таблиці — renderContracts()
// 5.11. Завантаження даних договору за ID для редагування — loadContractDetails()
// 5.12. Прив'язка подій до кнопок "Редагувати" у таблиці договорів — attachEditContractEvents()

// 6. ЛОГІКА РОБОТИ ЗІ СПЕЦИФІКАЦІЯМИ
// 6.1. Оновлення стану поля курсу залежно від обраної валюти — updateCurrencyRateState()
// 6.2. Відкриття модального вікна створення/редагування специфікації — openAddSpecificationModal()
// 6.3. Обробник зміни значення валюти
// 6.4. Обробник кліку на кнопку "Додати специфікацію" у формі договору
// 6.5. Закриття модального вікна специфікацій — closeAddSpecificationModal()
// 6.6. Обробник кліку на хрестик модального вікна специфікацій
// 6.7. Завантаження товарів для списку, що випадає у специфікації — loadProductsForSelect()
// 6.8. Автозаповнення ціни при виборі товару — attachRowProductSelectEvent()
// 6.9. Розрахунок вартості конкретного рядка товару — calculateRowCost()
// 6.10. Прив'язка подій введення кількості, ціни та виклику оплат/відвантажень — attachRowEvents()
// 6.11. Динамічне додавання нового рядка товару — addNewSpecificationRow()
// 6.12. Ініціалізація подій для існуючих рядків таблиці
// 6.13. Перерахунок загальних підсумків специфікації — updateSpecificationTotals()
// 6.14. Збір даних специфікації для відправки — getSpecificationFormData()
// 6.15. Відправка даних специфікації на сервер (POST) — sendSpecificationOnServer()
// 6.16. Обробник кліку на кнопку "Зберегти специфікацію"
// 6.17. Завантаження та відображення специфікацій договору — loadContractSpecifications()
// 6.18. Прив'язка подій до кнопок керування специфікаціями — attachSpecificationActionEvents()
// 6.19. Видалення специфікації на сервері (DELETE) — deleteSpecificationOnServer()
// 6.20. Відображення підрахованих сум договору за валютами — updateContractTotalsDisplay()

// 7. ОПЛАТИ ТА ВІДВАНТАЖЕННЯ (МІНІ-ВІКНО)
// 7.1. Відкриття міні-вікна оплат і відвантажень для рядка товару — openPayShipModal()
// 7.2. Додавання рядка запису оплат/відвантажень у модальне вікно — addPayShipRowToModal()
// 7.3. Збереження даних з міні-вікна та оновлення підсумків



document.addEventListener('DOMContentLoaded', () => {


    // ===========================================================================================
    // 1. ЗМІННІ ТА ЕЛЕМЕНТИ DOM
    // ===========================================================================================

    // 1.1. Кнопки вкладок
    const btnTabHome = document.getElementById("btn-tab-home");
    const btnTabContracts = document.getElementById("btn-tab-contracts");
    const btnTabCounterparties = document.getElementById("btn-tab-counterparties");
    const btnTabProducts = document.getElementById("btn-tab-products");

    // 1.2. Контейнери вмісту вкладок
    const boxTabHome = document.getElementById("tab-home");
    const boxTabContracts = document.getElementById("tab-contracts");
    const boxTabCounterparties = document.getElementById("tab-counterparties");
    const boxTabProducts = document.getElementById("tab-products");

    // 1.3. Елементи вкладки "Товари"
    const btnOpenModalProduct = document.getElementById('btn-open-modal-product');
    const btnCloseModalProduct = document.getElementById('btn-close-modal-product');
    const modalAddProduct = document.getElementById('modal-add-product');
    const formAddProduct = document.getElementById('form-add-product');
    const btnSaveProduct = document.getElementById('btn-save-product');
    const modalProductTitle = document.getElementById('modal-product-title');

    // 1.4. Елементи вкладки "Контрагенти"
    const btnOpenModalCounterparty = document.getElementById('btn-open-modal-counterparty');
    const btnCloseModalCounterparty = document.getElementById('btn-close-modal-counterparty');
    const formAddCounterparty = document.getElementById('form-add-counterparty');
    const modalCounterpartyTitle = document.getElementById('modal-counterparty-title');
    const modalAddCounterparty = document.getElementById('modal-add-counterparty');
    const btnSaveCounterparty = document.getElementById('btn-save-counterparty');

    // 1.5. Елементи вкладки "Договори"
    const btnOpenModalContract = document.getElementById('btn-open-modal-contract');
    const btnCloseModalContract = document.getElementById('btn-close-modal-contract');
    const formAddContract = document.getElementById('form-add-contract');
    const modalContractTitle = document.getElementById('modal-contract-title');
    const modalAddcontract = document.getElementById('modal-add-contract');
    const btnSaveContract = document.getElementById('btn-save-contract');

    // 1.6. Елементи вкладки "Специфікації" (усередині договору)
    const btnOpenModalSpecification = document.getElementById('btn-add-specification');
    const btnCloseModalSpecification = document.getElementById('btn-close-modal-specification');
    const modalAddSpecification = document.getElementById('modal-add-specification');
    const formAddSpecification = document.getElementById('form-add-specification');

    // 1.7. Елементи валюти та курсу
    const selectSpecCurrency = document.getElementById('spec-currency');
    const inputSpecCurrencyRate = document.getElementById('spec-currency-rate');

    // 1.8. Масив для зберігання завантажених товарів та їх цін
    let productsCache = [];
    // 1.9. КЕШ ДЛЯ ДОГОВОРІВ. Використовуєтьсч
    let contractsCacheList = [];
    let currentFilteredContracts = [];
    let deadlinesCacheList = [];

    // 1.10. Елементи вкладки "Адмін"
    const btnAdminTab = document.getElementById('btn-tab-admin');
    const adminTab = document.getElementById('tab-admin');
    const adminContainer = document.getElementById('admin-users-container');
    const btnAdminSubtabUsers = document.getElementById('btn-admin-subtab-users');
    const btnAdminSubtabLogs = document.getElementById('btn-admin-subtab-logs');
    const adminSubtabUsers = document.getElementById('admin-subtab-users');
    const adminSubtabLogs = document.getElementById('admin-subtab-logs');
    const btnAdminSubtabBackups = document.getElementById('btn-admin-subtab-backups');
    const adminSubtabBackups = document.getElementById('admin-subtab-backups');

    // ===========================================================================================
    // 2. ПЕРЕМИКАННЯ ВКЛАДОК
    // ===========================================================================================

    // 2.1. Функція перемикання активної вкладки
    function switchTab(activePane, activeBtn) {
        document.querySelectorAll('.tab-content').forEach((el) => {
            el.style.display = 'none';
            el.classList.remove('active');
        });

        if (activePane) {
            activePane.style.display = 'block';
            activePane.classList.add('active');
        }

        // Знімаємо клас 'active' з усіх кнопок вкладок
        const allTabButtons = document.querySelectorAll('#nav-tabs button');
        allTabButtons.forEach(btn => btn.classList.remove('active'));

        // Додаємо клас 'active' тій кнопці, яку щойно натиснули
        if (activeBtn) {
            activeBtn.classList.add('active');
        }
    }
    // -----------------------------------------------------------------------------------------------

    // 2.2. Обробники подій для кнопок вкладок та початкова активація
    btnTabHome.addEventListener("click", function () {
        switchTab(boxTabHome, this);
        loadDashboardDeadlines(); // <--- Викликаємо завантаження дедлайнів при переході на Головну
    });

    btnTabContracts.addEventListener("click", function () {
        switchTab(boxTabContracts, this);
        loadContracts();
    });

    btnTabCounterparties.addEventListener("click", function () {
        switchTab(boxTabCounterparties, this);
        loadCounterparties();
    });

    btnTabProducts.addEventListener("click", function () {
        switchTab(boxTabProducts, this);
        loadProducts();
    });
    // -----------------------------------------------------------------------------------------------


    // 2.3. Початкова активація вкладки "Товари" при завантаженні сторінки
    switchTab(boxTabHome);
    loadContracts();
    loadDashboardDeadlines();
    // -----------------------------------------------------------------------------------------------

    // 2.4. Активація захисту полів контрагентів: дозволяє швидкий пошук через datalist,
    //      але запобігає випадковому ручному редагуванню чи введенню стороннього тексту (опечаток/пробілів)
    setupProtectedDatalist('counterparty-1', 'counterparties-list');
    setupProtectedDatalist('counterparty-2', 'counterparties-list');
    // ----------------------------------------------------------------------------------------------------



    // ===========================================================================================
    // 3. ЛОГІКА РОБОТИ З ТОВАРАМИ
    // ===========================================================================================

    // 3.1. Функція відкриття модального вікна для створення товару
    function openAddProductModal() {
        if (formAddProduct) {
            formAddProduct.reset();
        }
        if (modalProductTitle) {
            modalProductTitle.innerText = "Додати новий товар";
        }
        document.getElementById('product-id').value = '';
        modalAddProduct.showModal();
    }
    // -----------------------------------------------------------------------------------------------

    // 3.2. Обробник кліку на кнопку "Додати товар"
    btnOpenModalProduct.addEventListener('click', () => {
        openAddProductModal();
    });
    // -----------------------------------------------------------------------------------------------

    // 3.3. Функція закриття модального вікна Товари
    function closeAddProductModal() {
        modalAddProduct.close();
    }
    // -----------------------------------------------------------------------------------------------

    // 3.4. Обробник кліку на хрестик модального вікна Товари
    btnCloseModalProduct.addEventListener('click', closeAddProductModal);
    // -----------------------------------------------------------------------------------------------

    // 3.5. Функція збору даних з форми товару
    function getProductFormData() {

        // Збираємо всі поля форми у спеціальний об'єкт FormData
        const formData = new FormData(formAddProduct);
        const productData = Object.fromEntries(formData.entries());

        // Нормалізуємо ціну (підтримуємо як 'price', так і 'product-price')
        const priceKey = productData.hasOwnProperty('product-price') ? 'product-price' : 'price';

        if (productData[priceKey]) {
            // Видаляємо пробіли, нерозривні пробіли (\xa0) та замінюємо кому на крапку
            productData[priceKey] = productData[priceKey].toString().replace(/\s/g, '').replace(',', '.');
        }
        return productData;
    }
    // -----------------------------------------------------------------------------------------------

    // 3.6. Відправка даних створеного або відредагованого товару на сервер (POST / PUT)
    async function sendProductOnServer(productData) {
        try {
            const productId = productData['product-id'];

            let method;
            let url;

            if (productId) {
                method = 'PUT';
                url = `/api/products/${productId}`;
            } else {
                method = 'POST';
                url = '/api/products';
            }

            const response = await fetch(url, {
                method: method,
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(productData)
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                const reqId = extractRequestId(response, errorData);
                const baseMsg = errorData.error || `Помилка сервера: ${response.status}`;
                throw new Error(formatErrorWithReq(baseMsg, reqId));
            }

            const result = await response.json();
            return result;
        } catch (error) {
            console.error('Помилка при збереженні товару:', error);
            alert(`Не вдалося зберегти товар:\n${error.message}`);
            return null;
        }
    }
    // -----------------------------------------------------------------------------------------------

    // 3.7. Обробник кліку на кнопку "Зберегти" у модальному вікні Товар
    if (btnSaveProduct) {
        btnSaveProduct.addEventListener('click', async () => {
            const productData = getProductFormData();
            const result = await sendProductOnServer(productData);

            if (result) {
                closeAddProductModal();
                await loadProducts();
                showToast(result.message);
            }
        });
    }
    // -----------------------------------------------------------------------------------------------

    // 3.8. Функція завантаження всіх товарів з сервера (GET)
    async function loadProducts() {
        try {
            const response = await fetch('/api/products');
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                const reqId = extractRequestId(response, errorData);
                throw new Error(formatErrorWithReq(errorData.error || 'Помилка завантаження товарів', reqId));
            }
            const products = await response.json();
            renderProducts(products);
        } catch (error) {
            console.error('Помилка:', error);
        }
    }
    // -----------------------------------------------------------------------------------------------

    // 3.9. Функція відображення списку товарів у вигляді таблиці
    function renderProducts(products) {
        const container = document.getElementById('products-list-container');
        container.innerHTML = '';

        if (products.length === 0) {
            container.innerHTML = '<p>Товари відсутні</p>';
            return;
        }

        const table = document.createElement('table');

        table.innerHTML = `
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Назва товару</th>
                    <th>Ціна</th>
                    <th>Редагувати</th>
                    <th>Видалити</th>
                </tr>
            </thead>
            <tbody></tbody>
        `;

        const tbody = table.querySelector('tbody');

        products.forEach(i => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${i.id}</td>
                <td>${i.product_name}</td>
                <td>${String(i.product_price).replace('.', ',')}</td>
                <td>
                    <button class="btn-edit-product" data-id="${i.id}">Редагувати</button>                    
                </td>
                <td>
                    <button class="btn-delete-product" data-id="${i.id}">Видалити</button>
                </td>
            `;
            tbody.appendChild(row);
        });

        container.appendChild(table);

        attachEditProductEvents(container);
        attachDeleteProductEvents(container);
    }
    // -----------------------------------------------------------------------------------------------

    // 3.10. Функція завантаження даних одного товару для редагування (GET) та відкриття модального вікна
    async function loadProductDetalis(productId) {
        try {
            const response = await fetch(`/api/products/${productId}`);
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                const reqId = extractRequestId(response, errorData);
                throw new Error(formatErrorWithReq(errorData.error || 'Помилка завантаження даних товару', reqId));
            }
            const product = await response.json();

            if (modalProductTitle) {
                modalProductTitle.innerText = "Редагувати товар";
            }

            document.getElementById('product-id').value = product.id;
            document.getElementById('product-name').value = product.product_name;
            document.getElementById('product-price').value = product.product_price;

            modalAddProduct.showModal();
        } catch (error) {
            console.error('Помилка:', error);
            alert(`Не вдалося завантажити дані товару з бази: ${error.message}`);
        }
    }
    // -----------------------------------------------------------------------------------------------

    // 3.11. Прив'язка подій до кнопок "Редагувати" у таблиці
    function attachEditProductEvents(container) {
        const editButtons = container.querySelectorAll('.btn-edit-product');
        editButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const productId = btn.getAttribute('data-id');
                loadProductDetalis(productId);
            });
        });
    }
    // -----------------------------------------------------------------------------------------------

    // 3.12. Функція відправки DELETE-запиту на сервер для видалення товару
    async function deleteProductOnServer(productId) {
        try {
            const response = await fetch(`/api/products/${productId}`, {
                method: 'DELETE'
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                const reqId = extractRequestId(response, errorData);
                const baseMsg = errorData.error || 'Помилка при видаленні товару';
                throw new Error(formatErrorWithReq(baseMsg, reqId));
            }

            loadProducts();
        } catch (error) {
            console.error('Помилка видалення:', error);
            alert(`Не вдалося видалити товар: ${error.message}`);
        }
    }
    // -----------------------------------------------------------------------------------------------

    // 3.13. Прив'язка подій до кнопок "Видалити" у таблиці
    function attachDeleteProductEvents(container) {
        const deleteButtons = container.querySelectorAll('.btn-delete-product');
        deleteButtons.forEach(button => {
            button.addEventListener('click', function () {
                const productId = this.getAttribute('data-id');
                if (confirm('Ви дійсно бажаєте видалити цей товар?')) {
                    deleteProductOnServer(productId);
                }
            });
        });
    }
    // -----------------------------------------------------------------------------------------------

    // ===========================================================================================
    // 4. ЛОГІКА РОБОТИ З КОНТРАГЕНТИ
    // ===========================================================================================

    // 4.1. Функція відкриття модального вікна для створення товару

    function openAddCounterpartyModal() {
        if (formAddCounterparty) {
            formAddCounterparty.reset();
        }
        if (modalCounterpartyTitle) {
            modalCounterpartyTitle.innerText = "Додати контрагента"
        }
        document.getElementById('counterparty-id').value = '';
        modalAddCounterparty.showModal();
    }
    // -----------------------------------------------------------------------------------------------

    // 4.2 Обробник кліку на кнопку "Додати Контрагента"
    btnOpenModalCounterparty.addEventListener('click', () => {
        openAddCounterpartyModal();
    })
    // -----------------------------------------------------------------------------------------------

    // 4.3. НОВИЙ ОБРОБНИК: Кнопка швидкого додавання контрагента всередині форми створення/редагування договору
    const btnQuickAddCounterparty = document.getElementById('btn-quick-add-counterparty');
    if (btnQuickAddCounterparty) {
        btnQuickAddCounterparty.addEventListener('click', () => {
            openAddCounterpartyModal();
        });
    }
    // -----------------------------------------------------------------------------------------------------------

    // 4.4. Функція закриття модального вікна Контрагенти
    function closeAddCounterpartyModal() {
        modalAddCounterparty.close();
    }
    // -----------------------------------------------------------------------------------------------

    // 4.5. Обробник кліку на хрестик модального вікна Контрагенти
    btnCloseModalCounterparty.addEventListener('click', closeAddCounterpartyModal);
    // -----------------------------------------------------------------------------------------------

    // 4.6. Функція збору даних з форми Контрагента
    function getCounterpartyFormData() {
        // Збираємо всі поля форми Контрагента (з атрибутом name) у спеціальний об'єкт FormData
        const formData = new FormData(formAddCounterparty);

        // formData.entries() розпаковує дані у список пар [ключ, значення],
        // Object.fromEntries() збирає їх у звичайний об'єкт JavaScript { ключ: значення }
        const counterpartyData = Object.fromEntries(formData.entries());

        // Очищаємо ЄДРПОУ від зайвих пробілів по краях (якщо вони є)
        if (counterpartyData['counterparty-edrpou']) {
            counterpartyData['counterparty-edrpou'] = counterpartyData['counterparty-edrpou'].trim();

            const valEdrpou = counterpartyData['counterparty-edrpou'];

            // Перевіряємо, чи це число (тільки цифри) і чи правильна довжина
            if (!/^\d+$/.test(valEdrpou) || (valEdrpou.length !== 8 && valEdrpou.length !== 10)) {
                alert('Поле ЄДРПОУ (РНОКПП) повинно складатися ВИКЛЮЧНО з цифр і містити рівно 8 або 10 знаків!');
                return null; // Зупиняємо збереження
            }
        }

        // Перевірка ІПН (повинно бути рівно 10 або 12 цифр)
        if (counterpartyData['counterparty-ipn']) {
            counterpartyData['counterparty-ipn'] = counterpartyData['counterparty-ipn'].trim();

            const valIpn = counterpartyData['counterparty-ipn'];

            // Перевіряємо, чи це число (тільки цифри) і чи правильна довжина
            if (!/^\d+$/.test(valIpn) || (valIpn.length !== 10 && valIpn.length !== 12)) {
                alert('Поле ІПН повинно складатися ВИКЛЮЧНО з цифр і містити рівно 10 або 12 знаків!');
                return null; // Зупиняємо збереження
            }
        }

        return counterpartyData;
    }
    // -------------------------------------------------------------------------------------------------

    // 4.7. Відправка даних створеного або відредагованого Контрагента на сервер (POST / PUT)
    async function sendCounterpartyOnServer(counterpartyData) {
        try {

            // КЛІЄНТСЬКА ВАЛІДАЦІЯ: перевіряємо, чи заповнена назва контрагента
            const counterpartyName = counterpartyData['name'] || counterpartyData['counterparty-name'] || '';
            if (!counterpartyName.toString().trim()) {
                alert('Назва контрагента є обов\'язковою!');
                return null; // Зупиняємо виконання, ніякий запит на сервер не летить!
            }
            const counterpartyId = counterpartyData['counterparty-id'];

            let method;
            let url;

            // Якщо редагуємо існуючого контрагента
            if (counterpartyId) {
                method = 'PUT';
                url = `/api/counterparties/${counterpartyId}`;
            }
            // Якщо додаємо нового контрагента
            else {
                method = 'POST';
                url = '/api/counterparties';
            }

            const response = await fetch(url, {
                method: method,
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(counterpartyData)
            });

            if (!response.ok) {
                // Намагаємося прочитати деталі помилки від бекенда
                const errorData = await response.json().catch(() => ({}));
                const reqId = extractRequestId(response, errorData);
                const baseMsg = errorData.error || `Помилка сервера: ${response.status}`;
                throw new Error(formatErrorWithReq(baseMsg, reqId));
            }

            const result = await response.json();
            return result;

        }
        catch (error) {
            console.error('Помилка при збереженні контрагента:', error);
            // Виводимо реальний текст помилки від сервера у вікно попередження
            alert(`Не вдалося зберегти контрагента:\n${error.message}`);
            return null;
        }
    }
    // -------------------------------------------------------------------------------------------------

    // 4.8. Обробник кліку на кнопку "Зберегти" у модальному вікні
    if (btnSaveCounterparty) {
        // Перевіряємо, чи існує кнопка "Зберегти контрагента" на сторінці (щоб уникнути помилки, якщо елемент null)

        btnSaveCounterparty.addEventListener('click', async () => {
            // Додаємо слухач події кліку на кнопку збереження та робимо функцію асинхронною (async), щоб використовувати await

            // Зупиняємо стандартну поведінку форми/кнопки
            event.preventDefault();

            const counterpartyData = getCounterpartyFormData();
            // Викликаємо функцію збору даних з форми та зберігаємо отриманий об'єкт { ключ: значення } у змінну counterpartyData

            // Якщо валідація не пройшла (отримали null) — одразу виходимо.
            // Вікно НЕ закриється, дані залишаться на місці і не потрібно перезаповнювати форму!
            if (!counterpartyData) {
                return;
            }

            const result = await sendCounterpartyOnServer(counterpartyData);
            // Відправляємо зібрані дані на бекенд (Flask) через POST-запит та чекаємо (await) на відповідь сервера

            if (result) {
                // Перевіряємо, чи успішно пройшла відправка на сервер (якщо сервер повернув позитивну відповідь)

                closeAddCounterpartyModal();
                // Закриваємо модальне вікно додавання контрагента

                await loadCounterparties();

                // оновлюємо випадаючий список у формі договору миттєво після швидкого додавання контрагента
                await updateCounterpartiesDatalist();

                showToast(result.message || 'Контрагент успішно збережений!');
            }
        });
        // Закриваємо асинхронну функцію-обробник події кліку
    }
    // Закриваємо блок перевірки if (btnSaveCounterparty)
    // ----------------------------------------------------------------------------------------------------------------

    // 4.9. Функція завантаження всіх Контрагентів з сервера (GET)
    async function loadCounterparties() {
        try {
            const response = await fetch('/api/counterparties');
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                const reqId = extractRequestId(response, errorData);
                throw new Error(formatErrorWithReq(errorData.error || 'Помилка завантаження контрагентів', reqId));
            }
            const counterparties = await response.json();

            // Сортуємо масив контрагентів за зростанням ID перед відображенням
            counterparties.sort((a, b) => a.id - b.id);

            renderCounterparties(counterparties)
        }
        catch (error) {
            console.error('Помилка', error);
        }
    }
    // ---------------------------------------------------------------------------------------------------


    // 4.11. Функція відображення списку контрагентів у вигляді таблиці
    function renderCounterparties(counterparties) {
        const container = document.getElementById('counterparties-list-container');
        container.innerHTML = '';

        if (counterparties.length === 0) {
            container.innerHTML = '<p>Контрагенти відсутні</p>';
            return
        }

        const table = document.createElement('table')

        table.innerHTML = `
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Назва</th>
                    <th>ЄДРПОУ</th>
                    <th>ІПН</th>
                    <th>Контаки</th>
                    <th>Адреса</th>
                    <th>Редагувати</th>
                    <th>Видалити</th>
                </tr>
            </thead>
            <tbody></tbody>
        `;
        // Потрібно сформувати tbody та заповнити його data-рядками:
        const tbody = table.querySelector('tbody');

        counterparties.forEach(i => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${i.id}</td>
                <td>${i.counterparty_name || ''}</td>
                <td>${i.counterparty_edrpou || ''}</td>
                <td>${i.counterparty_ipn || ''}</td>

                <!-- Додані стилі, щоб відображалися переноси на наступний рядок при відображенні даних та задати ширину колонки -->
                <td style="white-space: pre-line; overflow-wrap: break-word; max-width: 500px;">${i.counterparty_contacts || ''}</td>
                <td style="white-space: pre-line; overflow-wrap: break-word; max-width: 400px;">${i.counterparty_adress || ''}</td>
                <td>
                    <button class="btn-edit-counterparty" data-id="${i.id}">Редагувати</button>                    
                </td>
                <td>
                    <button class="btn-delete-counterparty" data-id="${i.id}">Видалити</button>
                </td>
            `;
            tbody.appendChild(row);
        });

        container.appendChild(table);
        attachEditCounterpartyEvents(container);
        attachDeleteCounterpartyEvents(container)
    }
    // ------------------------------------------------------------------------------------------------------

    // 4.12. Функція завантаження даних одного Контрагента для редагування (GET) та відкриття модального вікна
    async function loadCounterpartyDetalis(counterpartyId) {
        try {
            const response = await fetch(`/api/counterparties/${counterpartyId}`);
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                const reqId = extractRequestId(response, errorData);
                throw new Error(formatErrorWithReq(errorData.error || 'Помилка завантаження даних контрагента', reqId));
            }
            const counterparty = await response.json();

            if (modalCounterpartyTitle) {
                modalCounterpartyTitle.innerText = "Редагування контрагента"
            }

            document.getElementById('counterparty-id').value = counterparty.id;
            document.getElementById('counterparty-name').value = counterparty.name;
            document.getElementById('counterparty-edrpou').value = counterparty.edrpou;
            document.getElementById('counterparty-ipn').value = counterparty.ipn;
            document.getElementById('counterparty-contacts').value = counterparty.contacts;
            document.getElementById('counterparty-adress').value = counterparty.adress;

            modalAddCounterparty.showModal();
        }
        catch (error) {
            console.error('Помилка:', error);
            alert(`Не вдалося завантажити дані контрагента з бази: ${error.message}`);
        }
    }
    // ---------------------------------------------------------------------------------------------

    // 4.13. Прив'язка подій до кнопок "Редагувати" Контрагента у таблиці

    function attachEditCounterpartyEvents(container) {
        const editButtons = container.querySelectorAll('.btn-edit-counterparty');
        editButtons.forEach(i => {
            i.addEventListener('click', () => {
                const counterpartyId = i.getAttribute('data-id');
                loadCounterpartyDetalis(counterpartyId);
            });
        });
    }
    // --------------------------------------------------------------------------------------

    // 4.14. Функція відправки DELETE-запиту на сервер для видалення контрагента
    async function deleteCounterpartyOnServer(counterpartyId) {
        try {
            const response = await fetch(`/api/counterparties/${counterpartyId}`, {
                method: 'DELETE'
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                const reqId = extractRequestId(response, errorData);
                const baseMsg = errorData.error || 'Помилка при видалені контрагента';
                throw new Error(formatErrorWithReq(baseMsg, reqId));
            }
            loadCounterparties(); // Цей рядок НЕ виконається, якщо була помилка
        } catch (error) {
            // 3. Сюди потрапляє об'єкт Error, який ми тільки-но створили через `throw`
            // error.message буде містити або text з Flask, або ваш дефолтний текст
            alert(`Не вдалося видалити контрагента: ${error.message}`);
        }
    }
    // ----------------------------------------------------------------------------------------

    // 4.15. Прив'язка подій до кнопок "Видалити" у таблиці Контрагенти

    // Оголошуємо функцію, яка приймає container (блок/контейнер, у якому лежить наша таблиця)
    function attachDeleteCounterpartyEvents(container) {

        // Знаходимо всі елементи з класом btn-delete-counterparty всередині container        
        const deleteButtons = container.querySelectorAll('.btn-delete-counterparty');

        // Перебираємо кожну знайдену кнопку з отриманого списку за допомогою циклу forEach
        deleteButtons.forEach(button => {

            // Вішаємо на поточну кнопку (button) слухач події "клік" (click)
            button.addEventListener('click', function () {

                // Отримуємо значення атрибута data-id кнопки, на яку клікнув користувач (this посилається на цю кнопку)
                const counterpartyId = this.getAttribute('data-id');

                // Показуємо вспливаюче вікно підтвердження (ОК / Скасувати). Якщо користувач натискає "ОК", confirm повертає true
                if (confirm('Ви дійсно бажаєте видалити цього контрагента?')) {

                    // Викликаємо функцію відправки DELETE-запиту на сервер, передаючи ID контрагента
                    deleteCounterpartyOnServer(counterpartyId);
                }
            }) // Закриваємо анонімну функцію-обробник та метод addEventListener
        }) // Закриваємо цикл forEach
    } // Закриваємо функцію attachDeleteCounterpartyEvents
    // --------------------------------------------------------------------------------------------

    // 4.10. Функція автоматичного оновлення <datalist> у формі договору без перезавантаження
    async function updateCounterpartiesDatalist() {
        try {
            const response = await fetch('/api/counterparties');
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                const reqId = extractRequestId(response, errorData);
                throw new Error(formatErrorWithReq(errorData.error || 'Помилка оновлення списку контрагентів', reqId));
            }

            const counterparties = await response.json();
            const counterpartiesList = document.getElementById('counterparties-list');
            if (counterpartiesList) {
                let optionsHtml = '';
                counterparties.forEach(i => {
                    const safeName = (i.counterparty_name || '').replace(/"/g, '"');
                    optionsHtml += `<option value="${safeName}">`;
                });
                counterpartiesList.innerHTML = optionsHtml;
            }
        } catch (error) {
            console.error('Помилка оновлення списку контрагентів для форми договору:', error);
        }
    }
    // -------------------------------------------------------------------------------------------------------


    // ===========================================================================================
    // 5. ЛОГІКА РОБОТИ З Договорами
    // ===========================================================================================

    // 5.1. Функція відкриття модального вікна для створення Договору    
    async function openAddContracttModal() {
        if (formAddContract) {
            formAddContract.reset();
        }
        if (modalContractTitle) {
            modalContractTitle.innerText = "Додати договір"
        }
        document.getElementById('contract-id').value = '';

        // Очищаємо реєстраційний номер для нового договору (він сформується після збереження)
        const regNumberInput = document.getElementById('reg-number-contract');
        if (regNumberInput) {
            regNumberInput.value = '';
            regNumberInput.disabled = true; // Робимо поле нередагованим
        }

        // ОЧИЩАЄМО специфікації та підсумки для нового договру ---
        const specContainer = document.getElementById('contract-specifications-container');
        if (specContainer) {
            specContainer.innerHTML = '<p>До цього договору поки немає доданих специфікацій.</p>';
        }

        // ОЧИЩЕННЯ ДОКУМЕНТІВ НОВОГО ДОГОВОРУ:
        const docsContainer = document.getElementById('contract-documents-list');
        if (docsContainer) {
            docsContainer.innerHTML = '<p style="font-size: 13px; color: #666;">Спочатку збережіть договір, щоб додавати документи.</p>';
        }

        // Скидаємо нулі у формі підсумків договору за валютами
        const zeroTotals = {
            'UAH': { total: 0, paid: 0, shipped: 0 },
            'USD': { total: 0, paid: 0, shipped: 0 },
            'EUR': { total: 0, paid: 0, shipped: 0 }
        };
        updateContractTotalsDisplay(zeroTotals);

        // Завантажуємо актуальний список контрагентів у селекти перед відкриттям вікна
        await loadCounterpartiesForSelect();

        modalAddcontract.showModal();
    }
    // ------------------------------------------------------------------------------------------

    // 5.2 Обробник кліку на кнопку "Додати договір"

    btnOpenModalContract.addEventListener('click', () => {
        openAddContracttModal();
    })
    // ---------------------------------------------------------------------------------------------

    // 5.3. Функція закриття модального вікна Договори
    function closeAddContractModal() {
        modalAddcontract.close();
    }
    // -----------------------------------------------------------------------------------------------

    // 5.4. Обробник кліку на хрестик модального вікна Контрагенти
    btnCloseModalContract.addEventListener('click', closeAddContractModal);
    // --------------------------------------------------------------------------------------------------

    // 5.5. Функція збору даних з форми Контрагента
    function getContractFormData() {
        // Збираємо всі поля форми Контрагента (з атрибутом name) у спеціальний об'єкт FormData
        const formData = new FormData(formAddContract);

        // formData.entries() розпаковує дані у список пар [ключ, значення],
        // Object.fromEntries() збирає їх у звичайний об'єкт JavaScript { ключ: значення }
        const contractData = Object.fromEntries(formData.entries());

        return contractData;
    }
    // -----------------------------------------------------------------------------------------------------

    // 5.6. Відправка даних створеного або відредагованого Контрагента на сервер (POST / PUT)
    async function sendContractOnServer(contractData) {
        try {
            const contractId = contractData['contract-id'];

            let method;
            let url;

            // Якщо редагуємо існуючий договір (тобто наявний ID)
            if (contractId) {
                method = 'PUT'
                url = `/api/contracts/${contractId}`;
            }

            // Якщо додаємо новий договір (тобто ID відсутній)
            else {
                method = 'POST';
                url = '/api/contracts';
            }

            const response = await fetch(url, {
                method: method,
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(contractData)
            });
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                const reqId = extractRequestId(response, errorData);
                if (response.status === 403) {
                    throw new Error(formatErrorWithReq('Недостатньо прав доступу для створення або редагування договору', reqId));
                }
                const baseMsg = errorData.error || `Помилка сервера: ${response.status}`;
                throw new Error(formatErrorWithReq(baseMsg, reqId));
            }

            const result = await response.json();
            return result;
        }
        catch (error) {
            console.error('Помилка при збережені договору:', error);
            alert(`Не вдалося зберегти договір: ${error.message}`);
            return null;
        }
    }
    // -------------------------------------------------------------------------------------------------            

    // 5.7. Обробник кліку на кнопку "Зберегти" у модальному вікні Договір
    if (btnSaveContract) {
        btnSaveContract.addEventListener('click', async () => {
            const contractData = getContractFormData();

            // === ДОДАНИЙ ЗАПОБІЖНИК ДЛЯ ЗАВЕРШЕНИХ / АРХІВНИХ ДОГОВОРІВ ===
            const contractStage = document.getElementById('contract-stage')?.value;
            const isArchived = document.getElementById('archival-contracts')?.checked;

            // Перевіряємо, чи користувач намагається зберегти договір як завершений або архівний
            if (contractStage === 'completed' || isArchived) {
                // Витягуємо суми із полів форми або розраховуємо з кешу/специфікацій,
                // але найпростіше і надійніше порівняти загальну суму та факти (оплачено/відвантажено)
                // Оскільки суми в формі договору розраховуються динамічно, візьмемо їх з DOM-елементів форми:
                const parseMoneyText = (elementId) => {
                    const text = document.getElementById(elementId)?.textContent || '0';
                    return parseFloat(text.replace(/\s/g, '').replace(',', '.')) || 0;
                };

                // Зчитуємо загальну суму, оплачено та відвантажено (наприклад, по UAH або загальні)
                // У нас є блоки по валютах (UAH, USD, EUR). Візьмемо UAH як базову або перевіримо загалом:
                const totalUah = parseMoneyText('sum-uah');
                const paidUah = parseMoneyText('paid-uah');
                const shippedUah = parseMoneyText('shipped-uah');

                const totalUsd = parseMoneyText('sum-usd');
                const paidUsd = parseMoneyText('paid-usd');
                const shippedUsd = parseMoneyText('shipped-usd');

                const totalEur = parseMoneyText('sum-eur');
                const paidEur = parseMoneyText('paid-eur');
                const shippedEur = parseMoneyText('shipped-eur');

                // Перевіряємо, чи є десь незакриті повні розрахунки (якщо загальна сума більша за оплачене або відвантажене)
                const hasUnfinishedBusiness =
                    (totalUah > 0 && (paidUah < totalUah || shippedUah < totalUah)) ||
                    (totalUsd > 0 && (paidUsd < totalUsd || shippedUsd < totalUsd)) ||
                    (totalEur > 0 && (paidEur < totalEur || shippedEur < totalEur));

                if (hasUnfinishedBusiness) {
                    const confirmMessage = "Ви зберігаєте договір як архівний або як завершений, однак оплати або відвантаження не здійснені повністю.\n\nБажаєте продовжити збереження?";
                    if (!confirm(confirmMessage)) {
                        return; // Зупиняємо збереження, повертаємо користувача до редагування
                    }
                }
            }
            // ===============================================================

            // Примусово додаємо реєстраційний номер з інпуту (навіть якщо він заблокований / disabled)
            const regNumberInput = document.getElementById('reg-number-contract');
            if (regNumberInput) {
                contractData['reg-number-contract'] = regNumberInput.value;
            }

            const result = await sendContractOnServer(contractData);

            if (result) {
                // Перевіряємо, чи це новий договір (у формі ще не було ID)
                const existingId = document.getElementById('contract-id').value;
                const newId = result.id || result.contract_id;

                // Якщо сервер успішно повернув новий ID (договір щойно створено) і при цьому у формі ще не було
                // попереднього ID (тобто це створення нового договору, а не редагування існуючого
                if (newId && !existingId) {
                    // Записуємо отриманий ID у форму
                    document.getElementById('contract-id').value = newId;

                    // ГЕНЕРАЦІЯ РЕЄСТРАЦІЙНОГО НОМЕРА БР
                    const currentYear = new Date().getFullYear().toString().slice(-2); // "26"
                    const generatedRegNumber = `БР-${newId}/${currentYear}`;

                    // Якщо такий елемент (поле вводу з цим ID) існує
                    if (regNumberInput) {
                        // Записати згенерований текст (наприклад, БР-20/26) всередину цього поля введення на формі,
                        // щоб він з'явився на екрані для користувача
                        regNumberInput.value = generatedRegNumber;
                    }

                    // Зберігаємо згенерований номер у базу даних другим тихим запитом, 
                    // щоб він записався в колонку reg_number_contract_db і не зникав
                    contractData['contract-id'] = newId;
                    contractData['reg-number-contract'] = generatedRegNumber;
                    await sendContractOnServer(contractData);
                }

                // Виводимо повідомлення про успішне збереження
                showToast(result.message || 'Договір успішно збережений!');

                // Оновлюємо список договорів
                await loadContracts();
            }
        });
    }
    // ----------------------------------------------------------------------------------------------------

    // 5.8. Функція завантаження контрагентів для випадаючих списків у формі створення договору
    async function loadCounterpartiesForSelect() {
        try {
            const response = await fetch('/api/counterparties');
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                const reqId = extractRequestId(response, errorData);
                throw new Error(formatErrorWithReq(errorData.error || 'Помилка завантаження списку контрагентів', reqId));
            }

            const counterparties = await response.json();

            // Знаходимо єдиний counterpartiesList за його id
            const counterpartiesList = document.getElementById('counterparties-list');

            if (counterpartiesList) {
                let optionsHtml = '';
                counterparties.forEach(i => {
                    // Для кожного контрагента створюємо HTML-тег <option> з його назвою.
                    // Оператор += дописує (додає) новий варіант до вже існуючого рядка.
                    // Безпечно замінюємо подвійні лапки на ", щоб браузер не обрізав назву
                    const safeName = (i.counterparty_name || '').replace(/"/g, '&quot');
                    optionsHtml += `<option value="${safeName}">`;
                });

                counterpartiesList.innerHTML = optionsHtml;
            }
        }
        catch (error) {
            console.error('Помилка при завантаженні контрагентів для селекту:', error);
        }
    }
    // -------------------------------------------------------------------------------------------------

    // 5.9. Функція завантаження всіх Договорів з сервера (GET)
    async function loadContracts() {
        try {
            const response = await fetch('/api/contracts');
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                const reqId = extractRequestId(response, errorData);
                throw new Error(formatErrorWithReq(errorData.error || 'Помилка завантаження договорів', reqId));
            }
            const contracts = await response.json();

            // Сортуємо масив договорів за зростанням ID перед відображенням
            contracts.sort((a, b) => a.id - b.id);

            contractsCacheList = contracts; // Зберігаємо договори в кеш

            populateUserFilterOptions(contractsCacheList); // Заповнюємо випадаючий список унікальними користувачами для фільтрації

            applyContractFilter(); // Запускаємо фільтрацію/відображення договорів

        } catch (error) {
            console.error('Помилка:', error);
        }
    }
    // ------------------------------------------------------------------------------------------------------

    // 5.10 Функція застосування фільтрів
    function applyContractFilter() {
        const filterSelect = document.getElementById('filter-contract-stage');
        const selectedStage = filterSelect ? filterSelect.value : '';

        const userSelect = document.getElementById('filter-contract-user');
        const selectedUser = userSelect ? userSelect.value : '';

        // Отримуємо стан чекбокса «Показувати архівні» над таблицею
        const archiveCheckbox = document.getElementById('filter-contract-archive');
        const showArchived = archiveCheckbox ? archiveCheckbox.checked : false;

        // Отримуємо текст із поля пошуку
        const searchText = document.getElementById('filter-contract-search')?.value.toLowerCase().trim() || '';

        // Елемент для виведення кількості архівних
        const countBadge = document.getElementById('archived-count-badge');

        // 1. Починаємо з повного кешу договорів
        let filtered = contractsCacheList;

        // 2. Фільтр за станом (stage)
        if (selectedStage) {
            filtered = filtered.filter(i => i.contract_stage === selectedStage);
        }

        // 3. Фільтр за користувачем
        if (selectedUser) {
            filtered = filtered.filter(i => i.user === selectedUser);
        }

        // 4. Фільтр за типом договору
        const typeSelect = document.getElementById('filter-contract-type');
        const selectedType = typeSelect ? typeSelect.value : '';
        if (selectedType) {
            filtered = filtered.filter(i => i.contract_type === selectedType);
        }

        // 4. Пошук за текстом (по всіх полях)
        if (searchText) {
            filtered = filtered.filter(i => {
                return (
                    (i.reg_number && i.reg_number.toLowerCase().includes(searchText)) ||
                    (i.agreement_number && i.agreement_number.toLowerCase().includes(searchText)) ||
                    (i.contract_number && i.contract_number.toLowerCase().includes(searchText)) ||
                    (i.counterparty_1 && i.counterparty_1.toLowerCase().includes(searchText)) ||
                    (i.counterparty_2 && i.counterparty_2.toLowerCase().includes(searchText)) ||
                    (i.contract_date && i.contract_date.toLowerCase().includes(searchText)) ||
                    (i.end_date && i.end_date.toLowerCase().includes(searchText)) ||
                    (i.contract_stage && i.contract_stage.toLowerCase().includes(searchText)) ||
                    (i.user && i.user.toLowerCase().includes(searchText))
                );
            });
        }

        // Фільтр за валютою
        const currencySelect = document.getElementById('filter-contract-currency');
        const selectedCurrency = currencySelect ? currencySelect.value : '';
        if (selectedCurrency) {
            filtered = filtered.filter(i => (i.currency || 'UAH').toUpperCase() === selectedCurrency);
        }

        // 5. Фільтрація за періодом дат
        const contractDateFrom = document.getElementById('filter-contract-date-from')?.value;
        const contractDateTo = document.getElementById('filter-contract-date-to')?.value;
        const endDateFrom = document.getElementById('filter-end-date-from')?.value;
        const endDateTo = document.getElementById('filter-end-date-to')?.value;

        if (contractDateFrom) {
            filtered = filtered.filter(i => i.contract_date && i.contract_date >= contractDateFrom);
        }
        if (contractDateTo) {
            filtered = filtered.filter(i => i.contract_date && i.contract_date <= contractDateTo);
        }
        if (endDateFrom) {
            filtered = filtered.filter(i => i.end_date && i.end_date >= endDateFrom);
        }
        if (endDateTo) {
            filtered = filtered.filter(i => i.end_date && i.end_date <= endDateTo);
        }

        // 6. РАХУЄМО КІЛЬКІСТЬ АРХІВНИХ ТІЛЬКИ З ПОВНІСТЮ ВІДФІЛЬТРОВАНОГО СПИСКУ
        const archivedCount = filtered.filter(i => i.is_archived).length;

        // 7. Керуємо відображенням лічильника біля чекбокса
        if (countBadge) {
            if (!showArchived && archivedCount > 0) {
                countBadge.textContent = `(${archivedCount} дог.)`;
                countBadge.style.display = 'inline';
            } else {
                countBadge.textContent = '';
                countBadge.style.display = 'none';
            }
        }

        // 8. Відсікаємо або залишаємо архівні залежно від галочки «Архів» для таблиці
        let displayList = filtered;
        if (!showArchived) {
            displayList = displayList.filter(i => !i.is_archived);
        }

        // 9. Сортування за датою закінчення
        const sortSelect = document.getElementById('sort-contracts-end-date');
        const sortValue = sortSelect ? sortSelect.value : '';

        if (sortValue) {
            displayList.sort((a, b) => {
                const dateA = a.end_date ? new Date(a.end_date) : (sortValue === 'asc' ? new Date('9999-12-31') : new Date('1970-01-01'));
                const dateB = b.end_date ? new Date(b.end_date) : (sortValue === 'asc' ? new Date('9999-12-31') : new Date('1970-01-01'));

                if (sortValue === 'asc') {
                    return dateA - dateB;
                } else {
                    return dateB - dateA;
                }
            });
        }

        // 10. Сортування за датою договору
        const sortDateSelect = document.getElementById('sort-contracts-date');
        const sortDateValue = sortDateSelect ? sortDateSelect.value : '';

        if (sortDateValue) {
            displayList.sort((a, b) => {
                const dateA = a.contract_date ? new Date(a.contract_date) : (sortDateValue === 'asc' ? new Date('9999-12-31') : new Date('1970-01-01'));
                const dateB = b.contract_date ? new Date(b.contract_date) : (sortDateValue === 'asc' ? new Date('9999-12-31') : new Date('1970-01-01'));

                if (sortDateValue === 'asc') {
                    return dateA - dateB;
                } else {
                    return dateB - dateA;
                }
            });
        }

        currentFilteredContracts = displayList; // Зберігаємо для експорту в Excel
        renderContracts(displayList); // Рендеримо фінальний список у таблицю

        // ПЕРЕРАХОВУЄМО КАРТКИ І ЛІЧИЛЬНИК ЛИШЕ ДЛЯ ТОГО, ЩО РЕАЛЬНО ВИВЕДЕНО НА ЕКРАН:
        calculateTableTotals(displayList);
    }
    // -----------------------------------------------------------------------------------------------

    // 5.11. Функція заповнення випадаючого списку користувачів для фільтра договорів за користувачами
    function populateUserFilterOptions(contracts) {
        const userSelect = document.getElementById('filter-contract-user');
        if (!userSelect) return;

        // Зберігаємо поточне вибране значення, щоб воно не скидалося при перезавантаженні списку
        const currentValue = userSelect.value;

        // Збираємо унікальні імена користувачів із масиву договорів
        // Використовуємо Set, щоб уникнути дублікатів, і фільтруємо порожні значення (null / undefined / '')
        const uniqueUsers = [...new Set(contracts.map(i => i.user).filter(Boolean))];

        // Сортуємо імена за алфавітом для зручності
        uniqueUsers.sort();

        // Формуємо HTML для селекта (починаючи з опції "Усі користувачі")
        let optionsHtml = '<option value="">Усі користувачі</option>';
        uniqueUsers.forEach(userName => {
            optionsHtml += `<option value="${userName}">${userName}</option>`;
        });

        userSelect.innerHTML = optionsHtml;

        // Відновлюємо вибране значення, якщо воно все ще є в списку
        if (uniqueUsers.includes(currentValue)) {
            userSelect.value = currentValue;
        }
    }
    // ----------------------------------------------------------------------------------------------

    // 5.12. Функція відображення списку договорів у вигляді таблиці
    function renderContracts(contracts) {
        const container = document.getElementById('contracts-list-container');
        container.innerHTML = '';

        if (contracts.length === 0) {
            container.innerHTML = '<p>Договори відсутні</p>';
            return;
        }



        // ДОДАЄМО СЛОВНИК
        const stageTranslations = {
            "concluding": "Укладання",
            "active": "Діючий",
            "without_support": "Діючий (без супроводу)",
            "completed": "Завершений"
        };
        // Словник для красивого відображення типів договорів
        const contractTypeTranslations = {
            "buyers": "З покупцями",
            "suppliers": "З постачальниками",
            "lease": "Оренда",
            "financial_aid": "Фін. допомога",
            "nda": "NDA",
            "memorandum": "Меморандум"
        };

        const table = document.createElement('table');
        table.innerHTML = `
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Реєстр. № дог.</th>
                    <th>Номер угоди</th>
                    <th>Номер договору</th>
                    <th>Тип договору</th>
                    <th>Контрагент 1</th>
                    <th>Контрагент 2</th>
                    <th>Дата дог.</th>
                    <th>Дата закінчення</th>
                    <th>Статус</th>
                    <th>Валюта</th>
                    <th>Сума договору</th>
                    <th>Оплачено</th>
                    <th>Відвантажено</th>
                    <th>Користувач</th>
                    <th>Редагувати</th>
                    <th>Видалити</th>
                </tr>
            </thead>
            <tbody></tbody>
            
        `;

        const tbody = table.querySelector('tbody');

        contracts.forEach(i => {

            // ПЕРЕКЛАДАЄМО СТАТУС ДЛЯ КОЖНОГО ДОГОВОРУ
            const displayStage = stageTranslations[i.contract_stage] || i.contract_stage || '';

            // Перекладаємо тип договору для таблиці
            const displayType = contractTypeTranslations[i.contract_type] || i.contract_type || '';

            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${i.id}</td>
                <td>${i.reg_number || ''}</td>
                <td>${i.agreement_number || ''}</td>
                <td>${i.contract_number || ''}</td>
                <td>${displayType}</td>
                <td>${i.counterparty_1 || ''}</td>
                <td>${i.counterparty_2 || ''}</td>
                <td>${formatDateUA(i.contract_date) || ''}</td>
                <td>${formatDateUA(i.end_date) || ''}</td>
                <td>${displayStage}</td> <!-- ВИВЕДЕННЯ ПЕРЕКЛАДЕНОГО СТАТУСУ -->
                <td>${i.currency || 'UAH'}</td>
                <td>${formatMoney(i.total_amount)}</td>
                <td>${formatMoney(i.paid_amount)}</td>
                <td>${formatMoney(i.shipped_amount)}</td>
                <td>${i.user || ''}</td>
                <td>
                    <button class="btn-edit-contract" data-id="${i.id}">Редагувати</button>
                </td>
                <td>
                    <button class="btn-delete-contract" data-id="${i.id}">Видалити</button>
                </td>
            `;
            tbody.appendChild(row);
        });

        container.appendChild(table);
        attachEditContractEvents(container);
        attachDeleteContractEvents(container);

        // ВИКЛИКАЄМО ФУНКЦІЮ ПІДРАХУНКУ ПІДСУМКІВ ОДРАЗУ ПІСЛЯ РЕНДЕРУ
        calculateTableTotals(contracts);
    }
    // -------------------------------------------------------------------------------------------------------

    // 5.13. Функція підрахунку та виведення підсумків у верхні картки-віджети
    function calculateTableTotals(contracts) {
        const totals = {
            'UAH': { total: 0, paid: 0, shipped: 0 },
            'USD': { total: 0, paid: 0, shipped: 0 },
            'EUR': { total: 0, paid: 0, shipped: 0 }
        };

        contracts.forEach(i => {
            const curr = (i.currency || 'UAH').toUpperCase();
            if (totals[curr]) {
                totals[curr].total += Number(i.total_amount || 0);
                totals[curr].paid += Number(i.paid_amount || 0);
                totals[curr].shipped += Number(i.shipped_amount || 0);
            }
        });

        // Загальна кількість
        document.getElementById('summary-count').textContent = contracts.length;

        // UAH
        document.getElementById('uah-total').textContent = formatMoney(totals.UAH.total);
        document.getElementById('uah-paid').textContent = formatMoney(totals.UAH.paid);
        document.getElementById('uah-shipped').textContent = formatMoney(totals.UAH.shipped);
        document.getElementById('uah-unpaid').textContent = formatMoney(totals.UAH.total - totals.UAH.paid);
        document.getElementById('uah-unshipped').textContent = formatMoney(totals.UAH.total - totals.UAH.shipped);

        // USD
        document.getElementById('usd-total').textContent = formatMoney(totals.USD.total);
        document.getElementById('usd-paid').textContent = formatMoney(totals.USD.paid);
        document.getElementById('usd-shipped').textContent = formatMoney(totals.USD.shipped);
        document.getElementById('usd-unpaid').textContent = formatMoney(totals.USD.total - totals.USD.paid);
        document.getElementById('usd-unshipped').textContent = formatMoney(totals.USD.total - totals.USD.shipped);

        // EUR
        document.getElementById('eur-total').textContent = formatMoney(totals.EUR.total);
        document.getElementById('eur-paid').textContent = formatMoney(totals.EUR.paid);
        document.getElementById('eur-shipped').textContent = formatMoney(totals.EUR.shipped);
        document.getElementById('eur-unpaid').textContent = formatMoney(totals.EUR.total - totals.EUR.paid);
        document.getElementById('eur-unshipped').textContent = formatMoney(totals.EUR.total - totals.EUR.shipped);
    }
    // -------------------------------------------------------------------------------------------

    // 5.14. Функція завантаження даних одного договору за ID для редагування (GET)
    async function loadContractDetails(contractId) {
        try {
            const response = await fetch(`/api/contracts/${contractId}`);
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                const reqId = extractRequestId(response, errorData);
                throw new Error(formatErrorWithReq(errorData.error || 'Помилка завантаження даних договору', reqId));
            }
            const contract = await response.json();

            if (modalContractTitle) {
                modalContractTitle.innerText = "Редагування договору";
            }

            // Заповнюємо поля форми даними з бази
            document.getElementById('contract-id').value = contract.id;

            // ОНОВЛЮЄМО РЯДОК ДЛЯ РЕЄСТРАЦІЙНОГО НОМЕРА
            const regNumberInput = document.getElementById('reg-number-contract');
            if (regNumberInput) {
                regNumberInput.value = contract.reg_number || '';
                regNumberInput.disabled = true; // Забороняємо редагування існуючого номера по БР
            }

            document.getElementById('reg-number-contract').value = contract.reg_number || '';
            document.getElementById('agreement-number').value = contract.agreement_number || '';
            document.getElementById('contract-number').value = contract.contract_number || '';
            document.getElementById('counterparty-1').value = contract.counterparty_1 || '';
            document.getElementById('counterparty-2').value = contract.counterparty_2 || '';
            document.getElementById('contract-date').value = contract.contract_date || '';
            document.getElementById('end-date').value = contract.end_date || '';
            document.getElementById('auto-prolongation').checked = contract.auto_prolongation || false;
            document.getElementById('archival-contracts').checked = contract.archival_contracts || false;
            document.getElementById('contract-user').value = contract.user || '';
            document.getElementById('contract-type').value = contract.contract_type || '';
            document.getElementById('contract-stage').value = contract.contract_stage || '';
            document.getElementById('funds-type').value = contract.funds_type || '';
            document.getElementById('contract-notes').value = contract.contract_notes || '';

            // Завантажуємо контрагентів для селектів перед відкриттям
            await loadCounterpartiesForSelect();

            // Завантаження специфікацій для цього договору:
            await loadContractSpecifications(contractId);

            // ЗАВАНТАЖУЄМО ДОКУМЕНТИ ДОГОВОРУ:
            await loadContractDocuments(contractId);

            modalAddcontract.showModal();
        } catch (error) {
            console.error('Помилка:', error);
            alert(`Не вдалося завантажити дані договору: ${error.message}`);
        }
    }

    // 5.15. Прив'язка подій до кнопок "Редагувати" у таблиці договорів
    function attachEditContractEvents(container) {
        const editButtons = container.querySelectorAll('.btn-edit-contract');
        editButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const contractId = btn.getAttribute('data-id');
                loadContractDetails(contractId);
            });
        });
    }
    // -----------------------------------------------------------------------------------------------

    // 5.16. Функція відправки DELETE-запиту на сервер для видалення договору
    async function deleteContractOnServer(contractId) {
        try {
            const response = await fetch(`/api/contracts/${contractId}`, {
                method: 'DELETE'
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                const reqId = extractRequestId(response, errorData);
                if (response.status === 403) {
                    throw new Error(formatErrorWithReq(errorData.error || 'Недостатньо прав доступу для видалення договору', reqId));
                }
                throw new Error(formatErrorWithReq(errorData.error || 'Помилка при видаленні договору', reqId));
            }

            loadContracts();
        } catch (error) {
            console.error('Помилка видалення:', error);
            alert(`Не вдалося видалити договір: ${error.message}`);
        }
    }
    // ----------------------------------------------------------------------------------------

    // 5.17. Прив'язка подій до кнопок "Видалити" у таблиці Договори
    function attachDeleteContractEvents(container) {
        const deleteButtons = container.querySelectorAll('.btn-delete-contract');

        deleteButtons.forEach(button => {
            button.addEventListener('click', function () {
                const contractId = this.getAttribute('data-id');

                if (confirm('Ви дійсно бажаєте видалити цей договір?')) { // Можна змінити текст на "цього договору"
                    deleteContractOnServer(contractId);
                }
            });
        });
    }
    // --------------------------------------------------------------------------------------------

    // 5.18. Функція захисту від редагування обраного контрагента
    function setupProtectedDatalist(inputId, datalistId) {
        const inputElement = document.getElementById(inputId);
        const datalistElement = document.getElementById(datalistId);

        if (!inputElement || !datalistElement) return;

        let lastValidValue = inputElement.value;

        // Коли користувач фокусується або починає друкувати, якщо значення вже було вибране — 
        // даємо можливість очистити поле для нового пошуку, або валідуємо при втраті фокусу.
        inputElement.addEventListener('focus', () => {
            lastValidValue = inputElement.value;
        });

        inputElement.addEventListener('change', () => {
            const allowedValues = Array.from(datalistElement.options).map(opt => opt.value);

            // Якщо те, що ввели, відсутнє у списку контрагентів — це невалідний текст (спроба ручного редагування)
            if (inputElement.value && !allowedValues.includes(inputElement.value)) {
                showToast('Будь ласка, оберіть контрагента зі списку!');
                inputElement.value = lastValidValue; // Повертаємо попереднє або очищаємо
            } else {
                lastValidValue = inputElement.value;
            }
        });
    }
    // --------------------------------------------------------------------------------------------------------



    // 5.19. Слухач події зміни значення у випадаючому списку фільтра за СТАТУСОМ
    const filterContractStageSelect = document.getElementById('filter-contract-stage');
    if (filterContractStageSelect) {
        filterContractStageSelect.addEventListener('change', () => {
            applyContractFilter();
        });
    }
    // ------------------------------------------------------------------------------------------------

    // 5.20. Слухач події зміни значення у випадаючому списку фільтра за КОРИСТУВАЧЕМ
    const filterContractUserSelect = document.getElementById('filter-contract-user');
    if (filterContractUserSelect) {
        filterContractUserSelect.addEventListener('change', () => {
            applyContractFilter();
        });
    }
    // -------------------------------------------------------------------------------------------------

    // 5.21. Слухач події для чекбокса архіву над таблицею
    const filterArchiveCheckbox = document.getElementById('filter-contract-archive');
    if (filterArchiveCheckbox) {
        filterArchiveCheckbox.addEventListener('change', () => {
            applyContractFilter();
        });
    }
    // ----------------------------------------------------------------------------------------------------

    // 5.22. Слухач події введення тексту у поле пошуку договорів
    const filterContractSearchInput = document.getElementById('filter-contract-search');
    if (filterContractSearchInput) {
        filterContractSearchInput.addEventListener('input', () => {
            applyContractFilter();
        });
    }
    // ------------------------------------------------------------------------------------------------------

    // 5.23. Слухач сортування за ДАТОЮ ДОГОВОРУ

    // Селекти сортування
    const sortContractsDateSelect = document.getElementById('sort-contracts-date');

    if (sortContractsDateSelect) {
        sortContractsDateSelect.addEventListener('change', () => {
            // Якщо вибрали сортування тут — скидаємо селект дати завершення в дефолт
            if (sortContractsDateSelect.value && sortContractsEndDateSelect) {
                sortContractsEndDateSelect.value = '';
            }
            applyContractFilter();
        });
    }
    // -------------------------------------------------------------------------------------------------------

    // 5.24. Слухач сортування за ДАТОЮ ЗАВЕРШЕННЯ
    const sortContractsEndDateSelect = document.getElementById('sort-contracts-end-date');
    if (sortContractsEndDateSelect) {
        sortContractsEndDateSelect.addEventListener('change', () => {
            // Якщо вибрали сортування тут — скидаємо селект дати договору в дефолт
            if (sortContractsEndDateSelect.value && sortContractsDateSelect) {
                sortContractsDateSelect.value = '';
            }
            applyContractFilter();
        });
    }
    // -------------------------------------------------------------------------------------------------------

    // 5.25. Слухачі подій для фільтування договорів по датах 
    ['filter-contract-date-from', 'filter-contract-date-to', 'filter-end-date-from', 'filter-end-date-to'].forEach(id => {
        const input = document.getElementById(id);
        if (input) {
            input.addEventListener('change', () => {
                applyContractFilter();
            });
        }
    });
    // --------------------------------------------------------------------------------------------------------------

    // 5.26. Слухач події зміни значення у випадаючому списку фільтра за ВАЛЮТОЮ
    const filterContractCurrencySelect = document.getElementById('filter-contract-currency');
    if (filterContractCurrencySelect) {
        filterContractCurrencySelect.addEventListener('change', () => {
            applyContractFilter();
        });
    }
    // -----------------------------------------------------------------------------------------------------------------

    // 5.27. Слухач події зміни значення у випадаючому списку фільтра за ТИПОМ ДОГОВОРУ
    const filterContractTypeSelect = document.getElementById('filter-contract-type');
    if (filterContractTypeSelect) {
        filterContractTypeSelect.addEventListener('change', () => {
            applyContractFilter();
        });
    }
    // ----------------------------------------------------------------------------------------------

    // 5.28. Чітке та контрольоване скидання всіх фільтрів і сортувань
    function resetAllContractFilters() {
        // 1. Очищаємо текстовий пошук
        const searchInput = document.getElementById('filter-contract-search');
        if (searchInput) searchInput.value = '';

        // 2. Скидаємо селект статусу
        const filterStage = document.getElementById('filter-contract-stage');
        if (filterStage) filterStage.value = '';

        // 3. Скидаємо селект користувача
        const filterUser = document.getElementById('filter-contract-user');
        if (filterUser) filterUser.value = '';

        // 4. Скидаємо селекти сортування
        const sortSelect = document.getElementById('sort-contracts-end-date');
        if (sortSelect) sortSelect.value = '';

        const sortDateSelect = document.getElementById('sort-contracts-date');
        if (sortDateSelect) sortDateSelect.value = '';

        // 5. Скидаємо поля періодів дат
        const dateFrom = document.getElementById('filter-contract-date-from');
        if (dateFrom) dateFrom.value = '';

        const dateTo = document.getElementById('filter-contract-date-to');
        if (dateTo) dateTo.value = '';

        const endDateFrom = document.getElementById('filter-end-date-from');
        if (endDateFrom) endDateFrom.value = '';

        const endDateTo = document.getElementById('filter-end-date-to');
        if (endDateTo) endDateTo.value = '';

        // 6. Знімаємо галочку з архіву
        const archiveCheckbox = document.getElementById('filter-contract-archive');
        if (archiveCheckbox) archiveCheckbox.checked = false;

        // 7. Скидаємо селект валюти
        const filterCurrency = document.getElementById('filter-contract-currency');
        if (filterCurrency) filterCurrency.value = '';

        // 8. Скидаємо селект типу договору
        const filterType = document.getElementById('filter-contract-type');
        if (filterType) filterType.value = '';

        // Запускаємо оновлення таблиці з повним списком
        applyContractFilter();
    }
    // ---------------------------------------------------------------------------------------------------

    // 5.29. Підключаємо слухач події на кнопку скидання
    const btnResetFilters = document.getElementById('btn-reset-filters');
    if (btnResetFilters) {
        btnResetFilters.addEventListener('click', () => {
            resetAllContractFilters();
        });
    }
    // ------------------------------------------------------------------------------------------------


    // ===========================================================================================
    // 6. ЛОГІКА РОБОТИ ЗІ СПЕЦИФІКАЦІЯМИ
    // ===========================================================================================

    // 6.1. Функція оновлення стану поля курсу залежно від валюти
    function updateCurrencyRateState() {
        if (!selectSpecCurrency || !inputSpecCurrencyRate) return;

        if (selectSpecCurrency.value === 'UAH') {
            inputSpecCurrencyRate.value = '1.0000';
            inputSpecCurrencyRate.disabled = true;
        } else {
            inputSpecCurrencyRate.value = '0.0000';
            inputSpecCurrencyRate.disabled = false;
        }
    }
    // -----------------------------------------------------------------------------------------------

    // 6.2. Функція відкриття модального вікна для створення або редагування специфікації
    async function openAddSpecificationModal(specId = null) {
        // Очищаємо форму від попередніх заповнень
        if (formAddSpecification) {
            formAddSpecification.reset();
        }

        // Зберігаємо або очищаємо ID специфікації у прихованому інпуті форми
        const specificationId = document.getElementById('specification-id');
        if (specificationId) {
            specificationId.value = specId || '';
        }

        // Завантажуємо актуальний список товарів у випадаючий список (CounterpartiesList)
        await loadProductsForSelect();

        // Знаходимо тіло таблиці товарів у модальному вікні та повністю його очищаємо
        const tbody = document.querySelector('#modal-add-specification .spec-products-table tbody');
        if (tbody) {
            tbody.innerHTML = '';
        }

        // Перевіряємо, чи передано ID: якщо так — режим редагування, якщо ні — створення нової
        if (specId) {
            try {
                // Робимо GET-запит на сервер для отримання даних конкретної специфікації
                const response = await fetch(`/api/specifications/${specId}`);
                if (!response.ok) {
                    const errorData = await response.json().catch(() => ({}));
                    const reqId = extractRequestId(response, errorData);
                    throw new Error(formatErrorWithReq(errorData.error || 'Помилка завантаження специфікації', reqId));
                }
                const specData = await response.json();

                // Заповнюємо шапку специфікації (валюта, курс, загальна сума)
                document.getElementById('spec-number').value = specData.spec_number || '';
                document.getElementById('spec-currency').value = specData.currency || 'UAH';
                document.getElementById('spec-currency-rate').value = specData.currencyRate || 1.0000;
                document.getElementById('spec-total-amount-in-uah').value = specData.totalAmount || 0.00;
                // Робимо перевірку стану поля:
                if (specData.currency === 'UAH' || !specData.currency) {
                    inputSpecCurrencyRate.value = '1.0000';
                    inputSpecCurrencyRate.disabled = true;
                } else {
                    inputSpecCurrencyRate.disabled = false;
                }

                // Якщо у специфікації є збережені товари, заповнюємо ними таблицю
                if (specData.items && specData.items.length > 0) {
                    // Створюємо стільки рядків у таблиці, скільки товарів було збережено
                    specData.items.forEach(() => {
                        addNewSpecificationRow();
                    });

                    // Отримуємо всі щойно створені рядки товарів в таблиці
                    const rows = tbody.querySelectorAll('tr');

                    // Заповнюємо кожен рядок відповідними даними з бази
                    specData.items.forEach((item, idx) => {
                        if (rows[idx]) {
                            const row = rows[idx];

                            if (item.id) {
                                row.setAttribute('data-item-id', item.id);
                                row._itemId = item.id;
                            }

                            // Заповнюємо основні поля товару з безпечним пошуком селекторів
                            const nameInput = row.querySelector('input[name="product-name"]');
                            const qtyInput = row.querySelector('input[name="product-qty"]');
                            const priceInput = row.querySelector('input[name="product-price"]');
                            // НОВІ ПОЛЯ ДАТ: знаходимо інпути дат у рядку
                            const payDeadlineInput = row.querySelector('input[name="product-pay-deadline"]');
                            const shipDeadlineInput = row.querySelector('input[name="product-ship-deadline"]');

                            if (nameInput) nameInput.value = item.productName || '';
                            if (qtyInput) qtyInput.value = item.productQty || '';
                            if (priceInput) priceInput.value = item.productPrice || '';
                            // Заповнюємо дати з присланого з бекенда об'єкта item
                            if (payDeadlineInput) payDeadlineInput.value = item.payDeadline || '';
                            if (shipDeadlineInput) shipDeadlineInput.value = item.shipDeadline || '';

                            // Заповнюємо ставку ПДВ, якщо вона є
                            const vatSelect = row.querySelector('select[name="product-vat"]');
                            if (vatSelect) {
                                vatSelect.value = item.productVat || '';
                            }

                            // Відновлюємо збережені записи оплат та відвантажень для цього рядка
                            if (item.payShipRecords && item.payShipRecords.length > 0) {
                                // Зберігаємо масив записів напряму у властивість рядка
                                row._payShipRecords = item.payShipRecords;

                                // Рахуємо суми для відображення у мітці
                                let totalPay = item.payShipRecords.reduce((sum, r) => sum + (parseFloat(r.paySum) || 0), 0);
                                let totalShip = item.payShipRecords.reduce((sum, r) => sum + (parseFloat(r.shipSum) || 0), 0);

                                const infoSpan = row.querySelector('.payment-shipping-info');
                                if (infoSpan) {
                                    infoSpan.textContent = `💳 ${totalPay.toFixed(2)} | 📦 ${totalShip.toFixed(2)}`;
                                }
                            }

                            // Завантаження випадаючого списку товарі
                            attachRowProductSelectEvent(row);

                            // Прив'язка подій до:
                            // 1. Введення кількості
                            // 2. Введення ціни для розрахунку
                            // 3. Відкриття міні-вікна оплат/відвантажень
                            attachRowEvents(row);

                            // Перераховуємо вартість як рядка так специфікації вцілому
                            calculateRowCost(row);
                        }
                    });


                }
            } catch (error) {
                console.error(error);
                alert('Не вдалося завантажити специфікацію для редагування');
                return;
            }
        } else {
            // Режим створення нової специфікації: виставляємо дефолтний курс (UAH) і додаємо один порожній рядок
            document.getElementById('spec-number').value = '';

            // Оновлюємо стану поля курсу залежно від обраної валюти
            updateCurrencyRateState();

            // Додаємо новий рядок для товару
            addNewSpecificationRow();
        }

        // Відкриваємо модальне вікно
        if (modalAddSpecification) {
            modalAddSpecification.showModal();
        }
    }
    // -------------------------------------------------------------------------------------------------------------

    // 6.3. Обробник зміни значення валюти
    if (selectSpecCurrency) {
        selectSpecCurrency.addEventListener('change', () => {

            // Оновлюємо стану поля курсу залежно від обраної валюти
            updateCurrencyRateState();

            // Перераховуємо загальні підсумки специфікації (вартість, оплати, відвантаження)
            updateSpecificationTotals();
        });
    }
    // ------------------------------------------------------------------------------------------------------

    // 6.4. Додаємо також слухач на зміну самого курсу валюти
    if (inputSpecCurrencyRate) {
        inputSpecCurrencyRate.addEventListener('input', () => {
            updateSpecificationTotals(); // <--- Перераховуємо при введенні цифр у поле курсу
        });
    }
    // -----------------------------------------------------------------------------------------------

    // 6.5. Обробник кліку на кнопку "Додати специфікацію" у формі договору
    if (btnOpenModalSpecification) {
        btnOpenModalSpecification.addEventListener('click', () => {
            // Перевіряємо, чи збережено договір (чи є значення в інпуті contract-id)
            const contractId = document.getElementById('contract-id').value;

            if (!contractId) {
                alert('Будь ласка, спочатку збережіть договір (натисніть кнопку збереження договору), перш ніж додавати специфікації!');
                return; // Зупиняємо виконання і не відкриваємо вікно
            }

            // Отримуємо поточний статус договору з форми
            const contractStage = document.getElementById('contract-stage')?.value;

            // Якщо статус не обрано або договір завершений — забороняємо додавати специфікації
            if (!contractStage || contractStage === 'completed') {
                alert('Неможливо додати специфікацію: статус договору не обрано або має значення "Завершений"!');
                return; // Зупиняємо виконання
            }

            openAddSpecificationModal();
        });
    }
    // -----------------------------------------------------------------------------------------------

    // 6.6. Функція закриття модального вікна специфікацій
    function closeAddSpecificationModal() {
        if (modalAddSpecification) {
            modalAddSpecification.close();
        }
    }
    // -----------------------------------------------------------------------------------------------

    // 6.7. Обробник кліку на хрестик модального вікна специфікацій
    if (btnCloseModalSpecification) {
        btnCloseModalSpecification.addEventListener('click', () => {
            closeAddSpecificationModal();
        });
    }
    // -----------------------------------------------------------------------------------------------

    // 6.8. Функція завантаження товарів для випадаючих списків у формі специфікації
    async function loadProductsForSelect() {
        try {
            const response = await fetch('/api/products');
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                const reqId = extractRequestId(response, errorData);
                throw new Error(formatErrorWithReq(errorData.error || 'Помилка завантаження списку товарів', reqId));
            }

            // Зберігаємо масив товарів у глобальну змінну для подальшого використання
            productsCache = await response.json();

            // Знаходимо productsList за його id у формі специфікації
            const productsList = document.getElementById('products-list');

            if (productsList) {
                let optionsHtml = '';
                productsCache.forEach(i => {
                    // Для кожного товару створюємо HTML-тег <option> з його назвою
                    optionsHtml += `<option value="${i.product_name}">`;
                });

                productsList.innerHTML = optionsHtml;
            }
        }
        catch (error) {
            console.error('Помилка при завантаженні товарів для селекту:', error);
        }
    }
    // -------------------------------------------------------------------------------------------------

    // 6.9. Функція автозаповнення ціни при виборі товару
    function attachRowProductSelectEvent(row) {
        // Шукаємо інпут за його атрибутом name="product-name" у межах поточного рядка
        const productInput = row.querySelector('input[name="product-name"]');

        // Перевіряємо, чи існує цей елемент на сторінці (щоб уникнути помилок, якщо вікно ще не відкрите)
        if (productInput) {
            // Додаємо слухач події 'change', яка спрацьовує, коли користувач здійснив вибір варіанту зі списку productsList або прибрав курсор з поля введення назви товару
            productInput.addEventListener('change', (e) => {
                // Отримуємо текст, який ввів/обрав користувач, та за допомогою .trim() видаляємо зайві пробіли на початку і в кінці
                const selectedName = e.target.value.trim();

                // Проходимо по масиву productsCache і шукаємо об'єкт (товар), у якого поле product_name збігається з обраною назвою
                const foundProduct = productsCache.find(p => p.product_name === selectedName);

                // Шукаємо найближчий батьківський елемент рядка таблиці (<tr>) для поточного інпуту товару
                const row = productInput.closest('tr');
                // Всередині цього ж рядка шукаємо поле введення ціни за його атрибутом name="product-price"
                const priceInput = row.querySelector('input[name="product-price"]');

                // Перевіряємо: чи вдалося знайти товар у базі даних (foundProduct) і чи існує поле ціни в цьому рядку (priceInput)
                if (foundProduct && priceInput) {
                    // Якщо все є — автоматично записуємо ціну з бази у значення поля ціни цього рядка
                    priceInput.value = foundProduct.product_price;

                    attachRowEvents(row);      // Активуємо слідкування за кількістю та ціною в цьому рядку
                    calculateRowCost(row);     // Одразу перераховуємо вартість (Кількість × Ціна)
                }
            });
        }
    }
    // -------------------------------------------------------------------------------------------------

    // 6.10. Функція розрахунку вартості конкретного рядка товару
    function calculateRowCost(row) {
        const qtyInput = row.querySelector('input[name="product-qty"]');
        const priceInput = row.querySelector('input[name="product-price"]');
        const costSpan = row.querySelector('.product-cost');

        // Отримуємо значення кількості та ціни (замінюємо кому на крапку на випадок введення через кома)
        const qty = parseFloat(qtyInput.value.replace(',', '.')) || 0;
        const price = parseFloat(priceInput.value.replace(',', '.')) || 0;

        // Множимо кількість на ціну
        const cost = qty * price;

        // Виводимо результат у поле "Вартість" з двома знаками після коми
        if (costSpan) {
            costSpan.textContent = cost.toFixed(2);
        }

        //  Додаємо виклик загального перерахунку вартості, оплат та відвантажень
        updateSpecificationTotals();
    }
    // ---------------------------------------------------------------------------------------------------

    // 6.11. Прив'язка подій до:
    // - Введення кількості
    // - Введення ціни для розрахунку
    // - Відкриття міні-вікна оплат/відвантажень
    function attachRowEvents(row) {
        const qtyInput = row.querySelector('input[name="product-qty"]');
        const priceInput = row.querySelector('input[name="product-price"]');

        // Коли користувач змінює кількість або ціну — одразу перераховуємо вартість
        [qtyInput, priceInput].forEach(input => {
            if (input) {
                input.addEventListener('input', () => {
                    calculateRowCost(row);
                });
            }
        });
        // Прив'язка відкриття міні-вікна оплат/відвантажень
        const payShipInfo = row.querySelector('.payment-shipping-info');
        if (payShipInfo) {
            payShipInfo.style.cursor = 'pointer';
            payShipInfo.title = 'Клікніть, щоб редагувати оплати та відвантаження';

            payShipInfo.onclick = () => {
                openPayShipModal(row);
            };
        }
    }
    // ------------------------------------------------------------------------------------------------------

    // 6.12. Функція динамічного додавання нового рядка товару до таблиці специфікації
    function addNewSpecificationRow(productData = null) {
        const tbody = document.querySelector('#modal-add-specification .spec-products-table tbody');
        if (!tbody) return;

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>
                <input
                    type="text"
                    name="product-name"
                    class="input-field"
                    list="products-list"
                    placeholder="Почніть введення..."
                    value="${productData ? productData.productName : ''}"
                />
            </td>
            <td>
                <input type="number" name="product-qty" class="input-field" value="${productData ? productData.productQty : ''}" />
            </td>
            <td>
                <input type="text" name="product-price" class="input-field" value="${productData ? productData.productPrice : ''}" />
            </td>
            <td>
                <select name="product-vat" class="input-field">
                    <option value="without_vat" ${productData && productData.productVat === 'without_vat' ? 'selected' : ''}>Без ПДВ</option>
                    <option value="with_vat" ${productData && productData.productVat === 'with_vat' ? 'selected' : ''}>З ПДВ</option>
                </select>
            </td>
            <td>
                <span class="product-cost">0.00</span>
            </td>
            <td>
                <input type="date" name="product-pay-deadline" class="input-field" value="${productData && productData.payDeadline ? productData.payDeadline : ''}" />
            </td>
            <td>
                <input type="date" name="product-ship-deadline" class="input-field" value="${productData && productData.shipDeadline ? productData.shipDeadline : ''}" />
            </td>
            <td>
                <span class="payment-shipping-info">💳 0.00 | 📦 0.00</span>
            </td>
            <td>
                <button type="button" class="btn-delete-row">&times;</button>
            </td>
        `;

        // Відновлюємо записи оплат/відвантажень, якщо вони передані (при редагуванні)
        if (productData && productData.payShipRecords && productData.payShipRecords.length > 0) {
            tr._payShipRecords = productData.payShipRecords;
            let totalPay = productData.payShipRecords.reduce((sum, r) => sum + (parseFloat(r.paySum) || 0), 0);
            let totalShip = productData.payShipRecords.reduce((sum, r) => sum + (parseFloat(r.shipSum) || 0), 0);

            const infoSpan = tr.querySelector('.payment-shipping-info');
            if (infoSpan) {
                infoSpan.textContent = `💳 ${totalPay.toFixed(2)} | 📦 ${totalShip.toFixed(2)}`;
            }
        }

        // Кнопка видалення рядка
        const deleteBtn = tr.querySelector('.btn-delete-row');
        if (deleteBtn) {
            deleteBtn.addEventListener('click', () => {
                if (tbody.querySelectorAll('tr').length > 0) {
                    tr.remove();
                    // перераховуємо загальні підсумки специфікації (вартість, оплати, відвантаження)
                    updateSpecificationTotals();
                }
            });
        }

        tbody.appendChild(tr);

        // Підключаємо подію автозаповнення ціни та назви при виборі товару з випадаючого списку (datalist) для щойно створеного рядка
        attachRowProductSelectEvent(tr);

        // Підключаємо загальні події для рядка: відстеження змін у полях кількості/ціни для перерахунку та відкриття міні-вікна оплат/відвантажень
        attachRowEvents(tr);

        // Якщо товар заповнений (при редагуванні), одразу рахуємо вартість
        if (productData) {
            calculateRowCost(tr);
        }
    }
    // -----------------------------------------------------------------------------------------

    // 6.13. Підключаємо події для всіх наявних рядків таблиці
    const rows = modalAddSpecification.querySelectorAll('tbody tr');
    rows.forEach(row => {

        // Автозаповнення ціни при виборі товару
        attachRowProductSelectEvent(row);

        // Прив'язка подій до:
        // 1. Введення кількості
        // 2. Введення ціни для розрахунку
        // 3. Відкриття міні-вікна оплат/відвантажень
        attachRowEvents(row);
    });
    // -------------------------------------------------------------------------------------------


    // 6.14 Обробник кліку на кнопку додавання нового рядка товару
    const btnAddSpecRow = document.getElementById('btn-add-row'); // або ваш селектор кнопки "+ Додати товар"
    if (btnAddSpecRow) {
        btnAddSpecRow.addEventListener('click', () => {
            addNewSpecificationRow();
        });
    }
    // ----------------------------------------------------------------------------------------------

    // 6.15. Функція перерахунку загальних підсумків специфікації (вартість, оплати, відвантаження)
    function updateSpecificationTotals() {
        const tbody = document.querySelector('#modal-add-specification .spec-products-table tbody');
        if (!tbody) return;

        const rows = tbody.querySelectorAll('tr');
        let totalCost = 0;
        let totalPaid = 0;
        let totalShipped = 0;

        rows.forEach(row => {
            // 1. Рахуємо загальну вартість рядка (Кількість × Ціна)
            const qtyInput = row.querySelector('input[name="product-qty"]');
            const priceInput = row.querySelector('input[name="product-price"]');
            const qty = parseFloat(qtyInput?.value.replace(/\s/g, '').replace(',', '.')) || 0;
            const price = parseFloat(priceInput?.value.replace(/\s/g, '').replace(',', '.')) || 0;
            const rowTotal = qty * price;
            totalCost += rowTotal;

            // Оновлюємо значення вартості конкретного рядка в таблиці з форматуванням (якщо є такий елемент)
            const rowTotalCell = row.querySelector('.product-row-total, [name="product-row-total"]');
            if (rowTotalCell) {
                rowTotalCell.textContent = rowTotal.toLocaleString('uk-UA', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                });
            }

            // 2. Збираємо суми оплат та відвантажень з властивості рядка
            const records = row._payShipRecords;
            if (records && Array.isArray(records)) {
                records.forEach(rec => {
                    totalPaid += parseFloat(rec.paySum) || 0;
                    totalShipped += parseFloat(rec.shipSum) || 0;
                });
            }
        });

        // 3. Знаходимо панель підсумків внизу модального вікна та оновлюємо значення
        const summaryBar = document.querySelector('#modal-add-specification .spec-summary-bar');
        if (summaryBar) {
            const bElements = summaryBar.querySelectorAll('b');
            if (bElements.length >= 3) {
                bElements[0].textContent = `${totalCost.toLocaleString('uk-UA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} грн`;
                bElements[1].textContent = `${totalPaid.toLocaleString('uk-UA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} грн`;
                bElements[2].textContent = `${totalShipped.toLocaleString('uk-UA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} грн`;
            }
        }

        // 4. Оновлюємо поле "Загальна сума специфікації в грн." у верхній частині форми з урахуванням uk-UA
        const specTotalAmountInput = document.getElementById('spec-total-amount-in-uah');
        if (specTotalAmountInput) {
            const currencyRateInput = document.getElementById('spec-currency-rate');
            const rate = parseFloat(currencyRateInput?.value.replace(/\s/g, '').replace(',', '.')) || 1.0000;

            const totalInUah = totalCost * rate;

            // Записуємо відформатоване число з пробілами та комою
            specTotalAmountInput.value = totalInUah.toLocaleString('uk-UA', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            });
        }
    }
    // -----------------------------------------------------------------------------------------------------

    // 6.16. Функція збору даних зі специфікації для відправки на сервер
    function getSpecificationFormData() {
        const specNumber = document.getElementById('spec-number').value.trim();
        const currency = document.getElementById('spec-currency').value;

        // Очищаємо курс валюти від можливих пробілів і замінюємо кому на крапку
        const rawRate = document.getElementById('spec-currency-rate').value || '1';
        const currencyRate = rawRate.toString().replace(/\s/g, '').replace(',', '.');

        // Очищаємо загальну суму від пробілів (розділювачів тисяч) та замінюємо кому на крапку
        const rawTotal = document.getElementById('spec-total-amount-in-uah').value;
        const totalAmount = rawTotal ? rawTotal.toString().replace(/\s/g, '').replace(',', '.') : '0';

        // Знаходимо тіло таблиці товарів у модальному вікні специфікації
        const tbody = document.querySelector('#modal-add-specification .spec-products-table tbody');

        // Отримуємо список усіх поточних рядків (<tr>) у цій таблиці
        const rows = tbody.querySelectorAll('tr');

        let items = [];

        rows.forEach(row => {
            const productName = row.querySelector('input[name="product-name"]')?.value.trim() || '';

            // Очищаємо кількість від пробілів та міняємо кому на крапку
            const rawQty = row.querySelector('input[name="product-qty"]')?.value || '0';
            const productQty = rawQty.toString().replace(/\s/g, '').replace(',', '.');

            // Очищаємо ціну від пробілів та міняємо кому на крапку
            const rawPrice = row.querySelector('input[name="product-price"]')?.value || '0';
            const productPrice = rawPrice.toString().replace(/\s/g, '').replace(',', '.');

            const productVat = row.querySelector('select[name="product-vat"]')?.value || '';

            // Збираємо значення нових полів дат
            const payDeadline = row.querySelector('input[name="product-pay-deadline"]')?.value || '';
            const shipDeadline = row.querySelector('input[name="product-ship-deadline"]')?.value || '';

            // Збираємо збережені записи оплат та відвантажень напряму з властивості рядка та теж їх очищаємо
            let payShipRecords = row._payShipRecords || [];
            payShipRecords = payShipRecords.map(rec => ({
                payDate: rec.payDate,
                paySum: rec.paySum ? rec.paySum.toString().replace(/\s/g, '').replace(',', '.') : 0,
                shipDate: rec.shipDate,
                shipSum: rec.shipSum ? rec.shipSum.toString().replace(/\s/g, '').replace(',', '.') : 0
            }));

            if (productName) {
                items.push({
                    productName,
                    productQty,
                    productPrice,
                    productVat,
                    payDeadline,
                    shipDeadline,
                    payShipRecords
                });
            }
        });

        return {
            'spec-number': specNumber,
            'spec-currency': currency,
            'spec-currency-rate': currencyRate,
            'spec-total-amount-in-uah': totalAmount,
            'items': items
        };
    }
    // ------------------------------------------------------------------------------------------------------

    // 6.17. Відправка даних специфікації на сервер (POST / PUT)
    async function sendSpecificationOnServer(contractId, specId, specData) {
        try {
            let url = `/api/contracts/${contractId}/specifications`;
            let method = 'POST';

            if (specId) {
                url = `/api/specifications/${specId}`;
                method = 'PUT';
            }

            const response = await fetch(url, {
                method: method,
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(specData)
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                const reqId = extractRequestId(response, errorData);
                if (response.status === 403) {
                    throw new Error(formatErrorWithReq('Недостатньо прав доступу для створення або редагування специфікації', reqId));
                }
                throw new Error(formatErrorWithReq(errorData.error || 'Помилка при збереженні специфікації', reqId));
            }

            const result = await response.json();
            return result;
        } catch (error) {
            console.error('Помилка:', error);
            alert(`Не вдалося зберегти специфікацію: ${error.message}`);
            return null;
        }
    }
    // ------------------------------------------------------------------------------------------------------

    // 6.18. Обробник кліку на кнопку "Зберегти специфікацію"
    const btnSaveSpecification = document.getElementById('btn-save-specification');
    if (btnSaveSpecification) {
        btnSaveSpecification.addEventListener('click', async () => {
            const contractId = document.getElementById('contract-id').value;
            const specId = document.getElementById('specification-id')?.value;

            if (!contractId) {
                alert('Будь ласка, спочатку збережіть договір!');
                return;
            }

            // Викликаємо функцію збору даних
            const specData = getSpecificationFormData();

            // Викликаємо функцію відправки
            const result = await sendSpecificationOnServer(contractId, specId, specData);

            if (result) {
                closeAddSpecificationModal();
                showToast(result.message || 'Специфікацію успішно збережено!');
                await loadContractSpecifications(contractId);
            }
        });
    }
    // ----------------------------------------------------------------------------------------------------------

    // 6.19. Функція завантаження та відображення специфікацій у формі договору
    async function loadContractSpecifications(contractId) {
        const container = document.getElementById('contract-specifications-container'); // Блок у правій колонці праворуч від полів договору
        if (!container) return;

        container.innerHTML = '<p>Завантаження специфікацій...</p>';

        const currencyTotals = {
            'UAH': { total: 0, paid: 0, shipped: 0 },
            'USD': { total: 0, paid: 0, shipped: 0 },
            'EUR': { total: 0, paid: 0, shipped: 0 }
        };

        try {
            const response = await fetch(`/api/contracts/${contractId}/specifications`);
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                const reqId = extractRequestId(response, errorData);
                throw new Error(formatErrorWithReq(errorData.error || 'Помилка завантаження специфікацій', reqId));
            }

            const specs = await response.json();

            if (specs.length === 0) {
                container.innerHTML = '<p>До цього договору поки немає доданих специфікацій.</p>';
                return;
            }

            let html = '';
            specs.forEach((spec) => {
                const displayNum = `№ ${spec.spec_number}`;
                const curr = (spec.currency || 'UAH').toUpperCase();

                // Перевіряємо чи є така валюта
                if (currencyTotals[curr]) {
                    currencyTotals[curr].total += parseFloat(spec.currency_total) || 0;
                    currencyTotals[curr].paid += parseFloat(spec.total_paid) || 0;
                    currencyTotals[curr].shipped += parseFloat(spec.total_shipped) || 0;
                }

                // 1. Спочатку генеруємо рядки товарів специфікації в окрему змінну
                const itemsHtml = spec.items.map(item => {
                    const totalCost = parseFloat(item.cost) || 0;
                    const itemPaid = parseFloat(item.paid) || 0;
                    const itemShipped = parseFloat(item.shipped) || 0;

                    const payStyle = getDeadlineStyle(item.pay_deadline, itemPaid, totalCost);
                    const shipStyle = getDeadlineStyle(item.ship_deadline, itemShipped, totalCost);

                    return `
                        <tr>
                            <td>${item.product_name}</td>
                            <td>${item.price}</td>
                            <td>${item.qty}</td>
                            <td>${item.cost}</td>
                            <td><span style="${payStyle}">${formatDateUA(item.pay_deadline) || ''}</span></td>
                            <td><span style="${shipStyle}">${formatDateUA(item.ship_deadline) || ''}</span></td>
                            <td>${item.paid} / ${item.shipped}</td>
                        </tr>
                    `;
                }).join('');

                // Генерація списку документів специфікації
                // Генерація списку документів специфікації з українськими назвами типів
                let docsHtml = '<p style="font-size: 12px; color: #64748b; margin: 4px 0;">Документи відсутні</p>';
                if (spec.documents && spec.documents.length > 0) {
                    const docTypeMap = {
                        'dohovir': 'Договір',
                        'vydatkova': 'Видаткова',
                        'rakhunok': 'Рахунок',
                        'akt_posluh': 'Акт',
                        'inshe': 'Інше'
                    };

                    docsHtml = spec.documents.map(doc => {
                        const ukrType = docTypeMap[doc.doc_type] || doc.doc_type;
                        return `
                            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 12px; background: #fff; padding: 4px 8px; margin-bottom: 3px; border: 1px solid #cbd5e1; border-radius: 4px;">
                                <span><strong>[${ukrType}]</strong> <a href="/api/documents/${doc.id}/download" target="_blank">${doc.file_name}</a></span>
                                <button type="button" class="btn-delete-spec-doc" data-id="${doc.id}" style="color: red; border: none; background: none; cursor: pointer; font-size: 11px;">Видалити</button>
                            </div>
                        `;
                    }).join('');
                }

                // 2. А тепер малюємо єдину цілісну картку без розривів тегів
                html += `
                    <!-- Зовнішній контейнер картки специфікації (сірий блок) -->
                    <div style="border: 2px solid #94a3b8; padding: 12px; margin-bottom: 12px; border-radius: 6px; background: #f1f0df; transition: all 0.2s ease;" 
     onmouseover="this.style.borderColor='#3b82f6'; this.style.boxShadow='0 4px 6px rgba(0,0,0,0.05)';" 
     onmouseout="this.style.borderColor='#94a3b8'; this.style.boxShadow='none';">
                        
                        <!-- Верхній рядок картки: назва/номер специфікації та кнопки керування -->
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 5px;">
                            
                            <!-- Ліва частина: Номер специфікації та її валюта -->
                            <div>
                                <strong>Специфікація ${displayNum}</strong> (Валюта: ${spec.currency || 'UAH'})
                            </div>
                            
                            <!-- Права частина: Кнопки дій (Редагувати / Видалити) -->
                            <div>
                                <button type="button" class="btn-edit-spec" data-id="${spec.id}">Редагувати</button>
                                <button type="button" class="btn-delete-spec" data-id="${spec.id}">Видалити</button>
                            </div>
                        </div>
                        
                        <!-- Рядок загальних фінансових підсумків специфікації -->
                        <div style="margin: 8px 0 10px 0; padding-top: 6px; border-top: 1px solid rgba(0,0,0,0.08); font-size: 13px; display: flex; justify-content: space-between; align-items: center; color: #1e293b;">
    <span>Заг. сума: <strong style="font-size: 14px; font-weight: 700;">${spec.total_amount}</strong></span>
    <span style="color: #15803d;">Оплачено: <strong style="font-weight: 600;">${spec.total_paid}</strong></span>
    <span style="color: #0369a1;">Відвантажено: <strong style="font-weight: 600;">${spec.total_shipped}</strong></span>
</div>
                        
                        <!-- Таблиця товарів, що входять до цієї специфікації -->
                        <table style="width: 100%; margin-top: 5px; font-size: 13px; border-collapse: collapse;" border="1">
                            
                            <!--  Шапка таблиці товарів (заголовки стовпців: назва, ціна, кількість, загальна сума, оплачено/відвантажено) -->
                            <thead>
                                <tr style="background: #eee;">
                                    <th>Назва товару</th>
                                    <th>Ціна</th>
                                    <th>Кількість</th>
                                    <th>Загальна сума</th>
                                    <th>Крайня дата опл.</th>
                                    <th>Крайня дата пост.</th>
                                    <th>Оплачено / Відвантажено</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${itemsHtml}
                            </tbody>
                        </table>

                        <!-- БЛОК ДОКУМЕНТІВ СПЕЦИФІКАЦІЇ -->
                        <div style="margin-top: 10px; padding-top: 8px; border-top: 1px dashed #94a3b8;">
                            <div style="font-size: 12px; font-weight: bold; margin-bottom: 4px;">Документи специфікації:</div>
                            <div id="spec-docs-list-${spec.id}">
                                ${docsHtml}
                            </div>
                            <!-- Форма завантаження документа до специфікації -->
                            <div style="display: flex; gap: 6px; align-items: center; margin-top: 6px;">
                                <select id="spec-doc-type-${spec.id}" style="font-size: 11px; padding: 2px;">
                                    <option value="dohovir">Договір</option>
                                    <option value="vydatkova">Видаткова</option>
                                    <option value="rakhunok">Рахунок</option>
                                    <option value="akt_posluh">Акт</option>
                                    <option value="inshe">Інше</option>
                                </select>
                                <input type="file" id="spec-file-input-${spec.id}" style="font-size: 11px;">
                                <button type="button" class="btn-upload-spec-doc" data-spec-id="${spec.id}" style="font-size: 11px; padding: 2px 8px; cursor: pointer;">Завантажити</button>
                            </div>
                        </div>
                    </div>
                `;
            });

            container.innerHTML = html;

            // Передаємо пораховані суми для виведення у форму договору
            updateContractTotalsDisplay(currencyTotals);

            // Виклик функції прив'язки подій до кнопок
            attachSpecificationActionEvents(container, contractId);

            attachSpecificationDocumentEvents(container, contractId); // Підключаємо обробники подій для файлів

        } catch (error) {
            console.error('Помилка:', error);
            container.innerHTML = '<p style="color: red;">Не вдалося завантажити специфікації.</p>';
            updateContractTotalsDisplay(currencyTotals);
        }
    }
    // ------------------------------------------------------------------------------------------------------------

    // 6.20. Допоміжна функція для обробки завантаження та видалення документів специфікації
    function attachSpecificationDocumentEvents(container, contractId) {
        // Завантаження файлу
        container.querySelectorAll('.btn-upload-spec-doc').forEach(btn => {
            btn.addEventListener('click', async () => {
                const specId = btn.getAttribute('data-spec-id');
                const fileInput = document.getElementById(`spec-file-input-${specId}`);
                const typeSelect = document.getElementById(`spec-doc-type-${specId}`);

                if (!fileInput.files || fileInput.files.length === 0) {
                    alert('Будь ласка, виберіть файл для завантаження');
                    return;
                }

                const formData = new FormData();
                formData.append('file', fileInput.files[0]);
                formData.append('doc_type', typeSelect.value);

                try {
                    const res = await fetch(`/api/specifications/${specId}/documents`, {
                        method: 'POST',
                        body: formData
                    });

                    if (res.ok) {
                        loadContractSpecifications(contractId); // Перезавантажуємо специфікації, щоб оновити список
                    } else {
                        const errData = await res.json().catch(() => ({}));
                        const reqId = extractRequestId(res, errData);
                        const baseMsg = errData.error || 'Помилка завантаження файлу';
                        alert(formatErrorWithReq(baseMsg, reqId));
                    }
                } catch (e) {
                    console.error(e);
                    alert(formatErrorWithReq('Помилка мережі при завантаженні', ''));
                }
            });
        });

        // Видалення файлу
        container.querySelectorAll('.btn-delete-spec-doc').forEach(btn => {
            btn.addEventListener('click', async () => {
                if (!confirm('Видалити цей документ специфікації?')) return;
                const docId = btn.getAttribute('data-id');

                try {
                    const res = await fetch(`/api/documents/${docId}`, { method: 'DELETE' });
                    if (res.ok) {
                        loadContractSpecifications(contractId);
                    } else {
                        const errData = await res.json().catch(() => ({}));
                        const reqId = extractRequestId(res, errData);
                        const baseMsg = errData.error || 'Помилка видалення документа';
                        alert(formatErrorWithReq(baseMsg, reqId));
                    }
                } catch (e) {
                    console.error(e);
                    alert(formatErrorWithReq('Помилка мережі при видаленні документа', ''));
                }
            });
        });
    }
    // ------------------------------------------------------------------------------------------------------

    // 6.21. Допоміжна функція для визначення стилю дедлайну
    function getDeadlineStyle(deadlineStr, currentFactSum, totalCost) {
        if (!deadlineStr) return '';

        if (parseFloat(currentFactSum) >= parseFloat(totalCost)) {
            return '';
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const deadlineDate = new Date(deadlineStr);
        if (isNaN(deadlineDate.getTime())) return '';
        deadlineDate.setHours(0, 0, 0, 0);

        const diffTime = deadlineDate - today;
        const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

        // 1. Прострочено -> Яскраво-червоний
        if (diffDays < 0) {
            return 'color: #ee0d0d; font-weight: bold;'; // Темніший, насичений червоний
        }

        // 2. Менше або рівно 3 дні -> Насичено-помаранчевий (темніший, чітко видно різницю)
        if (diffDays <= 3) {
            return 'color: #f87846; font-weight: bold;';
        }

        return '';
    }
    // ---------------------------------------------------------------------------------------------------

    // 6.22. Прив'язка подій до кнопок керування специфікаціями (Редагувати / Видалити)
    function attachSpecificationActionEvents(container, contractId) {
        // Кнопки видалення специфікації
        const deleteButtons = container.querySelectorAll('.btn-delete-spec');
        deleteButtons.forEach(btn => {
            btn.addEventListener('click', async () => {
                const specId = btn.getAttribute('data-id');
                if (confirm('Ви дійсно бажаєте видалити цю специфікацію?')) {
                    await deleteSpecificationOnServer(specId, contractId);
                }
            });
        });

        // Кнопки редагування специфікації
        const editButtons = container.querySelectorAll('.btn-edit-spec');
        editButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const specId = btn.getAttribute('data-id');
                openAddSpecificationModal(specId); // Відкриваємо модальне вікно завантаживши дані цієї специфікації
            });
        });
    }
    // ----------------------------------------------------------------------------------------------------------


    // 6.23. Функція видалення специфікації на сервері (DELETE)
    async function deleteSpecificationOnServer(specId, contractId) {
        try {
            const response = await fetch(`/api/specifications/${specId}`, {
                method: 'DELETE'
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                const reqId = extractRequestId(response, errorData);
                if (response.status === 403) {
                    throw new Error(formatErrorWithReq(errorData.error || 'Недостатньо прав доступу для видалення специфікації', reqId));
                }
                if (response.status >= 500) {
                    throw new Error(formatErrorWithReq('Внутрішня помилка сервера при видаленні специфікації', reqId));
                }
                const baseMsg = errorData.error || 'Помилка при видаленні специфікації';
                throw new Error(formatErrorWithReq(baseMsg, reqId));
            }

            // Перезавантажуємо список специфікацій для поточного договору
            await loadContractSpecifications(contractId);
        } catch (error) {
            console.error('Помилка видалення:', error);
            alert(`Не вдалося видалити специфікацію: ${error.message}`);
        }
    }
    // ---------------------------------------------------------------------------------------------------------

    // 6.24. Функція відображення підрахованих сум договору у формі
    function updateContractTotalsDisplay(totals) {
        document.getElementById('sum-uah').textContent = totals.UAH.total.toLocaleString('uk-UA', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        })
        document.getElementById('paid-uah').textContent = totals.UAH.paid.toLocaleString('uk-UA', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        })
        document.getElementById('shipped-uah').textContent = totals.UAH.shipped.toLocaleString('uk-UA', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        })

        document.getElementById('sum-usd').textContent = totals.USD.total.toLocaleString('uk-UA', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        })
        document.getElementById('paid-usd').textContent = totals.USD.paid.toLocaleString('uk-UA', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        })
        document.getElementById('shipped-usd').textContent = totals.USD.shipped.toLocaleString('uk-UA', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        })

        document.getElementById('sum-eur').textContent = totals.EUR.total.toLocaleString('uk-UA', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        })
        document.getElementById('paid-eur').textContent = totals.EUR.paid.toLocaleString('uk-UA', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        })
        document.getElementById('shipped-eur').textContent = totals.EUR.shipped.toLocaleString('uk-UA', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        })
    }
    // ---------------------------------------------------------------------------------------------------------

    // 6.25 Універсальний захист числових полів специфікацій та живий перерахунок
    document.addEventListener('input', (e) => {
        if (e.target.matches('input[name="product-qty"], input[name="product-price"], #spec-currency-rate, #spec-total-amount-in-uah')) {
            let val = e.target.value;

            // Залишаємо лише цифри, крапку та кому
            let cleaned = val.replace(/[^0-9.,]/g, '');

            // Запобігаємо введенню кількох крапок/ком (залишаємо першу)
            let firstSeparator = -1;
            cleaned = cleaned.split('').map((char, index) => {
                if (char === '.' || char === ',') {
                    if (firstSeparator === -1) {
                        firstSeparator = index;
                        return char;
                    }
                    return ''; // Видаляємо всі наступні роздільники
                }
                return char;
            }).join('');

            if (val !== cleaned) {
                e.target.value = cleaned;
            }

            // Якщо змінюється ціна, одразу перераховуємо підсумки рядочка та специфікації
            if (e.target.matches('input[name="product-qty"], input[name="product-price"]')) {
                const row = e.target.closest('tr');
                if (row) {
                    calculateRowCost(row);
                }
            }
        }
    });
    // --------------------------------------------------------------------------------------------------------


    // ===========================================================================================
    // 7. ОПЛА ТИ ТА ВІДВАНТАЖЕННЯ (МІНІ-ВІКНО)
    // ===========================================================================================

    // 7.1. Змінні ОПЛА ТИ ТА ВІДВАНТАЖЕННЯ (МІНІ-ВІКНО)
    const modalPayShip = document.getElementById('modal-pay-ship');
    const btnCloseModalPayShip = document.getElementById('btn-close-modal-pay-ship');
    const btnAddPayShipRow = document.getElementById('btn-add-pay-ship-row');
    const btnSavePayShip = document.getElementById('btn-save-pay-ship');
    const payShipTableBody = document.querySelector('#pay-ship-table tbody');

    // Змінна для збереження посилання на поточний рядок таблиці товарів, який редагується
    let activeProductRow = null;
    // ----------------------------------------------------------------------------------------------


    // 7.2. Функція відкриття міні-вікна для конкретного рядка товару
    function openPayShipModal(row) {
        activeProductRow = row;

        // Отримуємо назву товару для відображення у заголовку міні-вікна
        const productInput = row.querySelector('input[name="product-name"]');
        // Отримуємо елемент заголовка міні-вікна для виведення назви товару
        const productNameSpan = document.getElementById('pay-ship-product-name');
        if (productNameSpan) {
            productNameSpan.textContent = productInput ? productInput.value || '(товар не обрано)' : '';
        }

        // Очищаємо таблицю в міні-вікні перед завантаженням
        payShipTableBody.innerHTML = '';

        // Отримуємо збережені дані або створюємо порожній рядок за замовчуванням
        let records = [];

        // Якщо у рядка (`row`) існує властивість `_payShipRecords` і вона є масивом.
        if (row._payShipRecords && Array.isArray(row._payShipRecords)) {

            // Записуємо масив збережених даних оплат і відвантажень із властивості рядка row._payShipRecords у змінну records.
            records = row._payShipRecords;
        }

        if (records.length === 0) {
            // Якщо записів ще немає, додаємо один порожній рядок
            addPayShipRowToModal('', '', '', '');
        } else {
            // Заповнюємо збереженими записами
            records.forEach(rec => {
                addPayShipRowToModal(rec.payDate, rec.paySum, rec.shipDate, rec.shipSum);
            });
        }

        if (modalPayShip) {
            modalPayShip.showModal();
        }
    }
    // -------------------------------------------------------------------------------------------------------

    // 7.3 Закриття міні-вікна
    if (btnCloseModalPayShip) {
        btnCloseModalPayShip.addEventListener('click', () => {
            if (modalPayShip) modalPayShip.close();
        });
    }
    // -------------------------------------------------------------------------------------------------

    // 7.4. Додавання нового рядка у таблицю міні-вікна
    function addPayShipRowToModal(payDate = '', paySum = '', shipDate = '', shipSum = '') {

        // Програмно створюємо новий HTML-елемент рядка таблиці
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><input type="date" name="pay-date" class="input-field" value="${payDate}"></td>
            <td><input type="number" step="0.01" name="pay-sum" class="input-field" value="${paySum}" placeholder="0.00"></td>
            <td><input type="date" name="ship-date" class="input-field" value="${shipDate}"></td>
            <td><input type="number" step="0.01" name="ship-sum" class="input-field" value="${shipSum}" placeholder="0.00"></td>
            <td><button type="button" class="btn-delete-row">&times;</button></td>
        `;

        // Кнопка видалення рядка у міні-вікні
        const deleteBtn = tr.querySelector('.btn-delete-row');
        deleteBtn.addEventListener('click', () => {
            //Якщо в таблиці міні-вікна більше одного рядка, то видаляємо поточний рядок.
            if (payShipTableBody.querySelectorAll('tr').length > 1) {
                tr.remove();
            } else {
                // Якщо рядок останній — просто очищаємо його поля
                tr.querySelectorAll('input').forEach(input => input.value = '');
            }
        });
        // Додаємо щойно створений рядок (tr) у кінець тіла таблиці (payShipTableBody) міні-вікна.
        payShipTableBody.appendChild(tr);
    }
    // ------------------------------------------------------------------------------------------------------

    // 7.5. Додавання слухача подій для створення нового рядка
    if (btnAddPayShipRow) {
        btnAddPayShipRow.addEventListener('click', () => {
            addPayShipRowToModal();
        });
    }
    // -----------------------------------------------------------------------------------------------------------

    // 7.6. Збереження даних з міні-вікна у рядок товару та перерахунок підсумків
    if (btnSavePayShip) {
        btnSavePayShip.addEventListener('click', async () => {
            if (!activeProductRow) return;

            const qtyInput = activeProductRow.querySelector('input[name="product-qty"]');
            const priceInput = activeProductRow.querySelector('input[name="product-price"]');
            const rowQty = parseFloat(qtyInput?.value.replace(',', '.')) || 0;
            const rowPrice = parseFloat(priceInput?.value.replace(',', '.')) || 0;
            const rowCost = rowQty * rowPrice;

            const rows = payShipTableBody.querySelectorAll('tr');

            let records = [];
            let totalPay = 0;
            let totalShip = 0;

            rows.forEach(tr => {
                const payDate = tr.querySelector('input[name="pay-date"]').value;
                const paySum = parseFloat(tr.querySelector('input[name="pay-sum"]').value) || 0;
                const shipDate = tr.querySelector('input[name="ship-date"]').value;
                const shipSum = parseFloat(tr.querySelector('input[name="ship-sum"]').value) || 0;

                if (payDate || paySum || shipDate || shipSum) {
                    records.push({ payDate, paySum, shipDate, shipSum });
                }

                totalPay += paySum;
                totalShip += shipSum;
            });

            if (totalPay > rowCost || totalShip > rowCost) {
                const message = `Увага!\nЗагальна вартість товару: ${rowCost.toFixed(2)}\nВведено оплат: ${totalPay.toFixed(2)}\nВведено відвантажень: ${totalShip.toFixed(2)}\n\nОдна або обидві суми перевищують вартість товару. Бажаєте все одно зберегти?`;

                if (!confirm(message)) {
                    return;
                }
            }

            const itemId = activeProductRow.getAttribute('data-item-id') || activeProductRow._itemId;
            const prevRecords = Array.isArray(activeProductRow._payShipRecords) ? activeProductRow._payShipRecords : [];

            if (itemId) {
                try {
                    for (const prev of prevRecords) {
                        if (prev.id) {
                            const delRes = await fetch(`/api/payment-shipping/${prev.id}`, {
                                method: 'DELETE'
                            });
                            if (!delRes.ok) {
                                const errData = await delRes.json().catch(() => ({}));
                                const reqId = extractRequestId(delRes, errData);
                                if (delRes.status === 403) {
                                    throw new Error(formatErrorWithReq('Недостатньо прав доступу для зміни оплат та відвантажень', reqId));
                                }
                                throw new Error(formatErrorWithReq(errData.error || 'Не вдалося видалити старий запис оплати/відвантаження', reqId));
                            }
                        }
                    }

                    const savedRecords = [];
                    for (const rec of records) {
                        const res = await fetch(`/api/specification-items/${itemId}/payment-shipping`, {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json'
                            },
                            body: JSON.stringify(rec)
                        });
                        if (!res.ok) {
                            const errData = await res.json().catch(() => ({}));
                            const reqId = extractRequestId(res, errData);
                            if (res.status === 403) {
                                throw new Error(formatErrorWithReq('Недостатньо прав доступу для зміни оплат та відвантажень', reqId));
                            }
                            const baseMsg = errData.error || 'Помилка збереження оплати/відвантаження';
                            throw new Error(formatErrorWithReq(baseMsg, reqId));
                        }
                        const resData = await res.json();
                        savedRecords.push({ ...rec, id: resData.id });
                    }
                    records = savedRecords;
                } catch (error) {
                    console.error(error);
                    alert(`Не вдалося зберегти оплати та відвантаження: ${error.message}`);
                    return;
                }
            }

            activeProductRow._payShipRecords = records;

            const infoSpan = activeProductRow.querySelector('.payment-shipping-info');
            if (infoSpan) {
                infoSpan.textContent = `💳 ${totalPay.toFixed(2)} | 📦 ${totalShip.toFixed(2)}`;
            }

            updateSpecificationTotals();
            const contractId = document.getElementById('contract-id')?.value;
            if (contractId) {
                await loadContractSpecifications(contractId);
                await loadContracts();
            }

            modalPayShip.close();

            showToast('Оплати та відвантаження збережено!');
        });
    }
    // --------------------------------------------------------------------------------------------------------------


    // ===========================================================================================
    // 8. ЛОГІКА РОБОТИ З ДОКУМЕНТАМИ ДОГОВОРУ
    // ===========================================================================================

    // 8.1. Завантаження та відображення списку документів договору
    async function loadContractDocuments(contractId) {
        const container = document.getElementById('contract-documents-list');
        if (!container) return;

        container.innerHTML = '<p style="font-size: 12px; color: #666;">Завантаження документів...</p>';

        try {
            const response = await fetch(`/api/contracts/${contractId}/documents`);
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                const reqId = extractRequestId(response, errorData);
                throw new Error(formatErrorWithReq(errorData.error || 'Помилка завантаження документів', reqId));
            }

            const docs = await response.json();

            if (docs.length === 0) {
                container.innerHTML = '<p style="font-size: 13px; color: #666;">Документи відсутні.</p>';
                return;
            }

            // Словник для красивого відображення типів документів українською
            const docTypeNames = {
                "dohovir": "Договір",
                "dodatkova_uhoda": "Додаткова угода",
                "akt_pryimannya_peredachi": "Акт приймання-передачі",
                "akt_posluh": "Акт послуг",
                "akt_davalnynskoyi": "Акт давальницької сировини",
                "vydatkova": "Видаткова накладна",
                "rakhunok": "Рахунок",
                "tekhnichne_zavdannya": "Технічне завдання",
                "memorandum": "Меморандум",
                "nda": "NDA",
                "inshe": "Інше"
            };

            let html = '';
            docs.forEach(doc => {
                const typeName = docTypeNames[doc.doc_type] || doc.doc_type;
                html += `
                    <div class="doc-item">
                        <div>
                            <span style="font-weight: bold; font-size: 11px; color: #0275d8; display: block;">[${typeName}]</span>
                            <a href="/api/documents/${doc.id}/download" target="_blank">${doc.file_name}</a>
                        </div>
                        <button type="button" class="btn-delete-doc" data-id="${doc.id}">Видалити</button>
                    </div>
                `;
            });

            container.innerHTML = html;

            // Прив'язуємо події до кнопок видалення документів
            attachDocumentDeleteEvents(container, contractId);

        } catch (error) {
            console.error(error);
            container.innerHTML = '<p style="font-size: 12px; color: red;">Не вдалося завантажити документи.</p>';
        }
    }
    // ------------------------------------------------------------------------------------------------

    // 8.2. Обробник кліку на кнопку "Завантажити документ"
    const btnUploadDocument = document.getElementById('btn-upload-document');
    if (btnUploadDocument) {
        btnUploadDocument.addEventListener('click', async () => {
            const contractId = document.getElementById('contract-id').value;

            if (!contractId) {
                alert('Будь ласка, спочатку збережіть договір, перш ніж завантажувати документи!');
                return;
            }

            const fileInput = document.getElementById('doc-file-input');
            const docTypeSelect = document.getElementById('doc-type-select');

            if (!fileInput.files || fileInput.files.length === 0) {
                alert('Будь ласка, оберіть файл для завантаження!');
                return;
            }

            const file = fileInput.files[0];
            const docType = docTypeSelect.value;

            const formData = new FormData();
            formData.append('file', file);
            formData.append('doc_type', docType);

            try {
                const response = await fetch(`/api/contracts/${contractId}/documents`, {
                    method: 'POST',
                    body: formData
                });

                if (!response.ok) {
                    const errData = await response.json().catch(() => ({}));
                    const reqId = extractRequestId(response, errData);
                    const baseMsg = errData.error || 'Помилка завантаження файлу';
                    throw new Error(formatErrorWithReq(baseMsg, reqId));
                }

                // Очищаємо поле вибору файлу
                fileInput.value = '';

                // Перезавантажуємо список документів
                await loadContractDocuments(contractId);

            } catch (error) {
                console.error(error);
                alert(`Не вдалося завантажити документ: ${error.message}`);
            }
        });
    }
    // ------------------------------------------------------------------------------------------------

    // 8.3. Видалення документа на сервері
    async function deleteDocumentOnServer(docId, contractId) {
        try {
            const response = await fetch(`/api/documents/${docId}`, {
                method: 'DELETE'
            });

            if (!response.ok) {
                const errData = await response.json().catch(() => ({}));
                const reqId = extractRequestId(response, errData);
                const baseMsg = errData.error || 'Помилка при видаленні документа';
                throw new Error(formatErrorWithReq(baseMsg, reqId));
            }

            // Перезавантажуємо список документів договору
            await loadContractDocuments(contractId);

        } catch (error) {
            console.error(error);
            alert(`Не вдалося видалити документ: ${error.message}`);
        }
    }
    // ------------------------------------------------------------------------------------------------

    // 8.4. Прив'язка подій до кнопок видалення документів у списку
    function attachDocumentDeleteEvents(container, contractId) {
        const deleteButtons = container.querySelectorAll('.btn-delete-doc');
        deleteButtons.forEach(btn => {
            btn.addEventListener('click', async () => {
                const docId = btn.getAttribute('data-id');
                if (confirm('Ви дійсно бажаєте видалити цей документ?')) {
                    await deleteDocumentOnServer(docId, contractId);
                }
            });
        });
    }
    // ---------------------------------------------------------------------------------------------

    // ===========================================================================================
    // 9. ЛОГІКА РОБОТИ експорту даних (наприклад в ексель)
    // ===========================================================================================

    // 9.1. Функція експорту відфільтрованих договорів в Excel
    function exportContractsToExcel() {
        if (!currentFilteredContracts || currentFilteredContracts.length === 0) {
            alert('Немає даних для експорту!');
            return;
        }

        // Формуємо масив даних для Excel з гарними назвами колонок українською
        const excelData = currentFilteredContracts.map((i, index) => {
            const stageTranslations = {
                "concluding": "Укладання",
                "active": "Діючий",
                "without_support": "Діючий (без супроводу)",
                "completed": "Завершений"
            };
            const displayStage = stageTranslations[i.contract_stage] || i.contract_stage || '';

            return {
                "№": index + 1,
                "ID": i.id || '',
                "Реєстр. ном. дог. БР": i.reg_number || '',
                "Номер угоди": i.agreement_number || '',
                "Номер договору": i.contract_number || '',
                "Контрагент 1": i.counterparty_1 || '',
                "Контрагент 2": i.counterparty_2 || '',
                "Дата дог.": formatDateUA(i.contract_date) || '',
                "Дата закінчення": formatDateUA(i.end_date) || '',
                "Статус": displayStage,
                "Валюта": i.currency || 'UAH',
                "Сума договору": parseFloat(i.total_amount) || 0,
                "Оплачено": parseFloat(i.paid_amount) || 0,
                "Відвантажено": parseFloat(i.shipped_amount) || 0,
                "Користувач": i.user || ''
            };
        });

        // Створюємо робочу книгу (Workbook) та аркуш (Worksheet) через SheetJS
        const worksheet = XLSX.utils.json_to_sheet(excelData);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Договори");

        // Генеруємо файл та запускаємо завантаження
        XLSX.writeFile(workbook, "Contracts_Report.xlsx");
    }
    // ---------------------------------------------------------------------------------------------------------

    // 9.2. Прив'язуємо подію кліку до кнопки експорту напряму
    const exportBtn = document.getElementById('btn-export-excel');
    if (exportBtn) {
        exportBtn.addEventListener('click', exportContractsToExcel);
    }
    // ------------------------------------------------------------------------------------------------------------

    // ===========================================================================================
    // 10. Завантаження та рендеринг дедлайнів
    // ===========================================================================================

    // 10.1. Функція завантаження та рендерингу дедлайнів на головній сторінці
    // Глобальний кеш для дедлайнів на головній сторінці


    function loadDashboardDeadlines() {
        const container = document.getElementById('dashboard-deadlines-container');
        if (!container) return;

        fetch('/api/dashboard/deadlines')
            .then(async response => {
                const data = await response.json().catch(() => ({}));
                if (!response.ok) {
                    const reqId = extractRequestId(response, data);
                    throw new Error(formatErrorWithReq(data.error || 'Помилка завантаження дедлайнів', reqId));
                }
                return data;
            })
            .then(data => {
                if (data.error) {
                    container.innerHTML = `<p style="color: red;">Помилка: ${escapeHtml(data.error)}</p>`;
                    return;
                }

                deadlinesCacheList = data;
                renderDashboardDeadlines(deadlinesCacheList);
            })
            .catch(err => {
                console.error('Помилка завантаження дедлайнів:', err);
                container.innerHTML = `<p style="color: red;">Не вдалося завантажити дані дедлайнів: ${escapeHtml(err.message)}</p>`;
            });
    }
    // -----------------------------------------------------------------------------------------------------------

    // 10.2. Функція рендерингу списку дедлайнів із урахуванням обраного фільтра
    function renderDashboardDeadlines(items) {
        const container = document.getElementById('dashboard-deadlines-container');
        if (!container) return;

        // Отримуємо значення обраного фільтра
        const selectedCategory = document.getElementById('filter-deadline-category')?.value || '';
        let filteredItems = items;

        if (selectedCategory) {
            filteredItems = items.filter(i => i.category_label === selectedCategory);
        }

        if (filteredItems.length === 0) {
            container.innerHTML = `<p style="color: #64748b; font-size: 13px; padding: 10px 0;">За обраним фільтром подій не знайдено.</p>`;

            // Оновлюємо міні-статистику до нуля, якщо нічого не знайдено за фільтром
            document.getElementById('stat-expired').innerText = '0';
            document.getElementById('stat-upcoming').innerText = '0';
            document.getElementById('stat-total').innerText = '0';
            return;
        }

        let expiredCount = 0;
        let upcomingCount = 0;
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        let html = `
        <table class="deadline-table">
            <thead>
                <tr>
                    <th style="width: 12%;">Користувач</th>
                    <th style="width: 15%;">Категорія</th>
                    <th style="width: 15%;">Об'єкт / Договір</th>
                    <th style="width: 25%;">Контрагент</th>
                    <th style="width: 25%;">Деталі</th>
                    <th style="width: 12%;">Дата</th>
                    <th style="width: 8%;">Статус</th>
                </tr>
            </thead>
            <tbody>
    `;

        filteredItems.forEach(item => {
            const itemDate = new Date(item.date_obj);
            itemDate.setHours(0, 0, 0, 0);

            const diffTime = itemDate - today;
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

            let badgeHtml = '';
            if (diffDays < 0) {
                expiredCount++;
                badgeHtml = `<span class="badge-expired">Прострочено (${Math.abs(diffDays)} дн.)</span>`;
            } else if (diffDays <= 7) {
                upcomingCount++;
                badgeHtml = `<span class="badge-warning">Спливає (${diffDays} дн.)</span>`;
            } else {
                badgeHtml = `<span class="badge-normal">В нормі (+${diffDays} дн.)</span>`;
            }

            html += `
            <tr>
                <td style="text-align: center;">${item.user || ''}</td>
                <td style="font-weight: 500; text-align: center;">${item.category_label}</td>
                <td style="text-align: center;"><a href="#" class="deadline-contract-link" data-contract-id="${item.contract_id}" style="color: #2563eb; text-decoration: none; font-weight: bold;" title="Відкрити договір">${item.reg_number}</a></td>
                <td>${item.counterparty}</td>
                <td>${item.details}</td>
                <td style="text-align: center; font-weight: bold;">${item.date}</td>
                <td style="text-align: center;">${badgeHtml}</td>
            </tr>
        `;
        });

        html += `</tbody></table>`;
        container.innerHTML = html;

        // Рахуємо статистику по ВСЬОМУ кешу (щоб міні-картки зверху завжди показували реальну загальну кількість прострочених/палаючих подій)
        let totalExpiredAll = 0;
        let totalUpcomingAll = 0;

        deadlinesCacheList.forEach(item => {
            const itemDate = new Date(item.date_obj);
            itemDate.setHours(0, 0, 0, 0);
            const diffDays = Math.ceil((itemDate - today) / (1000 * 60 * 60 * 24));
            if (diffDays < 0) totalExpiredAll++;
            else if (diffDays <= 7) totalUpcomingAll++;
        });

        document.getElementById('stat-expired').innerText = totalExpiredAll;
        document.getElementById('stat-upcoming').innerText = totalUpcomingAll;
        document.getElementById('stat-total').innerText = deadlinesCacheList.length;
    }
    // ------------------------------------------------------------------------------------------------------

    // 10.3. Слухач події зміни фільтра категорій дедлайнів
    document.addEventListener('change', (e) => {
        if (e.target && e.target.id === 'filter-deadline-category') {
            renderDashboardDeadlines(deadlinesCacheList);
        }
    });// ----------------------------------------------------------------------------------------------------------

    // 10.4. Слухач кліків по номерах договорів у таблиці дедлайнів
    document.addEventListener('click', (e) => {
        if (e.target.matches('.deadline-contract-link')) {
            e.preventDefault();
            const contractId = e.target.getAttribute('data-contract-id');
            if (contractId) {
                loadContractDetails(contractId);
            }
        }
    });
    // --------------------------------------------------------------------------------------------------------------

    // ===========================================================================================
    // 11. Загальні функції
    // ===========================================================================================

    // 11.1. Допоміжна функція для форматування грошових сум (наприклад: 12500.5 -> 12 500,50)
    function formatMoney(val) {
        return (parseFloat(val) || 0).toLocaleString('uk-UA', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }
    // -------------------------------------------------------------------------------------------------------

    // 11.2. Допоміжна функція перетворення дати з "РРРР-ММ-ДД" у "ДД.ММ.РРРР"
    function formatDateUA(dateString) {
        if (!dateString) return '';
        // Якщо дата вже у форматі РРРР-ММ-ДД (наприклад, з input type="date" або бази)
        const parts = dateString.split('-');
        if (parts.length === 3) {
            return `${parts[2]}.${parts[1]}.${parts[0]}`;
        }
        return dateString; // Повертаємо як є, якщо формат інший
    }
    // -----------------------------------------------------------------------------------------------------

    // 11.3. Функція красивого спливаючого сповіщення (замість стандартного alert)
    function showToast(message = "Дані збережено!") {
        // Перевіряємо, чи такий елемент уже є на сторінці, якщо ні — створюємо його програмно
        let toast = document.getElementById('custom-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'custom-toast';
            document.body.appendChild(toast);
        }

        // Знаходимо всі відкриті модальні вікна (<dialog open>) і беремо останнє (найвище у Top Layer браузера)
        const openDialogs = document.querySelectorAll('dialog[open]');
        const topDialog = openDialogs.length > 0 ? openDialogs[openDialogs.length - 1] : null;
        const targetParent = topDialog || document.body;

        if (toast.parentElement !== targetParent) {
            targetParent.appendChild(toast);
        }

        toast.textContent = message;

        // Показуємо сповіщення
        toast.classList.add('show');

        // Ховаємо через 3 секунди (3000 мілісекунд)
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
    // ---------------------------------------------------------------------------------

    // 11.4. Очищення форматування при кліку/фокусі на поле, щоб зручно редагувати число
    document.addEventListener('focus', (e) => {
        if (e.target.matches('input[name="product-price"], #spec-total-amount-in-uah')) {
            let val = e.target.value;
            if (val) {
                // Прибираємо пробіли для зручності редагування
                e.target.value = val.replace(/\s/g, '');
            }
        }
    }, true);
    // ------------------------------------------------------------------------------------------------------------

    // 11.5. Форматування та заміна крапки на кому при виході з поля (blur) для цін та загальної суми
    document.addEventListener('blur', (e) => {
        if (e.target.matches('input[name="product-price"], #spec-total-amount-in-uah')) {
            let val = e.target.value.replace(/\s/g, '').replace(',', '.');
            let num = parseFloat(val);
            if (!isNaN(num)) {
                // Форматуємо за українським стандартом з пробілами для тисяч і комою
                e.target.value = num.toLocaleString('uk-UA', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                });
            }
        }
    }, true);
    // ------------------------------------------------------------------------------------------------------------

    // 11.6. Витягуємо ідентифікатор запиту (req) із заголовка або JSON-відповіді
    function extractRequestId(response, errorData = {}) {
        return (
            errorData.req ||
            errorData.request_id ||
            response.headers.get('X-Request-ID') ||
            ''
        );
    }

    // 11.7. Формуємо текст помилки з кодом запиту для скріна/логу
    function formatErrorWithReq(message, reqId) {
        return reqId ? `${message} [req: ${reqId}]` : message;
    }


    // ===========================================================================================
    // 12. Пересування модальних вікон (Drag & Drop за .modal-header)
    // ===========================================================================================

    // 12.1 Пересування модальних вікон (Drag & Drop за .modal-header)
    const dialogs = document.querySelectorAll("dialog");

    dialogs.forEach(dialog => {
        const header = dialog.querySelector(".modal-header");
        if (!header) return;

        let isDragging = false;
        let startX, startY;
        let initialLeft, initialTop;

        // Звільняємо вікно від централізованого шару браузера одразу при відкритті
        dialog.addEventListener("show", () => {
            dialog.style.position = "fixed";
            dialog.style.left = "";
            dialog.style.top = "";
            dialog.style.transform = "";
            dialog.style.margin = "auto";
        });

        header.addEventListener("mousedown", (e) => {
            // Не тягнемо, якщо клікнули на хрестик закриття
            if (e.target.closest('.btn-close')) return;

            isDragging = true;
            startX = e.clientX;
            startY = e.clientY;

            const rect = dialog.getBoundingClientRect();

            // Якщо вікно ще не пересували, фіксуємо його поточні координати перед рухом
            if (!dialog.style.left || dialog.style.position !== "fixed") {
                dialog.style.position = "fixed";
                dialog.style.left = rect.left + "px";
                dialog.style.top = rect.top + "px";
                dialog.style.transform = "none";
                dialog.style.margin = "0";
            }

            initialLeft = parseInt(dialog.style.left, 10) || rect.left;
            initialTop = parseInt(dialog.style.top, 10) || rect.top;

            e.preventDefault();
        });

        document.addEventListener("mousemove", (e) => {
            if (!isDragging) return;

            const dx = e.clientX - startX;
            const dy = e.clientY - startY;

            dialog.style.left = (initialLeft + dx) + "px";
            dialog.style.top = (initialTop + dy) + "px";
        });

        document.addEventListener("mouseup", () => {
            isDragging = false;
        });

        // Скидаємо положення при закритті вікна (щоб наступного разу відкривалося по центру)
        dialog.addEventListener("close", () => {
            dialog.style.left = "";
            dialog.style.top = "";
            dialog.style.transform = "";
            dialog.style.margin = "";
            dialog.style.position = "";
        });
    });
    // --------------------------------------------------------------------------------------------------------

    // ===========================================================================================
    // 13. АДМІН-ПАНЕЛЬ (КЕРУВАННЯ КОРИСТУВАЧАМИ)
    // ===========================================================================================

    // 13.1. Ініціалізація вкладки "Адмін"
    if (btnAdminTab && adminTab && adminContainer) {
        btnAdminTab.addEventListener('click', () => {
            switchTab(adminTab, btnAdminTab);
            loadAdminUsers();
        });
    }
    // -------------------------------------------------------------------------------------------

    // 13.2. Завантаження списку користувачів для адмін-панелі (GET)
    async function loadAdminUsers() {
        if (!adminContainer) return;

        adminContainer.innerHTML = '<p style="color:#64748b;font-size:13px">Завантаження користувачів...</p>';

        try {
            const res = await fetch('/api/admin/users');
            const data = await res.json();

            if (!res.ok || !data.success) {
                const reqId = extractRequestId(res, data);
                const msg = formatErrorWithReq(data.message || data.error || 'Помилка завантаження', reqId);
                adminContainer.innerHTML = `<p style="color:#dc2626">${escapeHtml(msg)}</p>`;
                return;
            }

            renderAdminUsers(data.users || [], data.allowed_roles || ['admin', 'user', 'accountant', 'guest']);
        } catch (err) {
            console.error('Помилка завантаження користувачів:', err);
            const msg = formatErrorWithReq('Помилка мережі', '');
            adminContainer.innerHTML = `<p style="color:#dc2626">${escapeHtml(msg)}</p>`;
        }
    }
    // -------------------------------------------------------------------------------------------

// 13.3. Рендеринг форми створення, таблиці та виклик прив'язки подій
    function renderAdminUsers(users, allowedRoles) {
        if (!adminContainer) return;

        const roleOptionsHtml = (selectedRole) =>
            allowedRoles
                .map((r) => `<option value="${r}" ${selectedRole === r ? 'selected' : ''}>${r}</option>`)
                .join('');

        const rowsHtml = users
            .map((u) => `
                <tr>
                    <td style="padding:8px;border:1px solid #cbd5e1">${u.id}</td>
                    <td style="padding:8px;border:1px solid #cbd5e1">
                        <input type="text" data-user-id="${u.id}" class="admin-user-name" value="${u.user_name || ''}" placeholder="Логін" autocomplete="off" style="padding:4px 8px;width:100%;box-sizing:border-box">
                    </td>
                    <td style="padding:8px;border:1px solid #cbd5e1">
                        <input type="email" data-user-id="${u.id}" class="admin-user-email" value="${u.email || ''}" placeholder="email@example.com" autocomplete="off" style="padding:4px 8px;width:100%;box-sizing:border-box">
                    </td>
                    <td style="padding:8px;border:1px solid #cbd5e1">
                        <select data-user-id="${u.id}" class="admin-role-select" style="padding:4px 8px;width:100%;box-sizing:border-box">
                            ${roleOptionsHtml(u.role)}
                        </select>
                    </td>
                    <td style="padding:8px;border:1px solid #cbd5e1">
                        <input type="password" data-user-id="${u.id}" class="admin-new-password" placeholder="Новий пароль" autocomplete="new-password" style="padding:4px 8px;width:100%;box-sizing:border-box">
                    </td>
                    <td style="padding:8px;border:1px solid #cbd5e1;white-space:nowrap">
                        <button type="button" class="btn-save-user" data-user-id="${u.id}" style="padding:4px 10px;cursor:pointer">
                            Зберегти
                        </button>
                        <button type="button" class="btn-delete-user" data-user-id="${u.id}" data-user-name="${u.user_name}" style="padding:4px 10px;cursor:pointer;color:#dc2626;margin-left:6px">
                            Видалити
                        </button>
                    </td>
                </tr>
            `)
            .join('');

        adminContainer.innerHTML = `
            <form id="admin-create-user-form" autocomplete="off" style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:14px;padding:10px;background:#f8fafc;border:1px solid #cbd5e1">
                <input type="text" id="admin-new-username" placeholder="Логін" autocomplete="off" required style="padding:6px 8px">
                <input type="email" id="admin-new-email" placeholder="Email (необов'язково)" autocomplete="off" style="padding:6px 8px;width:210px">
                <input type="password" id="admin-new-password" placeholder="Пароль" autocomplete="new-password" required style="padding:6px 8px">
                <select id="admin-new-role" style="padding:6px 8px">
                    ${roleOptionsHtml('user')}
                </select>
                <button type="submit" style="padding:6px 12px;cursor:pointer">Створити акаунт</button>
            </form>
            <table style="width:100%;border-collapse:collapse;font-size:14px">
                <thead>
                    <tr style="background:#f8fafc;text-align:left">
                        <th style="padding:8px;border:1px solid #cbd5e1">ID</th>
                        <th style="padding:8px;border:1px solid #cbd5e1">Користувач</th>
                        <th style="padding:8px;border:1px solid #cbd5e1">Email</th>
                        <th style="padding:8px;border:1px solid #cbd5e1">Роль</th>
                        <th style="padding:8px;border:1px solid #cbd5e1">Зміна пароля</th>
                        <th style="padding:8px;border:1px solid #cbd5e1">Дії</th>
                    </tr>
                </thead>
                <tbody>${rowsHtml}</tbody>
            </table>
        `;

        bindAdminUsersEvents();
    }
    // -------------------------------------------------------------------------------------------

    // 13.4. Прив'язка подій створення, загального збереження та видалення
    function bindAdminUsersEvents() {
        if (!adminContainer) return;

        const createForm = document.getElementById('admin-create-user-form');
        if (createForm) {
            createForm.addEventListener('submit', async (e) => {
                e.preventDefault();

                const userNameInput = document.getElementById('admin-new-username');
                const emailInput = document.getElementById('admin-new-email');
                const passwordInput = document.getElementById('admin-new-password');
                const roleSelect = document.getElementById('admin-new-role');
                const submitBtn = createForm.querySelector('button[type="submit"]');

                const payload = {
                    user_name: (userNameInput?.value || '').trim(),
                    email: (emailInput?.value || '').trim(),
                    password: passwordInput?.value || '',
                    role: roleSelect?.value || 'user',
                };

                if (submitBtn) submitBtn.disabled = true;
                try {
                    const res = await fetch('/api/admin/users', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload),
                    });
                    const data = await res.json().catch(() => ({}));
                    const fallbackMsg = res.ok ? 'Користувача створено' : 'Помилка створення';
                    const rawMsg = data.message || data.error || fallbackMsg;
                    const msg = res.ok
                        ? rawMsg
                        : formatErrorWithReq(rawMsg, extractRequestId(res, data));
                    notifyAdmin(msg);

                    if (res.ok) {
                        loadAdminUsers();
                    }
                } catch (err) {
                    console.error('Помилка створення користувача:', err);
                    notifyAdmin('Помилка мережі при створенні користувача');
                } finally {
                    if (submitBtn) submitBtn.disabled = false;
                }
            });
        }

        adminContainer.querySelectorAll('.btn-save-user').forEach((btn) => {
            btn.addEventListener('click', async () => {
                const userId = btn.dataset.userId;
                const userNameInput = adminContainer.querySelector(`.admin-user-name[data-user-id="${userId}"]`);
                const emailInput = adminContainer.querySelector(`.admin-user-email[data-user-id="${userId}"]`);
                const roleSelect = adminContainer.querySelector(`.admin-role-select[data-user-id="${userId}"]`);
                const passwordInput = adminContainer.querySelector(`.admin-new-password[data-user-id="${userId}"]`);

                const userName = (userNameInput?.value || '').trim();
                if (!userName) {
                    notifyAdmin('Введіть ім’я користувача');
                    return;
                }

                const payload = {
                    user_name: userName,
                    email: (emailInput?.value || '').trim(),
                    role: roleSelect?.value || 'user',
                };

                const newPassword = passwordInput?.value || '';
                if (newPassword) {
                    payload.password = newPassword;
                }

                btn.disabled = true;
                try {
                    const res = await fetch(`/api/admin/users/${userId}`, {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload),
                    });
                    const data = await res.json().catch(() => ({}));
                    const fallbackMsg = res.ok ? 'Дані користувача збережено' : 'Помилка збереження';
                    const rawMsg = data.message || data.error || fallbackMsg;
                    const msg = res.ok
                        ? rawMsg
                        : formatErrorWithReq(rawMsg, extractRequestId(res, data));
                    notifyAdmin(msg);

                    if (res.ok) {
                        loadAdminUsers();
                    }
                } catch (err) {
                    console.error('Помилка збереження користувача:', err);
                    notifyAdmin('Помилка мережі при збереженні');
                } finally {
                    btn.disabled = false;
                }
            });
        });

        adminContainer.querySelectorAll('.btn-delete-user').forEach((btn) => {
            btn.addEventListener('click', async () => {
                const userId = btn.dataset.userId;
                const userName = btn.dataset.userName || userId;

                if (!confirm(`Видалити акаунт "${userName}"?`)) return;

                btn.disabled = true;
                try {
                    const res = await fetch(`/api/admin/users/${userId}`, {
                        method: 'DELETE',
                    });
                    const data = await res.json().catch(() => ({}));
                    const fallbackMsg = res.ok ? 'Користувача видалено' : 'Помилка видалення';
                    const rawMsg = data.message || data.error || fallbackMsg;
                    const msg = res.ok
                        ? rawMsg
                        : formatErrorWithReq(rawMsg, extractRequestId(res, data));
                    notifyAdmin(msg);

                    if (res.ok) {
                        loadAdminUsers();
                    }
                } catch (err) {
                    console.error('Помилка видалення користувача:', err);
                    notifyAdmin('Помилка мережі при видаленні користувача');
                } finally {
                    btn.disabled = false;
                }
            });
        });
    }
    // -------------------------------------------------------------------------------------------

    // 13.5. Сповіщення користувача в адмін-панелі
    function notifyAdmin(message) {
        if (typeof showToast === 'function') {
            showToast(message);
        } else {
            alert(message);
        }
    }
    // -------------------------------------------------------------------------------------------


    // ===========================================================================================
    // 13.6. ПІДВКЛАДКИ ТА ЖУРНАЛ КРИТИЧНИХ ЛОГІВ (APP.JSONL)
    // ===========================================================================================

    const btnRefreshAdminLogs = document.getElementById('btn-refresh-admin-logs');
    const btnClearAdminLogFilters = document.getElementById('btn-clear-admin-log-filters');
    const inputLogReqFilter = document.getElementById('admin-log-req-filter');
    const selectLogLevelFilter = document.getElementById('admin-log-level-filter');
    const checkboxLogOnlyCritical = document.getElementById('admin-log-only-critical');
    const lastErrorReqEl = document.getElementById('log-last-error-req');

    function escapeHtml(value) {
        return String(value ?? '')
            .replace(/&/g, '&')
            .replace(/</g, '<')
            .replace(/>/g, '>')
            .replace(/"/g, '"');
    }

    function setAdminSubtab(tabName) {
    const isLogs = tabName === 'logs';
    const isBackups = tabName === 'backups';

    if (adminSubtabUsers) adminSubtabUsers.style.display = (!isLogs && !isBackups) ? 'block' : 'none';
    if (adminSubtabLogs) adminSubtabLogs.style.display = isLogs ? 'block' : 'none';
    if (adminSubtabBackups) adminSubtabBackups.style.display = isBackups ? 'block' : 'none';

    const setBtnStyle = (btn, active) => {
        if (!btn) return;
        btn.classList.toggle('active', active);
        btn.style.background = active ? '#2563eb' : '#f8fafc';
        btn.style.color = active ? '#fff' : '#0f172a';
    };

    setBtnStyle(btnAdminSubtabUsers, !isLogs && !isBackups);
    setBtnStyle(btnAdminSubtabLogs, isLogs);
    setBtnStyle(btnAdminSubtabBackups, isBackups);

    if (isLogs) {
        loadAdminLogs();
    } else if (isBackups) {
        loadAdminBackups();
    }
}

    async function loadAdminLogs() {
        const container = document.getElementById('admin-logs-container');
        const metaEl = document.getElementById('admin-logs-meta');
        if (!container) return;

        const reqVal = (inputLogReqFilter?.value || '').trim();
        const levelVal = (selectLogLevelFilter?.value || '').trim();
        const onlyCritical = checkboxLogOnlyCritical ? checkboxLogOnlyCritical.checked : true;

        const params = new URLSearchParams({
            limit: '100',
            only_critical: onlyCritical ? '1' : '0',
        });
        if (reqVal) params.set('req', reqVal);
        if (levelVal) params.set('level', levelVal);

        container.innerHTML = '<p style="color:#64748b;font-size:13px;padding:12px">Завантаження логів...</p>';

        try {
            const response = await fetch(`/api/admin/logs?${params.toString()}`);
            const data = await response.json().catch(() => ({}));

            if (!response.ok || !data.success) {
                const reqId = extractRequestId(response, data);
                const msg = formatErrorWithReq(data.message || data.error || 'Не вдалося завантажити логи', reqId);
                container.innerHTML = `<p style="color:#dc2626;font-size:13px;padding:12px">${escapeHtml(msg)}</p>`;
                return;
            }

            const summary = data.summary || {};
            const stat5xx = document.getElementById('log-stat-5xx');
            const stat403 = document.getElementById('log-stat-403');
            const statAuth = document.getElementById('log-stat-auth');

            if (stat5xx) stat5xx.textContent = summary.errors_5xx ?? 0;
            if (stat403) stat403.textContent = summary.forbidden_403 ?? 0;
            if (statAuth) statAuth.textContent = summary.auth_warnings ?? 0;
            if (lastErrorReqEl) {
                const lastReq = summary.last_error_req || '—';
                lastErrorReqEl.textContent = lastReq;
                lastErrorReqEl.dataset.req = summary.last_error_req || '';
            }

            if (metaEl) {
                metaEl.textContent = `Файл: ${data.log_path || 'app.jsonl'} | Проскановано рядків: ${summary.scanned_lines ?? 0} | Показано: ${(data.logs || []).length}`;
            }

            const logs = data.logs || [];
            if (!logs.length) {
                container.innerHTML = '<p style="color:#64748b;font-size:13px;padding:12px">Записів за поточним фільтром немає.</p>';
                return;
            }

            const rowsHtml = logs.map((item) => {
                const level = String(item.level || '').toUpperCase();
                const status = item.status ?? '-';
                const badgeColor = level === 'ERROR' || Number(status) >= 500
                    ? '#dc2626'
                    : (Number(status) === 403 ? '#d97706' : '#334155');

                const reqCode = item.req && item.req !== '-' ? item.req : '';
                const reqCell = reqCode
                    ? `<button type="button" class="btn-filter-log-req" data-req="${escapeHtml(reqCode)}" style="border:none;background:#e2e8f0;border-radius:4px;padding:2px 6px;cursor:pointer;font-family:monospace;font-size:12px">${escapeHtml(reqCode)}</button>`
                    : '—';

                const excBlock = item.exc
                    ? `<details style="margin-top:4px"><summary style="cursor:pointer;font-size:12px;color:#0f172a">Деталі / exc</summary><pre style="margin:6px 0 0;padding:8px;background:#0f172a;color:#e2e8f0;border-radius:6px;font-size:11px;white-space:pre-wrap;overflow-x:auto">${escapeHtml(item.exc)}</pre></details>`
                    : '';

                return `
                    <tr>
                        <td style="padding:8px;border-bottom:1px solid #e2e8f0;white-space:nowrap;font-size:12px">${escapeHtml(item.ts || '')}</td>
                        <td style="padding:8px;border-bottom:1px solid #e2e8f0;font-weight:bold;color:${badgeColor};font-size:12px">${escapeHtml(level || '-')}</td>
                        <td style="padding:8px;border-bottom:1px solid #e2e8f0;font-size:12px">${escapeHtml(status)}</td>
                        <td style="padding:8px;border-bottom:1px solid #e2e8f0">${reqCell}</td>
                        <td style="padding:8px;border-bottom:1px solid #e2e8f0;font-size:12px;white-space:nowrap">${escapeHtml(item.method || '')} ${escapeHtml(item.path || '')}</td>
                        <td style="padding:8px;border-bottom:1px solid #e2e8f0;font-size:12px">${escapeHtml(item.user || item.user_id || '-')}</td>
                        <td style="padding:8px;border-bottom:1px solid #e2e8f0;font-size:12px">${escapeHtml(item.msg || '')}${excBlock}</td>
                    </tr>
                `;
            }).join('');

            container.innerHTML = `
                <table style="width:100%;border-collapse:collapse;text-align:left">
                    <thead>
                        <tr style="background:#f8fafc;font-size:12px;color:#475569">
                            <th style="padding:8px;border-bottom:1px solid #cbd5e1">Час</th>
                            <th style="padding:8px;border-bottom:1px solid #cbd5e1">Рівень</th>
                            <th style="padding:8px;border-bottom:1px solid #cbd5e1">Статус</th>
                            <th style="padding:8px;border-bottom:1px solid #cbd5e1">req</th>
                            <th style="padding:8px;border-bottom:1px solid #cbd5e1">Запит</th>
                            <th style="padding:8px;border-bottom:1px solid #cbd5e1">Користувач</th>
                            <th style="padding:8px;border-bottom:1px solid #cbd5e1">Повідомлення</th>
                        </tr>
                    </thead>
                    <tbody>${rowsHtml}</tbody>
                </table>
            `;

            container.querySelectorAll('.btn-filter-log-req').forEach((btn) => {
                btn.addEventListener('click', () => {
                    if (inputLogReqFilter) {
                        inputLogReqFilter.value = btn.dataset.req || '';
                        loadAdminLogs();
                    }
                });
            });
        } catch (err) {
            console.error('Помилка завантаження логів:', err);
            const msg = formatErrorWithReq('Помилка мережі при завантаженні логів', '');
            container.innerHTML = `<p style="color:#dc2626;font-size:13px;padding:12px">${escapeHtml(msg)}</p>`;
        }
    }

    if (btnAdminSubtabUsers) {
        btnAdminSubtabUsers.addEventListener('click', () => setAdminSubtab('users'));
    }
    if (btnAdminSubtabLogs) {
        btnAdminSubtabLogs.addEventListener('click', () => setAdminSubtab('logs'));
    }
    if (btnRefreshAdminLogs) {
        btnRefreshAdminLogs.addEventListener('click', loadAdminLogs);
    }
    if (inputLogReqFilter) {
        inputLogReqFilter.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') loadAdminLogs();
        });
    }
    if (selectLogLevelFilter) {
        selectLogLevelFilter.addEventListener('change', loadAdminLogs);
    }
    if (checkboxLogOnlyCritical) {
        checkboxLogOnlyCritical.addEventListener('change', loadAdminLogs);
    }
    if (btnClearAdminLogFilters) {
        btnClearAdminLogFilters.addEventListener('click', () => {
            if (inputLogReqFilter) inputLogReqFilter.value = '';
            if (selectLogLevelFilter) selectLogLevelFilter.value = '';
            if (checkboxLogOnlyCritical) checkboxLogOnlyCritical.checked = true;
            loadAdminLogs();
        });
    }
    if (lastErrorReqEl) {
        lastErrorReqEl.addEventListener('click', () => {
            const req = lastErrorReqEl.dataset.req;
            if (req && inputLogReqFilter) {
                inputLogReqFilter.value = req;
                loadAdminLogs();
            }
        });
    }
    // -------------------------------------------------------------------------------------------

    function formatBytes(bytes) {
    const n = Number(bytes) || 0;
    if (n < 1024) return `${n} B`;
    if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
    if (n < 1024 * 1024 * 1024) return `${(n / (1024 * 1024)).toFixed(1)} MB`;
    return `${(n / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

    function formatUnixTs(ts) {
        if (!ts) return '—';
        return new Date(Number(ts) * 1000).toLocaleString('uk-UA');
    }

    async function loadAdminBackups() {
        const container = document.getElementById('admin-backups-container');
        const metaEl = document.getElementById('admin-backups-meta');
        const logEl = document.getElementById('admin-backups-log');
        if (!container) return;

        container.innerHTML = '<p style="color:#64748b;font-size:13px;padding:12px">Завантаження бекапів...</p>';

        try {
            const res = await fetch('/api/admin/backups');
            const data = await res.json().catch(() => ({}));
            if (!res.ok || !data.success) {
                const msg = formatErrorWithReq(data.message || data.error || 'Помилка завантаження бекапів', extractRequestId(res, data));
                container.innerHTML = `<p style="color:#dc2626;font-size:13px;padding:12px">${escapeHtml(msg)}</p>`;
                return;
            }

            const disk = data.disk || {};
            const statSchedule = document.getElementById('backup-stat-schedule');
            const statDisk = document.getElementById('backup-stat-disk');
            const statScript = document.getElementById('backup-stat-script');

            if (statSchedule) statSchedule.textContent = data.schedule || '—';
            if (statDisk) {
                statDisk.textContent = disk.total_bytes
                    ? `${formatBytes(disk.used_bytes)} / ${formatBytes(disk.total_bytes)} (${disk.used_pct}%)`
                    : 'недоступно';
            }
            if (statScript) {
                statScript.textContent = data.script_exists ? 'OK (виконуваний)' : 'відсутній / без прав';
            }
            if (metaEl) {
                metaEl.textContent = `Каталог: ${data.backup_dir || ''} | Скрипт: ${data.script_path || ''}`;
            }
            if (logEl) {
                logEl.textContent = (data.log_tail || '').trim() || 'Лог порожній';
            }

            const files = data.files || [];
            if (!files.length) {
                container.innerHTML = '<p style="color:#64748b;font-size:13px;padding:12px">Файлів бекапу не знайдено.</p>';
                return;
            }

            const rowsHtml = files.map((f) => `
                <tr>
                    <td style="padding:8px;border-bottom:1px solid #e2e8f0;font-family:monospace;font-size:12px">${escapeHtml(f.name)}</td>
                    <td style="padding:8px;border-bottom:1px solid #e2e8f0;font-size:12px">${f.kind === 'db' ? 'БД (pg_dump)' : 'Код (tar.gz)'}</td>
                    <td style="padding:8px;border-bottom:1px solid #e2e8f0;font-size:12px">${formatBytes(f.size_bytes)}</td>
                    <td style="padding:8px;border-bottom:1px solid #e2e8f0;font-size:12px">${formatUnixTs(f.mtime)}</td>
                    <td style="padding:8px;border-bottom:1px solid #e2e8f0;white-space:nowrap">
                        <a href="/api/admin/backups/${encodeURIComponent(f.name)}/download" style="font-size:12px;margin-right:10px">Скачати</a>
                        <button type="button" class="btn-restore-backup" data-name="${escapeHtml(f.name)}" style="padding:3px 8px;font-size:12px;margin-right:6px;color:#0f766e;cursor:pointer">Відновити</button>
                        <button type="button" class="btn-delete-backup" data-name="${escapeHtml(f.name)}" style="padding:3px 8px;font-size:12px;color:#dc2626;cursor:pointer">Видалити</button>
                    </td>
                </tr>
            `).join('');

            container.innerHTML = `
                <table style="width:100%;border-collapse:collapse;text-align:left">
                    <thead>
                        <tr style="background:#f8fafc;font-size:12px;color:#475569">
                            <th style="padding:8px;border-bottom:1px solid #cbd5e1">Файл</th>
                            <th style="padding:8px;border-bottom:1px solid #cbd5e1">Тип</th>
                            <th style="padding:8px;border-bottom:1px solid #cbd5e1">Розмір</th>
                            <th style="padding:8px;border-bottom:1px solid #cbd5e1">Створено</th>
                            <th style="padding:8px;border-bottom:1px solid #cbd5e1">Дії</th>
                        </tr>
                    </thead>
                    <tbody>${rowsHtml}</tbody>
                </table>
            `;

            container.querySelectorAll('.btn-restore-backup').forEach((btn) => {
                btn.addEventListener('click', async () => {
                    const name = btn.dataset.name;
                    if (!name || !confirm(`Відновити бекап "${name}"? Поточні дані БД або файлів буде перезаписано!`)) return;
                    btn.disabled = true;
                    try {
                        const res = await fetch(`/api/admin/backups/${encodeURIComponent(name)}/restore`, { method: 'POST' });
                        const data = await res.json().catch(() => ({}));
                        notifyAdmin(data.message || (res.ok ? 'Відновлено' : 'Помилка відновлення'));
                        if (res.ok) loadAdminBackups();
                    } catch (err) {
                        notifyAdmin('Помилка мережі при відновленні бекапу');
                    } finally {
                        btn.disabled = false;
                    }
                });
            });

            container.querySelectorAll('.btn-delete-backup').forEach((btn) => {
                btn.addEventListener('click', async () => {
                    const name = btn.dataset.name;
                    if (!name || !confirm(`Видалити файл бекапу "${name}"?`)) return;
                    btn.disabled = true;
                    try {
                        const delRes = await fetch(`/api/admin/backups/${encodeURIComponent(name)}`, { method: 'DELETE' });
                        const delData = await delRes.json().catch(() => ({}));
                        notifyAdmin(delData.message || (delRes.ok ? 'Видалено' : 'Помилка видалення'));
                        if (delRes.ok) loadAdminBackups();
                    } catch (err) {
                        notifyAdmin('Помилка мережі при видаленні бекапу');
                    } finally {
                        btn.disabled = false;
                    }
                });
            });
        } catch (err) {
            container.innerHTML = '<p style="color:#dc2626;font-size:13px;padding:12px">Помилка мережі при завантаженні бекапів.</p>';
        }
    }

    if (btnAdminSubtabBackups) {
        btnAdminSubtabBackups.addEventListener('click', () => setAdminSubtab('backups'));
    }
    const btnRefreshAdminBackups = document.getElementById('btn-refresh-admin-backups');
    if (btnRefreshAdminBackups) {
        btnRefreshAdminBackups.addEventListener('click', loadAdminBackups);
    }
    const btnRunAdminBackup = document.getElementById('btn-run-admin-backup');
    if (btnRunAdminBackup) {
        btnRunAdminBackup.addEventListener('click', async () => {
            if (!confirm('Запустити ручне резервне копіювання зараз?')) return;
            btnRunAdminBackup.disabled = true;
            try {
                const res = await fetch('/api/admin/backups/run', { method: 'POST' });
                const data = await res.json().catch(() => ({}));
                notifyAdmin(data.message || (res.ok ? 'Бекап створено' : 'Помилка запуску бекапу'));
                await loadAdminBackups();
            } catch (err) {
                notifyAdmin('Помилка мережі при запуску бекапу');
            } finally {
                btnRunAdminBackup.disabled = false;
            }
        });
    }




});