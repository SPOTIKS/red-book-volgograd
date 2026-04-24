const animals = [
    {
        id: 1,
        name: "Дрофа",
        latin: "Otis tarda",
        type: "bird",
        emoji: "🦃",
        status: "Исчезающий",
        image: "img/drofa.jpg",
        fact: "Одна из самых тяжелых летающих птиц в мире. В Волгоградской области гнездится в степных балках, но страдает от распашки земель.",
        description: "Дрофа — крупная степная птица, вес самцов может достигать 16 кг. Отличается величественной походкой и характерным брачным танцем.",
        history: "На территории Волгоградской области дрофа исторически была обычным видом. Однако с середины XX века началось катастрофическое сокращение численности из-за распашки целинных степей. В 1960-х годах в регионе насчитывалось несколько тысяч особей, а к 2000-м — менее 100. Сегодня птица находится под строгой охраной, созданы специальные заказники в Старополтавском и Палласовском районах.",
        tags: ["Степь", "Крупная птица"]
    },
    {
        id: 2,
        name: "Орлан-белохвост",
        latin: "Haliaeetus albicilla",
        type: "bird",
        emoji: "🦅",
        status: "Редкий",
        image: "img/orlan.jpg",
        fact: "Крупный хищник, обитает в пойме Волги и Ахтубы. Гнезда строит на старых деревьях, нуждается в охране мест гнездования.",
        description: "Величественная хищная птица с размахом крыльев до 2,5 метров. Узнаваема по белому хвосту и мощному желтому клюву.",
        history: "В Волгоградской области орлан-белохвост всегда был редок, но стабильно гнездился в Волго-Ахтубинской пойме. В 1950-60-х годах численность резко сократилась из-за применения ДДТ и отстрела. К 1970-м в регионе оставалось всего 5-7 гнездящихся пар. Благодаря запрету ядохимикатов и созданию природных парков, к 2020-м годам популяция восстановилась до 30-35 пар.",
        tags: ["Хищник", "Водоемы"]
    },
    {
        id: 3,
        name: "Стрепет",
        latin: "Tetrax tetrax",
        type: "bird",
        emoji: "🐦",
        status: "Сокращающийся",
        image: "img/strepet.jpg",
        fact: "Степная птица, похожая на дрофу, но мельче. Исчезает из-за применения пестицидов и беспокойства в период гнездования.",
        description: "Изящная птица размером с курицу. Самцы в брачный период совершают эффектные прыжки с характерным свистом крыльев.",
        history: "До 1950-х годов стрепет был массовым видом в сухих степях Заволжья. Интенсивная распашка земель под сельхозугодья привела к фрагментации ареала. В 1980-е годы в области насчитывалось около 500 особей. Современные учеты показывают не более 200 птиц. Основные места обитания сохранились в южных районах области.",
        tags: ["Степь", "Миграция"]
    },
    {
        id: 4,
        name: "Филин",
        latin: "Bubo bubo",
        type: "bird",
        emoji: "🦉",
        status: "Редкий",
        image: "img/filin.jpg",
        fact: "Крупнейшая сова региона. Обитает в оврагах и балках Правобережья. Чувствителен к фактору беспокойства.",
        description: "Мощная ночная птица с характерными «ушками» из перьев. Размах крыльев достигает 1,8 метра. Охотится на грызунов и зайцев.",
        history: "Филин в Волгоградской области всегда ассоциировался с глухими оврагами Приволжской возвышенности. В 1970-х годах насчитывалось до 50 гнездовых участков. Браконьерство и разорение гнезд привели к сокращению популяции. Сегодня филин охраняется в природных парках «Щербаковский» и «Нижнехоперский», численность стабилизировалась на уровне 20-25 пар.",
        tags: ["Ночной хищник", "Овраги"]
    },
    {
        id: 5,
        name: "Выхухоль русская",
        latin: "Desmana moschata",
        type: "mammal",
        emoji: "🐭",
        status: "Исчезающий",
        image: "img/vyhuhol.jpg",
        fact: "Эндемик России, реликтовый вид. В регионе обитает в пойменных озерах Хопра и Дона. Гибнет в рыболовных сетях.",
        description: "Небольшой зверек с хоботком и перепончатыми лапами. Прекрасный пловец, строит норы в берегах водоемов.",
        history: "Выхухоль — ровесник мамонта, существует 30 миллионов лет. В Волгоградской области исторически обитала в бассейнах Хопра и Дона. В 1950-х годах была промысловым видом. Массовое использование ставных сетей в 1970-80-х привело к катастрофе: к 2000-м осталось менее 500 особей. Сегодня сохранилась в Нехаевском и Алексеевском районах.",
        tags: ["Водоемы", "Реликт"]
    },
    {
        id: 6,
        name: "Перевязка",
        latin: "Vormela peregusna",
        type: "mammal",
        emoji: "🦡",
        status: "Редкий",
        image: "img/perevyazka.jpg",
        fact: "Пестрый степной хорек. Обитает в южных и заволжских районах области. Исчезает из-за распашки целины.",
        description: "Небольшой хищник с яркой окраской из черных, желтых и белых полос. Охотится на сусликов и полевок.",
        history: "Перевязка — типичный обитатель целинных степей. До 1960-х годов была обычна по всей степной зоне области. Распашка земель под зерновые культуры лишила зверька кормовой базы. В Красную книгу области занесена в 2004 году. Отдельные встречи регистрируются в Палласовском и Ленинском районах.",
        tags: ["Степь", "Мелкий хищник"]
    },
    {
        id: 7,
        name: "Сайгак",
        latin: "Saiga tatarica",
        type: "mammal",
        emoji: "🐐",
        status: "Критический",
        image: "img/saigak.jpg",
        fact: "Единичные заходы на восток области. Исторически обитал в заволжских степях. Сегодня нуждается в реинтродукции.",
        description: "Древняя антилопа с характерным вздутым носом-хоботком. Способна развивать скорость до 80 км/ч.",
        history: "В XVIII-XIX веках сайгак был обычным видом в заволжских степях, стада насчитывали тысячи голов. Неконтролируемая охота в начале XX века привела к полному исчезновению на территории области. Последние заходы из Казахстана отмечались в 1990-х годах. Сейчас обсуждается проект реинтродукции сайгака в Палласовском районе.",
        tags: ["Антилопа", "Полупустыня"]
    },
    {
        id: 8,
        name: "Полоз желтобрюхий",
        latin: "Dolichophis caspius",
        type: "reptile",
        emoji: "🐍",
        status: "Уязвимый",
        image: "img/poloz.jpg",
        fact: "Крупная змея (до 2 м). Обитает на каменистых склонах и в балках. Неядовит, но часто уничтожается человеком.",
        description: "Одна из крупнейших змей Европы. Окраска варьирует от оливковой до почти черной. Превосходно лазает по деревьям.",
        history: "Желтобрюхий полоз всегда был редок на северной границе ареала. В Волгоградской области известен по находкам в меловых балках Дона и его притоков. Численность точно неизвестна — предположительно 200-300 особей. Главная угроза — уничтожение людьми из страха и незнания.",
        tags: ["Змея", "Каменистые степи"]
    },
    {
        id: 9,
        name: "Черепаха болотная",
        latin: "Emys orbicularis",
        type: "reptile",
        emoji: "🐢",
        status: "Сокращающийся",
        image: "img/cherepaha.jpeg",
        fact: "Единственный вид черепах в области. Живет в пойменных водоемах. Страдает от загрязнения воды и отлова.",
        description: "Небольшая черепаха с темным панцирем и желтыми пятнышками. Может жить до 50 лет в природных условиях.",
        history: "Болотная черепаха была многочисленна в пойменных озерах Волги и Дона до 1960-х годов. Зарегулирование стока рек плотинами привело к исчезновению мест обитания. Массовый вылов для продажи в 1990-е годы подорвал популяцию. Сегодня встречается спорадично, в основном в Волго-Ахтубинской пойме.",
        tags: ["Водоемы", "Долгожитель"]
    },
    {
        id: 10,
        name: "Стерлядь",
        latin: "Acipenser ruthenus",
        type: "fish",
        emoji: "🐟",
        status: "Исчезающий",
        image: "img/sterlyad.jpg",
        fact: "Осетровая рыба, обитающая в Волге и Дону. Популяция подорвана браконьерством и плотинами. Занесена в Красную книгу РФ.",
        description: "Пресноводный осетр с характерными костяными пластинами. Достигает длины 1,2 метра и веса до 15 кг.",
        history: "Стерлядь была промысловой рыбой на Волге и Дону веками. В XIX веке волгоградская стерлядь славилась по всей России. Строительство Волжской ГЭС в 1950-х отрезало нерестилища. Браконьерский вылов в 1990-2000-е почти уничтожил популяцию. Сегодня ведется искусственное воспроизводство на рыбозаводах области.",
        tags: ["Осетровые", "Речная рыба"]
    },
    {
        id: 11,
        name: "Шемая черноморская",
        latin: "Alburnus leobergi",
        type: "fish",
        emoji: "🐠",
        status: "Редкий",
        image: "img/shemaya.jpg",
        fact: "Ценная промысловая рыба Цимлянского водохранилища и Дона. Численность восстанавливается благодаря искусственному разведению.",
        description: "Небольшая серебристая рыба из семейства карповых. Отличается нежным вкусом мяса, за что ценилась в кулинарии.",
        history: "Шемая была визитной карточкой Дона. В 1930-х годах уловы достигали сотен тонн. Зарегулирование Дона Цимлянской плотиной в 1952 году нарушило нерестовые миграции. К 1980-м вид оказался на грани исчезновения. С 2000-х годов успешно разводится на Медведицком рыбозаводе, популяция медленно восстанавливается.",
        tags: ["Карповые", "Дон"]
    },
    {
        id: 12,
        name: "Журавль-красавка",
        latin: "Anthropoides virgo",
        type: "bird",
        emoji: "🦩",
        status: "Восстанавливаемый",
        image: "img/krasavka.jpg",
        fact: "Самый маленький журавль. Гнездится в сухих степях Заволжья. Популяция растет благодаря охранным мерам.",
        description: "Изящный журавль высотой около 90 см. Отличается черной грудью и белыми перьями по бокам головы.",
        history: "Журавль-красавка всегда был украшением волгоградских степей. В 1970-х годах из-за распашки земель численность упала до 50-60 пар. Создание заказника «Степной» и экологическое просвещение помогли стабилизировать популяцию. К 2020-м годам в области гнездится уже около 200 пар, вид постепенно выходит из угрожаемой категории.",
        tags: ["Степь", "Изящный"]
    }
];

