
// =========================
// ТАЙМЕР ГЛАВНОЙ СТРАНИЦЫ
// =========================

const daysElement = document.getElementById("days");

if (daysElement) {

    const festivalDate = new Date("June 12, 2027 12:00:00").getTime();

    function updateCountdown() {
        const now = new Date().getTime();
        const difference = festivalDate - now;

        if (difference <= 0) {
            document.querySelector(".countdown-section h2").textContent =
                "Фестиваль уже начался!";

            document.querySelector(".countdown").style.display = "none";
            return;
        }

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / (1000 * 60)) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        document.getElementById("days").textContent =
            String(days).padStart(2, "0");

        document.getElementById("hours").textContent =
            String(hours).padStart(2, "0");

        document.getElementById("minutes").textContent =
            String(minutes).padStart(2, "0");

        document.getElementById("seconds").textContent =
            String(seconds).padStart(2, "0");
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
}


// =========================
// АРТИСТЫ NEON FEST
// =========================

const artists = [
    {
        id: 1,
        name: "Martin Garrix",
        genre: "EDM",
        day: "12 июня",
        time: "20:00",
        color: "#a21caf",
        initials: "MG"
    },
    {
        id: 2,
        name: "Alan Walker",
        genre: "Electronic",
        day: "12 июня",
        time: "21:00",
        color: "#2563eb",
        initials: "AW"
    },
    {
        id: 3,
        name: "David Guetta",
        genre: "EDM",
        day: "12 июня",
        time: "22:00",
        color: "#db2777",
        initials: "DG"
    },
    {
        id: 4,
        name: "The Weeknd",
        genre: "Pop",
        day: "12 июня",
        time: "23:00",
        color: "#dc2626",
        initials: "TW"
    },
    {
        id: 5,
        name: "Marshmello",
        genre: "Electronic",
        day: "13 июня",
        time: "19:00",
        color: "#0891b2",
        initials: "M"
    },
    {
        id: 6,
        name: "Skrillex",
        genre: "Dubstep",
        day: "13 июня",
        time: "20:00",
        color: "#65a30d",
        initials: "SK"
    },
    {
        id: 7,
        name: "Avicii",
        genre: "EDM",
        day: "13 июня",
        time: "21:00",
        color: "#d97706",
        initials: "A"
    },
    {
        id: 8,
        name: "Zedd",
        genre: "Electronic",
        day: "13 июня",
        time: "22:00",
        color: "#7c3aed",
        initials: "Z"
    }
];

// Получаем сохранённый план
let myPlan = JSON.parse(localStorage.getItem("neonPlan")) || [];

// Находим элементы страницы
const artistsGrid = document.getElementById("artists-grid");
const planCount = document.getElementById("plan-count");

// Показываем количество выбранных артистов
function updatePlanCount() {
    if (planCount) {
        planCount.textContent = myPlan.length;
    }
}

// Создаём карточки артистов
function renderArtists(filter = "all") {
    if (!artistsGrid) return;

    artistsGrid.innerHTML = "";

    const filteredArtists = artists.filter(artist => {
        return filter === "all" || artist.genre === filter;
    });

    filteredArtists.forEach(artist => {
        const isAdded = myPlan.some(item => item.id === artist.id);

        const card = document.createElement("article");
        card.className = "artist-card";

        card.innerHTML = `
            <div class="artist-cover"
                 style="--artist-color: ${artist.color}">
                <span class="artist-number">
                    ARTIST ${String(artist.id).padStart(2, "0")}
                </span>

                <span class="artist-initials">
                    ${artist.initials}
                </span>
            </div>

            <div class="artist-info">
                <h3>${artist.name}</h3>
                <p>${artist.genre}</p>

                <div class="artist-meta">
                    <span>${artist.day}</span>
                    <span>${artist.time}</span>
                </div>

                <button class="add-plan-btn ${isAdded ? "added" : ""}"
                        data-id="${artist.id}">
                    ${isAdded ? "✓ Добавлено в мой план" : "+ Добавить в мой план"}
                </button>
            </div>
        `;

        artistsGrid.appendChild(card);
    });
}

