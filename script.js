const getThemeStyles = (isDark) => `
    html, body {
        min-height: 100%;
    }

    body {
        margin: 0;
        font-family: Arial, sans-serif;
        background-color: ${isDark ? '#0f172a' : '#eef2f6'};
        background-image: url('${defaultBackgroundImage}');
        background-attachment: fixed;
        background-size: cover;
        background-position: center;
        background-blend-mode: ${isDark ? 'soft-light' : 'luminosity'};
        color: ${isDark ? '#e2e8f0' : '#1f2937'};
        transition: background 0.4s ease, color 0.3s ease;
    }

    body::before {
        content: '';
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: ${isDark ? 'rgba(11, 20, 36, 0.42)' : 'rgba(245, 248, 251, 0.68)'};
        pointer-events: none;
        z-index: -1;
    }

    header {
        padding: 22px 32px;
        background: ${isDark ? 'rgba(15, 23, 42, 0.88)' : 'rgba(255, 255, 255, 0.92)'};
        backdrop-filter: blur(10px);
        border-bottom: 1px solid ${isDark ? 'rgba(148, 163, 184, 0.08)' : 'rgba(15, 23, 42, 0.08)'};
        position: sticky;
        top: 0;
        z-index: 10;
    }

    .page-title {
        margin: 0;
        font-family: 'Uncial Antiqua', cursive;
        font-size: 2.4rem;
        letter-spacing: 0.02em;
        color: ${isDark ? '#f8fafc' : '#111827'};
        cursor: pointer;
        transition: opacity 0.2s ease;
    }

    .page-title:hover {
        opacity: 0.85;
    }

    main {
        padding: 24px 32px;
        max-width: 1040px;
        margin: 0 auto;
    }

    .options-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        gap: 16px;
        margin-top: 24px;
    }

    .option-card {
        padding: 20px 22px;
        background: ${isDark ? 'rgba(15, 23, 42, 0.94)' : 'rgba(255, 255, 255, 0.92)'};
        border: 1px solid ${isDark ? 'rgba(148, 163, 184, 0.12)' : 'rgba(15, 23, 42, 0.08)'};
        border-radius: 18px;
        cursor: pointer;
        transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
        user-select: none;
        color: ${isDark ? '#e2e8f0' : '#111827'};
        box-shadow: ${isDark ? '0 18px 45px rgba(15, 23, 42, 0.15)' : '0 14px 32px rgba(15, 23, 42, 0.08)'};
    }

    .option-card:hover {
        transform: translateY(-2px);
        border-color: #60a5fa;
    }

    .option-card.selected {
        background: ${isDark ? 'rgba(79, 70, 229, 0.15)' : 'rgba(59, 130, 246, 0.14)'};
        border-color: #6366f1;
    }

    .option-card span {
        display: block;
        font-size: 1rem;
        font-weight: 700;
        color: ${isDark ? '#f8fafc' : '#111827'};
    }

    .option-card small {
        color: ${isDark ? '#cbd5e1' : '#6b7280'};
        margin-top: 8px;
        display: block;
        font-size: 0.94rem;
        line-height: 1.4;
    }

    .details-panel {
        margin-top: 30px;
        padding: 26px;
        background: ${isDark ? 'rgba(15, 23, 42, 0.96)' : 'rgba(255, 255, 255, 0.94)'};
        border: 1px solid ${isDark ? 'rgba(148, 163, 184, 0.12)' : 'rgba(15, 23, 42, 0.08)'};
        border-radius: 22px;
        box-shadow: 0 20px 50px ${isDark ? 'rgba(0, 0, 0, 0.22)' : 'rgba(15, 23, 42, 0.08)'};
        backdrop-filter: blur(10px);
    }

    .details-panel h2 {
        margin: 0 0 14px;
        font-size: 1.55rem;
        color: ${isDark ? '#f8fafc' : '#111827'};
    }

    .details-panel p {
        margin: 0;
        color: ${isDark ? '#cbd5e1' : '#4b5563'};
        line-height: 1.7;
    }

    .detail-section {
        margin-top: 20px;
        padding: 18px;
        border-radius: 16px;
        background: ${isDark ? 'rgba(15, 23, 42, 0.85)' : 'rgba(247, 250, 252, 0.94)'};
        border: 1px solid ${isDark ? 'rgba(148, 163, 184, 0.14)' : 'rgba(15, 23, 42, 0.08)'};
    }

    .detail-section h3 {
        margin: 0 0 10px;
        font-size: 1.1rem;
        color: ${isDark ? '#f8fafc' : '#111827'};
    }

    .detail-section p {
        margin: 0;
        color: ${isDark ? '#cbd5e1' : '#4b5563'};
        line-height: 1.6;
    }

    #themeToggle {
        transition: transform 0.3s ease;
        background: none;
        border: none;
        outline: none;
    }

    #themeToggle:hover {
        transform: scale(1.08);
    }

    #themeToggle .material-icons {
        color: white;
    }

    body.light-theme #themeToggle .material-icons {
        color: black;
    }
`;

let isDarkTheme = true;
const styleElement = document.createElement('style');
document.head.appendChild(styleElement);

const defaultBackgroundImage = 'Northgard-Header.webp';

const applyTheme = (dark) => {
    styleElement.textContent = getThemeStyles(dark);
    isDarkTheme = dark;
    if (dark) {
        document.body.classList.remove('light-theme');
    } else {
        document.body.classList.add('light-theme');
    }
    document.body.style.backgroundImage = `url('${defaultBackgroundImage}')`;
    document.body.style.backgroundBlendMode = dark ? 'soft-light' : 'luminosity';
    localStorage.setItem('theme', dark ? 'dark' : 'light');
};