const grid = document.getElementById('animalGrid');
const filterButtons = document.querySelectorAll('.cat-btn');
const modal = document.getElementById('modal');
const modalClose = document.getElementById('modalClose');

const modalEmoji = document.getElementById('modalEmoji');
const modalTitle = document.getElementById('modalTitle');
const modalLatin = document.getElementById('modalLatin');
const modalImage = document.getElementById('modalImage');
const modalStatus = document.getElementById('modalStatus');
const modalDescription = document.getElementById('modalDescription');
const modalHistory = document.getElementById('modalHistory');
const modalTags = document.getElementById('modalTags');

function displayAnimals(filterType = 'all') {
    grid.innerHTML = '';
    
    const filtered = filterType === 'all' 
        ? animals 
        : animals.filter(animal => animal.type === filterType);

    if (filtered.length === 0) {
        grid.innerHTML = '<p style="grid-column:1/-1; text-align:center; color:#7b6e5d; padding:2rem;">Виды не найдены.</p>';
        return;
    }

    filtered.forEach(animal => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="card-img" style="background: linear-gradient(135deg, #e8e0d1 0%, #f5f0e6 100%);">
                <span style="font-size:3.8rem;">${animal.emoji}</span>
                <span class="status-badge">${animal.status}</span>
            </div>
            <div class="card-body">
                <h2>${animal.name}</h2>
                <div class="latin">${animal.latin}</div>
                <p class="fact">${animal.fact}</p>
                <div class="tags">
                    ${animal.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
            </div>
        `;
        
        card.addEventListener('click', () => openModal(animal));
        
        grid.appendChild(card);
    });
}

function openModal(animal) {
    modalEmoji.textContent = animal.emoji;
    modalTitle.textContent = animal.name;
    modalLatin.textContent = animal.latin;
    modalImage.src = animal.image;
    modalImage.alt = animal.name;
    modalStatus.textContent = animal.status;
    modalDescription.textContent = animal.description;
    modalHistory.innerHTML = `
        <h3>📜 История вида в регионе</h3>
        <p>${animal.history}</p>
    `;
    modalTags.innerHTML = animal.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');
        displayAnimals(filter);
    });
});

document.addEventListener('DOMContentLoaded', () => {
    displayAnimals();
});