// Добавление и удаление артистов
if (artistsGrid) {
    artistsGrid.addEventListener("click", function(event) {
        const button = event.target.closest(".add-plan-btn");

        if (!button) return;

        const artistId = Number(button.dataset.id);

        const existingIndex = myPlan.findIndex(
            item => item.id === artistId
        );

        if (existingIndex !== -1) {
            myPlan.splice(existingIndex, 1);
        } else {
            const artist = artists.find(
                item => item.id === artistId
            );

            if (artist) {
                myPlan.push(artist);
            }
        }

        localStorage.setItem("neonPlan", JSON.stringify(myPlan));

        renderArtists(
            document.querySelector(".filter-btn.active")?.dataset.filter || "all"
        );

        updatePlanCount();
    });
}

// Фильтры жанров
document.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", function() {
        document.querySelectorAll(".filter-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        renderArtists(this.dataset.filter);
    });
});

// Запуск страницы артистов
if (artistsGrid) {
    renderArtists();
    updatePlanCount();
}

// =========================
// РАСПИСАНИЕ NEON FEST
// =========================

const festivalSchedule = [
    {
        id: 1,
        artistId: 1,
        day: "12 июня",
        time: "20:00",
        stage: "MAIN STAGE"
    },
    {
        id: 2,
        artistId: 2,
        day: "12 июня",
        time: "21:00",
        stage: "NEON STAGE"
    },
    {
        id: 3,
        artistId: 3,
        day: "12 июня",
        time: "22:00",
        stage: "MAIN STAGE"
    },
    {
        id: 4,
        artistId: 4,
        day: "12 июня",
        time: "23:00",
        stage: "UNDERGROUND"
    },
    {
        id: 5,
        artistId: 5,
        day: "13 июня",
        time: "19:00",
        stage: "NEON STAGE"
    },
    {
        id: 6,
        artistId: 6,
        day: "13 июня",
        time: "20:00",
        stage: "UNDERGROUND"
    },
    {
        id: 7,
        artistId: 7,
        day: "13 июня",
        time: "21:00",
        stage: "MAIN STAGE"
    },
    {
        id: 8,
        artistId: 8,
        day: "13 июня",
        time: "22:00",
        stage: "NEON STAGE"
    }
];

let selectedDay = "12 июня";
let selectedStage = "all";

const scheduleList = document.getElementById("schedule-list");
const scheduleCount = document.getElementById("schedule-count");

// Обновляем количество артистов в плане
function updateScheduleCount() {
    if (scheduleCount) {
        scheduleCount.textContent = myPlan.length;
    }
}

// Показываем расписание
function renderSchedule() {
    if (!scheduleList) return;

    scheduleList.innerHTML = "";

    const filteredSchedule = festivalSchedule.filter(item => {
        const correctDay = item.day === selectedDay;

        const correctStage =
            selectedStage === "all" ||
            item.stage === selectedStage;

        return correctDay && correctStage;
    });

    if (filteredSchedule.length === 0) {
        scheduleList.innerHTML = `
            <div class="empty-schedule">
                На этой сцене пока нет выступлений.
            </div>
        `;
        return;
    }

    filteredSchedule.forEach(item => {
        const artist = artists.find(
            artist => artist.id === item.artistId
        );

        if (!artist) return;

        const isAdded = myPlan.some(
            saved => saved.id === artist.id
        );

        const card = document.createElement("article");

        card.className = "schedule-card";

        card.innerHTML = `
            <div class="schedule-time">
                ${item.time}
            </div>

            <div class="schedule-info">
                <h3>${artist.name}</h3>
                <p>${artist.genre} • ${item.day}</p>
                <span class="schedule-stage">
                    ${item.stage}
                </span>
            </div>

            <button
                class="schedule-add-btn ${isAdded ? "added" : ""}"
                data-id="${artist.id}">
                ${isAdded ? "✓ В моём плане" : "+ В мой план"}
            </button>
        `;

        scheduleList.appendChild(card);
    });
}

