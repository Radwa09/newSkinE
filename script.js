// --- GLOBAL THEME MANAGER ---
function initTheme() {
    const html = document.documentElement;
    const themeToggle = document.getElementById('theme-toggle');
    const savedTheme = localStorage.getItem('skine-theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
    html.setAttribute('data-theme', initialTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = html.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            html.setAttribute('data-theme', newTheme);
            localStorage.setItem('skine-theme', newTheme);
        });
    }
}

// --- GLOBAL SCROLL REVEAL ---
function initScrollReveal() {
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
}

// --- PRODUCT DATA & LOGIC ---
let currentSkinType = 'dry'; // Default for professional preview
const products = {
    oily: {
        morning: [
            { step: 1, type: "Gentle Cleanser", name: "Salicylic Acid Purifying Wash", desc: "Dissolves excess sebum and keeps pores clear.", ph: "5.5", conc: "0.5% SA", img: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500&q=80" },
            { step: 2, type: "Antioxidant Serum", name: "Niacinamide 10% + Zinc", desc: "Regulates oil production and minimizes pores.", ph: "6.0", conc: "10% Niacinamide", img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&q=80" },
            { step: 3, type: "Moisturizer", name: "Oil-Free Hyaluronic Gel", desc: "Deeply hydrates without adding weight.", ph: "5.8", conc: "2% HA", img: "https://images.unsplash.com/photo-1594125355977-93043818e991?w=500&q=80" },
            { step: 4, type: "Sun Protection", name: "Matte Finish SPF 50", desc: "Invisible protection with zero grease.", ph: "7.0", conc: "Broad Spectrum", img: "https://images.unsplash.com/photo-1559599101-f09722fb4948?w=500&q=80" }
        ],
        night: [
            { step: 1, type: "Deep Cleanse", name: "Active Charcoal Detox Wash", desc: "Removes environmental pollutants.", ph: "6.5", conc: "Activated Carbon", img: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=500&q=80" },
            { step: 2, type: "Treatment", name: "Retinol 0.5% Night Oil", desc: "Refines texture and targets fine lines.", ph: "N/A", conc: "0.5% Retinol", img: "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=500&q=80" },
            { step: 3, type: "Repair Cream", name: "Squalane Barrier Balm", desc: "Deeply nourishes and rebalances.", ph: "5.5", conc: "100% Squalane", img: "https://images.unsplash.com/photo-1570194065650-d99fb4b8ccb0?w=500&q=80" }
        ]
    },
    dry: {
        morning: [
            { step: 1, type: "Milk Cleanser", name: "Ceramide Gentle Wash", desc: "Cleanses while depositing essential lipids.", ph: "5.5", conc: "3 Essential Ceramides", img: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=500&q=80" },
            { step: 2, type: "Hydration Serum", name: "Hyaluronic Acid 2% + B5", desc: "Attracts moisture for an instant plump effect.", ph: "6.0", conc: "2% Pure HA", img: "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=500&q=80" },
            { step: 3, type: "Cream", name: "Ultra-Rich Barrier Cream", desc: "Heavy-duty hydration for 24-hour comfort.", ph: "5.5", conc: "Oat + Ceramide", img: "https://images.unsplash.com/photo-1570194065650-d99fb4b8ccb0?w=500&q=80" },
            { step: 4, type: "Sun Protection", name: "Glowing Dewy SPF 50", desc: "Protects and leaves a healthy finish.", ph: "7.0", conc: "Zinc + HA", img: "https://images.unsplash.com/photo-1490333313164-27f311f67f08?w=500&q=80" }
        ],
        night: [
            { step: 1, type: "Oil Cleanser", name: "Oat Cleansing Balm", desc: "Melts away makeup and SPF gently.", ph: "N/A", conc: "3% Oat Kernel Oil", img: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=500&q=80" },
            { step: 2, type: "Active", name: "Lactic Acid 10% Resurfacing", desc: "Gentle exfoliation for smooth skin.", ph: "3.8", conc: "10% Lactic Acid", img: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=500&q=80" },
            { step: 3, type: "Sleeping Mask", name: "Avocado Intense Night Mask", desc: "Overnight recovery for dry skin.", ph: "6.0", conc: "Cold-Pressed Avocado", img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&q=80" }
        ]
    },
    combination: {
        morning: [
            { step: 1, type: "Balancing Cleanser", name: "Amino Acid Gentle Wash", desc: "Cleanses T-zone while nourishing cheeks.", ph: "5.5", conc: "11 Amino Acids", img: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=500&q=80" },
            { step: 2, type: "Clarifying Serum", name: "BHA + PHA Balance Drops", desc: "Targets congestion in oily areas.", ph: "4.0", conc: "2% BHA + 5% PHA", img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&q=80" },
            { step: 3, type: "Hydrator", name: "Probiotic Lightweight Emulsion", desc: "Weightless moisture for all zones.", ph: "6.0", conc: "Bifida Ferment", img: "https://images.unsplash.com/photo-1594125355977-93043818e991?w=500&q=80" },
            { step: 4, type: "Sun Protection", name: "Hybrid Fluid SPF 50", desc: "Advanced protection that adapts to zones.", ph: "7.0", conc: "Invisible Shield", img: "https://images.unsplash.com/photo-1559599101-f09722fb4948?w=500&q=80" }
        ],
        night: [
            { step: 1, type: "Gel Cleanser", name: "Rice Water Brightening Wash", desc: "Evenly tones skin while cleansing.", ph: "6.0", conc: "10% Rice Water", img: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500&q=80" },
            { step: 2, type: "Treatment", name: "Azelaic Acid 10% Suspension", desc: "Brightens and reduces blemishes.", ph: "4.9", conc: "10% Azelaic Acid", img: "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=500&q=80" },
            { step: 3, type: "Recovery Gel", name: "Marine Hyaluronics Night Gel", desc: "Intense hydration that feels like water.", ph: "6.0", conc: "Marine Algae Exopolysaccharides", img: "https://images.unsplash.com/photo-1570194065650-d99fb4b8ccb0?w=500&q=80" }
        ]
    },
    sensitive: {
        morning: [
            { step: 1, type: "Gentle Wash", name: "Colloidal Oat Cleansing Milk", desc: "Calms redness on contact.", ph: "5.5", conc: "1% Colloidal Oat", img: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=500&q=80" },
            { step: 2, type: "Calming Serum", name: "Centella Asiatica 100 Ampoule", desc: "Repairs the skin barrier.", ph: "6.5", conc: "100% Cica Extract", img: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=500&q=80" },
            { step: 3, type: "Barrier Cream", name: "Panthenol 5% Rescue Cream", desc: "Forms a protective shield.", ph: "5.8", conc: "5% Vitamin B5", img: "https://images.unsplash.com/photo-1570194065650-d99fb4b8ccb0?w=500&q=80" },
            { step: 4, type: "Sun Protection", name: "Mineral Physical SPF 50", desc: "Fragrance-free mineral shield.", ph: "7.0", conc: "100% Zinc Oxide", img: "https://images.unsplash.com/photo-1490333313164-27f311f67f08?w=500&q=80" }
        ],
        night: [
            { step: 1, type: "Soothing Cleanser", name: "Squalane Rich Cleanser", desc: "Gently dissolves makeup.", ph: "5.5", conc: "Squalane + Glycerin", img: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=500&q=80" },
            { step: 2, type: "Repair Oil", name: "Borage Therapy Face Oil", desc: "Rebuilds highly reactive skin.", ph: "N/A", conc: "GLA-Rich Borage Oil", img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&q=80" },
            { step: 3, type: "Cica Balm", name: "Madecassoside Intensive Balm", desc: "Extreme barrier repair.", ph: "5.5", conc: "Dermatological Cica", img: "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=500&q=80" }
        ]
    }
};

let stream = null;

async function startCamera() {
    const video = document.getElementById('camera-feed');
    const scannerView = document.getElementById('scanner-view');
    const quizIntro = document.getElementById('quiz-intro');
    const scanActions = document.getElementById('scan-actions');

    if (!video) return;

    try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } });
        video.srcObject = stream;
        scannerView.classList.remove('hidden');
        if (quizIntro) quizIntro.classList.add('hidden');
        scanActions.classList.remove('hidden');
    } catch (err) {
        console.error("Error accessing camera: ", err);
    }
}

function stopCamera() {
    if (stream) {
        stream.getTracks().forEach(track => track.stop());
    }
}

function performAIScan() {
    const btn = document.getElementById('perform-scan-btn');
    const scanLine = document.getElementById('scan-line');
    const scanStatus = document.getElementById('scan-status');

    if (!btn) return;

    btn.disabled = true;
    btn.innerText = "Analyzing Clinical Data...";
    scanLine.style.display = 'block';

    const statuses = [
        "Scanning acne activity...",
        "Measuring hydration levels...",
        "Identifying pigmentation areas...",
        "Calculating Step-by-Step routine..."
    ];

    let i = 0;
    const statusInterval = setInterval(() => {
        if (scanStatus) scanStatus.innerText = statuses[i];
        i++;
        if (i >= statuses.length) clearInterval(statusInterval);
    }, 1200);

    setTimeout(() => {
        const types = ['oily', 'dry', 'combination', 'sensitive'];
        currentSkinType = types[Math.floor(Math.random() * types.length)];
        showResults(currentSkinType);
    }, 5500);
}

function showResults(skinType) {
    stopCamera();
    const quizScreen = document.getElementById('quiz-screen');
    const resultScreen = document.getElementById('result-screen');
    const skinTypeText = document.getElementById('skin-type');

    if (quizScreen) quizScreen.classList.add('hidden');
    if (resultScreen) {
        resultScreen.classList.remove('hidden');
        resultScreen.classList.add('result-layout');
    }

    if (skinTypeText) skinTypeText.innerText = skinType.charAt(0).toUpperCase() + skinType.slice(1);

    const statsGrid = document.getElementById('ai-stats');
    if (statsGrid) {
        statsGrid.innerHTML = `
            <div class="stat-item reveal" style="padding: 1rem; border-radius: 15px; background: var(--sf2); border: 1px solid var(--br);">
                <span style="font-size: 0.65rem; color: var(--mu); text-transform: uppercase;">Wrinkles</span>
                <strong style="display: block; font-size: 1.1rem; color: var(--sc);">Low</strong>
            </div>
            <div class="stat-item reveal" style="padding: 1rem; border-radius: 15px; background: var(--sf2); border: 1px solid var(--br);">
                <span style="font-size: 0.65rem; color: var(--mu); text-transform: uppercase;">Pigment</span>
                <strong style="display: block; font-size: 1.1rem; color: var(--sc);">Minor</strong>
            </div>
            <div class="stat-item reveal" style="padding: 1rem; border-radius: 15px; background: var(--sf2); border: 1px solid var(--br);">
                <span style="font-size: 0.65rem; color: var(--mu); text-transform: uppercase;">Hydration</span>
                <strong style="display: block; font-size: 1.1rem; color: var(--sc);">${Math.floor(Math.random() * 30) + 55}%</strong>
            </div>
        `;
        initScrollReveal();
    }

    // Add Clinical Verdict if on a page with a results section
    const verdictContainer = document.getElementById('clinical-verdict');
    if (verdictContainer) {
        verdictContainer.innerHTML = `
            <div class="reveal" style="margin-top: 2rem; padding: 1.5rem; background: linear-gradient(to right, rgba(15, 118, 110, 0.1), transparent); border-left: 4px solid var(--ac); border-radius: 12px;">
                <h4 style="font-size: 0.9rem; color: var(--ac); margin-bottom: 0.5rem; text-transform: uppercase; letter-spacing: 1px;">Dermatologist Verdict</h4>
                <p style="font-size: 0.9rem; line-height: 1.6;">Your ${skinType} profile shows signs of ${skinType === 'oily' ? 'overactive sebaceous glands' : 'compromised lipid barrier'}. We recommend focusing on <strong>pH-balanced</strong> formulations to restore equilibrium.</p>
            </div>
        `;
    }

    if (document.getElementById('product-grid')) {
        displayRoutine('morning');
    }

    // Scroll to results if not in chat
    if (!document.querySelector('.chat-window')) {
        resultScreen.scrollIntoView({ behavior: 'smooth' });
    } else {
        // Special logic for chat: Hide the scanner view entirely
        const scannerView = document.getElementById('scanner-view');
        if (scannerView) scannerView.classList.add('hidden');
    }
}

function displayRoutine(timeOfDay) {
    const productGrid = document.getElementById('product-grid');
    if (!productGrid) return;

    // Update tab UI
    document.querySelectorAll('.tab-btn, .time-tab').forEach(btn => {
        btn.classList.remove('active');
        if (btn.innerText.toLowerCase().includes(timeOfDay)) {
            btn.classList.add('active');
        }
    });

    productGrid.innerHTML = '';
    const routine = products[currentSkinType][timeOfDay];

    routine.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'product-card reveal';
        card.style.animationDelay = `${index * 0.1}s`;
        card.innerHTML = `
            <div style="position: relative;">
                <div style="position: absolute; top: 10px; left: 10px; background: var(--pr); color: white; width: 24px; height: 24px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; font-weight: 700; z-index: 2;">${item.step}</div>
                <img src="${item.img}" alt="${item.name}" style="width: 100%; height: 180px; object-fit: cover; border-radius: 12px; margin-bottom: 1rem;">
                <div style="position: absolute; bottom: 15px; right: 10px; display: flex; gap: 0.4rem;">
                    ${item.ph !== 'N/A' ? `<span style="background: var(--sf2); padding: 2px 6px; border-radius: 4px; font-size: 0.6rem; font-weight: 700; border: 1px solid var(--br);">pH ${item.ph}</span>` : ''}
                    <span style="background: var(--ac); color: var(--te); padding: 2px 6px; border-radius: 4px; font-size: 0.6rem; font-weight: 700;">${item.conc}</span>
                </div>
            </div>
            <div class="product-info">
                <span style="font-size: 0.65rem; color: var(--sc); text-transform: uppercase; font-weight: 700; letter-spacing: 1px;">${item.type}</span>
                <h3 style="font-size: 1.1rem; margin: 0.4rem 0;">${item.name}</h3>
                <p style="font-size: 0.85rem; color: var(--mu); line-height: 1.5; margin-bottom: 1.2rem;">${item.desc}</p>
                <button class="btn btn-secondary" style="width: 100%; padding: 0.6rem; font-size: 0.8rem;" onclick="orderFromPharmacy('${item.name}')">Reserved for you</button>
            </div>
        `;
        productGrid.appendChild(card);
    });

    initScrollReveal();
}

/**
 * Handle Routine Page specific logic
 */
function initRoutinePage() {
    const routineContainer = document.querySelector('.routines-grid'); // Check if we are on routines page
    if (!routineContainer) return;

    // Convert static structure to dynamic grid container
    routineContainer.id = 'product-grid';
    routineContainer.innerHTML = '';

    // Add event listeners to tabs if they exist
    document.querySelectorAll('.time-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            const time = tab.innerText.toLowerCase().includes('morning') ? 'morning' : 'night';
            displayRoutine(time);
        });
    });

    displayRoutine('morning');
}

function orderFromProduct(productName) {
    alert(`SkinE: ${productName} has been reserved at your nearest pharmacy.`);
}

function restartQuiz() {
    const resultScreen = document.getElementById('result-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const quizIntro = document.getElementById('quiz-intro');
    const scannerView = document.getElementById('scanner-view');
    const scanActions = document.getElementById('scan-actions');
    const scanLine = document.getElementById('scan-line');

    if (resultScreen) resultScreen.classList.add('hidden');
    if (quizScreen) quizScreen.classList.remove('hidden');
    if (quizIntro) quizIntro.classList.remove('hidden');
    if (scannerView) scannerView.classList.add('hidden');
    if (scanActions) scanActions.classList.add('hidden');
    if (scanLine) scanLine.style.display = 'none';

    const btn = document.getElementById('perform-scan-btn');
    if (btn) {
        btn.disabled = false;
        btn.innerText = "Begin Your Analysis";
    }
}

// Initializations
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initScrollReveal();
    initRoutinePage();
});
