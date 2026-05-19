// 1. Пул динамических саркастичных фраз Лоргона
const lorgonPhrases = [
    "«Ты противоречишь воле Высшего, но если раскаешься искренне — я подумаю. Возможно. Минут пять.»",
    "«Айвен, твоя Лиса опять бездельничает? Скажи ей, что в моей коллекции еще полно пустых банок.»",
    "«Лучший мечник на континенте не обязан слушать оправдания тех, кто даже рапиру от палки не отличит.»",
    "«Эльхи — враги по определению. Но если этот конкретный эльх умеет держать строй и не ноет, я закрою глаза на его уши. Временно.»",
    "«Прекрати смотреть на моё пальто. Да, оно идеальное. Нет, примерить не дам.»",
    "«Богиня Погребённых воскресила меня не для того, чтобы я тратил время на твои глупые вопросы. Иди лови жуков.»",
    "«Раскаяние принято. Но на всякий случай держи свой щит повыше, когда я рядом.»"
];

let currentPhraseIndex = 0;

function nextPhrase() {
    const phraseElement = document.getElementById('lorgon-phrase');
    currentPhraseIndex = (currentPhraseIndex + 1) % lorgonPhrases.length;
    
    phraseElement.style.opacity = 0;
    setTimeout(() => {
        phraseElement.innerText = lorgonPhrases[currentPhraseIndex];
        phraseElement.style.opacity = 1;
    }, 200);
}

// 2. Генератор легендарной коллекции жуков
const bugTypes = ['🪲', '🪳', '🐜', '🦋', '🐞', '🦗'];
let totalBugsCount = 121; // Стартовое каноничное число (более 120)

function initBugCollection() {
    const container = document.getElementById('bug-container');
    const counter = document.getElementById('bug-counter');
    
    // Генерируем базовое визуальное отображение коллекции
    for (let i = 0; i < 45; i++) {
        createBugIcon(container);
    }
    counter.innerText = totalBugsCount;
}

function createBugIcon(container) {
    const span = document.createElement('span');
    span.className = 'bug-item';
    span.innerText = bugTypes[Math.floor(Math.random() * bugTypes.length)];
    span.title = `Экземпляр №${Math.floor(Math.random() * 500 + 1)}`;
    container.appendChild(span);
}

function addCustomBug() {
    const container = document.getElementById('bug-container');
    const counter = document.getElementById('bug-counter');
    
    createBugIcon(container);
    totalBugsCount++;
    counter.innerText = totalBugsCount;
    
    // Эффектная реакция Лоргона
    const phraseElement = document.getElementById('lorgon-phrase');
    phraseElement.innerText = `«О! Отличный экземпляр жесткокрылого! Положи его во вторую банку слева и не вздумай давать Айвену!»`;
}

// 3. Интерактивная логика Суда Лоргона
function triggerJudge(type) {
    const input = document.getElementById('judge-input').value.trim();
    const output = document.getElementById('judge-output-text');
    
    if (!input && type === 'repent') {
        output.innerText = "«Ты молчишь? И это ты называешь искренним раскаянием? Попробуй еще раз, используя слова!»";
        output.style.backgroundColor = varColor('crimson-light');
        output.style.color = varColor('crimson');
        return;
    }

    if (type === 'repent') {
        output.innerText = `«Я вижу, что твои слова о "${input.substring(0, 20)}..." идут от сердца. Высший милосерден, и я прощаю тебя. Но клинок пока убирать не буду.»`;
        output.style.backgroundColor = "rgba(39, 174, 96, 0.1)";
        output.style.color = varColor('green');
    } else {
        output.innerText = "«Твоя ложь столь же очевидна, как и то, что Айвен подкаблучник у Лисы. Суд окончен, готовь щит!»";
        output.style.backgroundColor = varColor('crimson-light');
        output.style.color = varColor('crimson');
    }
}

// 4. Логика смены настроения при упоминании Руи
function mentionRuya() {
    const mood = document.getElementById('lorgon-mood');
    const output = document.getElementById('family-output-text');
    
    mood.innerText = "Крайнее замешательство / Системный сбой";
    mood.style.color = varColor('crimson');
    
    output.innerText = "Лоргон внезапно замолчал. Его лицо залилось краской, пальцы запутались в полах красного пальто, а шутки про Лису мгновенно испарились. Он судорожно перебирает лапку высушенного жука-оленя.";
    output.style.backgroundColor = varColor('gold-light');
    output.style.color = varColor('text-dark');
}

function resetMood() {
    const mood = document.getElementById('lorgon-mood');
    const output = document.getElementById('family-output-text');
    
    mood.innerText = "Уверенно подшучивает";
    mood.style.color = varColor('green');
    output.innerText = "Лоргон вернул самообладание: «Кхм... Так, о чем я говорил? Ах да, Айвен, так кто из вас в доме главный — ты или её хвост?»";
    output.style.backgroundColor = "transparent";
}

// Вспомогательная функция для чтения CSS переменных
function varColor(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(`--${name}`).trim();
}

// Инициализация при загрузке
window.onload = function() {
    initBugCollection();
};