// Переключение дней
document.querySelectorAll(".day-btn").forEach(button => {
    button.addEventListener("click", function() {

        document.querySelectorAll(".day-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        selectedDay = this.dataset.day;

        renderSchedule();
    });
});

// Переключение сцен
document.querySelectorAll(".stage-btn").forEach(button => {
    button.addEventListener("click", function() {

        document.querySelectorAll(".stage-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        selectedStage = this.dataset.stage;

        renderSchedule();
    });
});

// Добавление артистов в общий план
if (scheduleList) {
    scheduleList.addEventListener("click", function(event) {

        const button = event.target.closest(".schedule-add-btn");

        if (!button) return;

        const artistId = Number(button.dataset.id);

        const existingIndex = myPlan.findIndex(
            item => item.id === artistId
        );

        if (existingIndex !== -1) {
            myPlan.splice(existingIndex, 1);
        } else {
            const artist = artists.find(
                item => item.id === artistId
            );

            if (artist) {
                myPlan.push(artist);
            }
        }

        localStorage.setItem(
            "neonPlan",
            JSON.stringify(myPlan)
        );

        renderSchedule();
        updateScheduleCount();
    });
}

// Запуск расписания
if (scheduleList) {
    renderSchedule();
    updateScheduleCount();
}

// =========================
// ИНТЕРАКТИВНАЯ КАРТА
// =========================

const mapPlaces = {
    main: {
        icon: "🎤",
        name: "MAIN STAGE",
        description: "Главная сцена фестиваля. Здесь выступают главные хедлайнеры NEON FEST.",
        details: "Вместимость: 5 000 человек",
        hours: "12–13 июня • 18:00–00:00"
    },

    neon: {
        icon: "🎧",
        name: "NEON STAGE",
        description: "Сцена электронной музыки с яркими визуальными эффектами и DJ-сетами.",
        details: "Вместимость: 2 000 человек",
        hours: "12–13 июня • 17:00–23:00"
    },

    underground: {
        icon: "🔊",
        name: "UNDERGROUND",
        description: "Танцевальная площадка для любителей энергичной электронной музыки.",
        details: "Вместимость: 1 500 человек",
        hours: "12–13 июня • 18:00–23:00"
    },

    food: {
        icon: "🍔",
        name: "FOOD COURT",
        description: "Зона питания с фудтраками, закусками, напитками и местами для отдыха.",
        details: "Еда и напитки",
        hours: "12–13 июня • 12:00–00:00"
    },

    entrance: {
        icon: "🚪",
        name: "MAIN ENTRANCE",
        description: "Главный вход на территорию фестиваля. Здесь проходит проверка билетов.",
        details: "Вход для посетителей",
        hours: "12–13 июня • с 12:00"
    },

    toilets: {
        icon: "🚻",
        name: "TOILETS",
        description: "Санитарная зона для посетителей фестиваля.",
        details: "Общественные туалеты",
        hours: "Работает во время фестиваля"
    },

    medical: {
        icon: "🏥",
        name: "MEDICAL POINT",
        description: "Медицинский пункт для оказания первой помощи посетителям.",
        details: "Медицинская помощь",
        hours: "Работает во время фестиваля"
    },

    chill: {
        icon: "🌴",
        name: "CHILL ZONE",
        description: "Спокойная зона отдыха, где можно отдохнуть от громкой музыки.",
        details: "Место для отдыха",
        hours: "12–13 июня • 12:00–00:00"
    }
};

// Получаем элементы карты
const mapDetails = document.getElementById("map-details");
const mapButtons = document.querySelectorAll(".map-point");

// Обработка нажатий на объекты
mapButtons.forEach(button => {

    button.addEventListener("click", function() {

        const placeId = this.dataset.place;
        const place = mapPlaces[placeId];

        if (!place || !mapDetails) return;

        // Убираем выделение с других объектов
        mapButtons.forEach(item => {
            item.classList.remove("selected");
        });

        // Выделяем выбранный объект
        this.classList.add("selected");

        // Показываем информацию
        mapDetails.innerHTML = `
            <div class="map-details-icon">
                ${place.icon}
            </div>

            <h3>${place.name}</h3>

            <p>${place.description}</p>

            <br>

            <p>📍 ${place.details}</p>

            <br>

            <p>🕒 ${place.hours}</p>
        `;
    });

});

// =========================
// ПОКУПКА БИЛЕТОВ NEON FEST
// =========================

const ticketPrices = {
    standard: 5000,
    vip: 12000,
    backstage: 25000
};

const ticketNames = {
    standard: "STANDARD",
    vip: "VIP",
    backstage: "BACKSTAGE"
};

let chosenTariff = "";
let chosenSeats = [];

const occupiedSeats = [4, 11, 19, 26, 35];

const seatMap = document.getElementById("seat-map");
const quantitySelect = document.getElementById("ticket-quantity");

const tariffOutput = document.getElementById("selected-tariff");
const seatsOutput = document.getElementById("selected-seats");
const priceOutput = document.getElementById("total-price");

// Создание мест
function createSeats() {
    if (!seatMap) return;

    seatMap.innerHTML = "";

    for (let i = 1; i <= 40; i++) {

        const seat = document.createElement("button");

        seat.type = "button";
        seat.className = "seat";
        seat.textContent = i;
        seat.dataset.seat = i;

        if (occupiedSeats.includes(i)) {
            seat.classList.add("occupied");
            seat.disabled = true;
            seat.title = "Место недоступно";
        } else {
            seat.addEventListener("click", function() {
                toggleSeat(i, seat);
            });
        }

        seatMap.appendChild(seat);
    }
}

// Выбор места
function toggleSeat(id, button) {

    const quantity = Number(quantitySelect.value);

    if (chosenSeats.includes(id)) {

        chosenSeats = chosenSeats.filter(
            seat => seat !== id
        );

        button.classList.remove("selected");

    } else {

        if (chosenSeats.length >= quantity) {
            alert("Ты уже выбрал нужное количество мест!");
            return;
        }

        chosenSeats.push(id);
        button.classList.add("selected");
    }

    updateTicketSummary();
}

// Обновление стоимости
function updateTicketSummary() {

    if (!seatMap) return;

    const quantity = Number(quantitySelect.value);

    tariffOutput.textContent =
        chosenTariff ? ticketNames[chosenTariff] : "Не выбран";

    seatsOutput.textContent =
        chosenSeats.length + " / " + quantity;

    const total = chosenTariff
        ? ticketPrices[chosenTariff] * chosenSeats.length
        : 0;

    priceOutput.textContent =
        total.toLocaleString("ru-RU") + " ₸";
}

// Выбор тарифа
document.querySelectorAll(".tariff-select").forEach(button => {

    button.addEventListener("click", function() {

        chosenTariff = this.dataset.tariff;

        document.querySelectorAll(".tariff-select").forEach(item => {
            item.classList.remove("selected");
            item.textContent = "Выбрать тариф";
        });

        this.classList.add("selected");
        this.textContent = "✓ Тариф выбран";

        updateTicketSummary();

        document.querySelector(".booking-panel").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });

});

// Изменение количества билетов
if (quantitySelect) {

    quantitySelect.addEventListener("change", function() {

        chosenSeats = [];

        document.querySelectorAll(".seat.selected").forEach(seat => {
            seat.classList.remove("selected");
        });

        updateTicketSummary();
    });
}

// Создание схемы мест
if (seatMap) {
    createSeats();
    updateTicketSummary();
}

// Оформление заказа
const purchaseForm = document.getElementById("purchase-form");

if (purchaseForm) {

    purchaseForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("buyer-name").value.trim();
        const email = document.getElementById("buyer-email").value.trim();

        const quantity = Number(quantitySelect.value);

        if (!chosenTariff) {
            alert("Сначала выбери тариф!");
            return;
        }

        if (chosenSeats.length !== quantity) {
            alert("Выбери все необходимые места!");
            return;
        }

        const total = ticketPrices[chosenTariff] * quantity;

        const order = {
            id: "NEON-" + Date.now(),
            buyer: name,
            email: email,
            tariff: ticketNames[chosenTariff],
            quantity: quantity,
            seats: [...chosenSeats],
            total: total,
            date: new Date().toLocaleDateString("ru-RU"),
            createdAt: new Date().toISOString()
        };

        // Сохраняем заказ для личного билета
        localStorage.setItem(
            "neonTicket",
            JSON.stringify(order)
        );

        const message = document.getElementById("purchase-message");

        message.style.display = "block";

        message.innerHTML = `
            <strong>✓ ЗАКАЗ УСПЕШНО ОФОРМЛЕН!</strong>
            <br><br>
            Номер заказа: ${order.id}
            <br>
            Покупатель: ${order.buyer}
            <br>
            Тариф: ${order.tariff}
            <br>
            Места: ${order.seats.join(", ")}
            <br>
            Количество: ${order.quantity}
            <br>
            Стоимость: ${order.total.toLocaleString("ru-RU")} ₸
            <br><br>
            Твой заказ сохранён. Перейди в раздел «Мой билет».
        `;

        purchaseForm.querySelector(".purchase-button").textContent =
            "ЗАКАЗ ОФОРМЛЕН ✓";

        purchaseForm.querySelector(".purchase-button").disabled = true;

        message.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });
}