const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
    applyTheme(!isDarkTheme);
    themeToggle.innerHTML = isDarkTheme ? '<span class="material-icons">dark_mode</span>' : '<span class="material-icons">light_mode</span>';
});

// Apply dark theme by default
applyTheme(true);

// Add scroll to top on title click
const pageTitle = document.getElementById('pageTitle');
pageTitle.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // Unselect any selected clan
    if (activeButton) {
        activeButton.classList.remove('selected');
        activeButton = null;
    }
    // Reset background to default
    document.body.style.backgroundImage = `url('${defaultBackgroundImage}')`;
    document.body.style.backgroundColor = isDarkTheme ? '#0f172a' : '#eef2f6';
    document.body.style.backgroundBlendMode = isDarkTheme ? 'soft-light' : 'luminosity';
    // Reset details panel
    detailsPanel.innerHTML = `
        <h2>Select a clan</h2>
        <p>Click a clan above to open a details tab. Future information will appear here.</p>
    `;
});

const clansGrid = document.getElementById('optionsGrid');
const detailsPanel = document.getElementById('detailsPanel');
let activeButton = null;

const clans = [
    { title: 'Stag', subtitle: 'Economic and Millitary', image: 'stag.jpg', bgColor: '#3b357fff' },
    { title: 'Goat', subtitle: 'Economic', image: 'Goat.jpg', bgColor: '#dfca69ff' },
    { title: 'Wolf', subtitle: 'Millitary', image: 'wolf.jpg', bgColor: '#4b5563' },
    { title: 'Raven', subtitle: 'Economic and Scout', image: 'Raven.webp', bgColor: '#1f2937' },
    { title: 'Bear', subtitle: 'Economic and Millitary Support', image: 'bear.webp', bgColor: '#6b4226' },
    { title: 'Boar', subtitle: 'Economic', image: 'boar.webp', bgColor: '#7c4d24' },
    { title: 'Snake', subtitle: 'Harras', image: 'snake.webp', bgColor: '#2f4f2f' },
    { title: 'Dragon', subtitle: 'Millitary', image: 'Dragon.webp', bgColor: '#416e40ff' },
    { title: 'Horse', subtitle: 'Economic', image: 'horse.webp', bgColor: '#a66f2c' },
    { title: 'Kraken', subtitle: 'Economic and Millitary', image: 'Kraken.webp', bgColor: '#245481ff' },
    { title: 'Ox', subtitle: 'Economic and Millitary', image: 'ox.webp', bgColor: '#5a452d' },
    { title: 'Squirrel', subtitle: 'Support', image: 'squirrel.jpg', bgColor: '#a0683b' },
    { title: 'Rat', subtitle: 'Millitary', image: 'Rat.webp', bgColor: '#334155' },
    { title: 'Eagle', subtitle: 'Clearing and Scout', image: 'eagle.jpg', bgColor: '#b07d3b' },
    { title: 'Lion', subtitle: 'Millitary', image: 'lion.jpg', bgColor: '#b07f30' },
    { title: 'Stoat', subtitle: 'Economic and Support', image: 'stoat.jpg', bgColor: '#8b5f3d' },
    { title: 'Owl', subtitle: 'Economic, Support and Scout', image: 'owl.jpg', bgColor: '#3f2f2f' },
    { title: 'Hounds', subtitle: 'Clearing', image: 'hounds.jpg', bgColor: '#6b4f3b' },
    { title: 'Turtle', subtitle: 'Support and Economic', image: 'turtle.png', bgColor: '#3b5f3b' },
    { title: 'Hippogriff', subtitle: 'Economic and Support', image: 'grifo.jpg', bgColor: '#7e682d' },
];

const showClanDetails = (clan) => {
    const tint = clan.bgColor || (isDarkTheme ? '#0f172a' : '#eef2f6');
    document.body.style.backgroundColor = tint;
    document.body.style.backgroundImage = clan.image ? `url('${clan.image}')` : `url('${defaultBackgroundImage}')`;
    document.body.style.backgroundSize = 'cover';
    document.body.style.backgroundPosition = 'center';
    document.body.style.backgroundAttachment = 'fixed';
    document.body.style.backgroundRepeat = 'no-repeat';
    document.body.style.backgroundBlendMode = isDarkTheme ? 'soft-light' : 'luminosity';

    detailsPanel.innerHTML = `
        <h2>${clan.title}</h2>
        <p>${clan.subtitle}</p>

        <div class="detail-section">
            <h3>Construction order</h3>
            <p>Outline the recommended early build and economy progression for this clan. Use this space to describe priorities and first buildings.</p>
        </div>

        <div class="detail-section">
            <h3>Skill tree</h3>
            <p>Describe the preferred upgrades, tech choices, and passive bonuses that match this clan's strategy.</p>
        </div>

        <div class="detail-section">
            <h3>Military path</h3>
            <p>Explain the combat plan, unit focus, and timing for attacks and defenses.</p>
        </div>
    `;

    detailsPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

clans.forEach((clan, index) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'option-card';
    card.innerHTML = `<span>${clan.title}</span><small>${clan.subtitle}</small>`;
    card.addEventListener('click', () => {
        if (activeButton) {
            activeButton.classList.remove('selected');
        }
        card.classList.add('selected');
        activeButton = card;
        showClanDetails(clan);
    });
    clansGrid.appendChild(card);
});