// =========================
// MY TICKET — NEON FEST
// =========================

(function() {

    const ticketContainer = document.getElementById("ticket-container");

    // Работаем только на странице личного билета
    if (!ticketContainer) return;

    const orderData = localStorage.getItem("neonTicket");

    const noTicket = document.getElementById("no-ticket");

    if (!orderData) {
        ticketContainer.style.display = "none";
        noTicket.style.display = "block";
        return;
    }

    const order = JSON.parse(orderData);

    // Заполняем билет
    document.getElementById("ticket-tariff").textContent = order.tariff;
    document.getElementById("ticket-name").textContent = order.buyer;
    document.getElementById("ticket-email").textContent = order.email;
    document.getElementById("ticket-id").textContent = order.id;
    document.getElementById("ticket-seats").textContent = order.seats.join(", ");
    document.getElementById("ticket-quantity").textContent = order.quantity;
    document.getElementById("ticket-total").textContent =
        order.total.toLocaleString("ru-RU") + " ₸";

    // Генерация QR-кода
    const qrContainer = document.getElementById("ticket-qr");

    if (typeof QRCode !== "undefined") {

        new QRCode(qrContainer, {
            text: JSON.stringify({
                id: order.id,
                tariff: order.tariff,
                quantity: order.quantity,
                seats: order.seats
            }),
            width: 128,
            height: 128,
            colorDark: "#160d20",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.H
        });

    } else {
        qrContainer.textContent = "QR недоступен";
    }

    // =========================
    // МОЙ ПЛАН
    // =========================

    const planContainer = document.getElementById("my-plan-list");

    function loadMyPlan() {

        let savedPlan = null;

        // Ищем сохранённый список артистов
        for (let i = 0; i < localStorage.length; i++) {

            const key = localStorage.key(i);

            if (key && key.toLowerCase().includes("plan")) {

                try {
                    const data = JSON.parse(localStorage.getItem(key));

                    if (Array.isArray(data) && data.length > 0) {
                        savedPlan = data;
                        break;
                    }

                } catch (error) {
                    // Пропускаем неподходящие данные
                }
            }
        }

        if (!savedPlan) {
            planContainer.innerHTML =
                '<p class="empty-plan">Пока нет избранных выступлений. Добавь артистов на странице «Артисты».</p>';
            return;
        }

        planContainer.innerHTML = "";

        savedPlan.forEach(artist => {

            const card = document.createElement("div");
            card.className = "plan-artist";

            const name = typeof artist === "string"
                ? artist
                : artist.name || artist.artist || artist.title || "Артист";

            const genre = typeof artist === "object"
                ? artist.genre || artist.category || ""
                : "";

            const artistName = document.createElement("strong");
            artistName.textContent = name;

            const artistGenre = document.createElement("p");
            artistGenre.textContent = genre;

            card.appendChild(artistName);
            card.appendChild(artistGenre);

            planContainer.appendChild(card);
        });
    }

    loadMyPlan();

})();
