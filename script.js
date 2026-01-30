// Thinner Flame Engine
const canvas = document.getElementById('flame-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let mouse = { x: -100, y: -100 };
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});
window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});
class Particle {
    constructor() {
        this.x = mouse.x + (Math.random() - 0.5) * 6;
        this.y = mouse.y;
        this.size = Math.random() * 4 + 0.5;
        this.speedX = (Math.random() - 0.5) * 1;
        this.speedY = (Math.random() * -1.2) - 0.3;
        this.color = Math.random() > 0.2 ? '#2196F3' : '#FFFFFF';
        this.opacity = 1;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.opacity -= 0.01;
        if (this.size > 0.1) this.size -= 0.03;
    }
    draw() {
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.opacity;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (mouse.x > 0) {
        for (let i = 0; i < 3; i++) particles.push(new Particle());
    }
    for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
        if (particles[i].opacity <= 0) {
            particles.splice(i, 1);
            i--;
        }
    }
    requestAnimationFrame(animate);
}
animate();

// Specs Data
const specsData = {
    bike: {
        touring: { title: 'Grand Ultra Pro', specs: { 'Motor': '117 VVT', 'Torque': '166 Nm', 'Material': 'Carbon Steel', 'Tech': 'TFT 12.3"' } },
        cruiser: { title: 'Heritage Blue', specs: { 'Motor': '114 Milwaukee', 'Weight': '316kg', 'Seat': 'Solo Leather', 'ABS': 'Integrated' } },
        sport: { title: 'Apex Sport X', specs: { 'Power': '150 HP', 'Weight': '228kg', 'Modes': 'Track/Road', 'IMU': '6-Axis' } }
    },
    gear: {
        helmet1: { title: 'Aura Carbon X', specs: { 'Material': 'Carbon T300', 'Cert': 'ECE 22.06', 'Weight': '1250g', 'Visor': 'Class 1' } },
        helmet2: { title: 'Modular Shield', specs: { 'Type': 'Modular', 'Material': 'Polycarbonate+', 'Cert': 'DOT/ECE', 'Sun Visor': 'Drop-down' } },
        jacket1: { title: 'Stealth Jacket', specs: { 'Material': 'Kevlar/Leather', 'Protection': 'D3O Level 2', 'Airbag': 'Tech-Air Comp', 'Season': 'All-Year' } },
        padding1: { title: 'D3O Armor Set', specs: { 'Joints': 'Elbow/Knee', 'Type': 'Smart Molecules', 'Safety': 'EN1621-1', 'Thick': '10mm' } },
        boots1: { title: 'Torque Boots', specs: { 'Sole': 'Michelin Dual', 'Closure': 'BOA System', 'Protection': '360 Ankle', 'Slider': 'Magnesium' } }
    }
};

// Initialize Card Backs
function initCardBacks() {
    Object.keys(specsData).forEach(cat => {
        Object.keys(specsData[cat]).forEach(id => {
            const container = document.getElementById(`spec-${cat}-${id}`);
            if (container) {
                const item = specsData[cat][id];
                container.innerHTML = `
                    <h4 style="color: #2196F3; font-weight: 900; margin-bottom: 2rem; font-size: 1.5rem;">${item.title}</h4>
                    <div class="specs-list">
                        ${Object.entries(item.specs).map(([k, v]) => `
                            <div class="spec-item">
                                <span class="spec-label">${k}</span>
                                <span class="spec-value">${v}</span>
                            </div>
                        `).join('')}
                    </div>
                `;
            }
        });
    });
}
document.addEventListener('DOMContentLoaded', initCardBacks);

// Intersection Observer
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
        else entry.target.classList.remove('active');
    });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Financing
const motoPriceInput = document.getElementById('moto-price');
const downPaymentInput = document.getElementById('down-payment');
const dpLabel = document.getElementById('dp-value');
const loanTermInput = document.getElementById('loan-term');
const monthlyDisplay = document.getElementById('monthly-payment');

function calculatePayment() {
    if (!motoPriceInput) return;
    const price = parseFloat(motoPriceInput.value);
    const dpPercent = parseFloat(downPaymentInput.value);
    const term = parseInt(loanTermInput.value);
    dpLabel.innerText = `${dpPercent}%`;
    const dpAmount = price * (dpPercent / 100);
    const loanAmount = price - dpAmount;
    const payment = (loanAmount * 0.012) / (1 - Math.pow(1.012, -term));
    monthlyDisplay.innerText = `$${Math.round(payment).toLocaleString()}`;
}
[motoPriceInput, downPaymentInput, loanTermInput].forEach(el => el && el.addEventListener('input', calculatePayment));

function raiseTicket() {
    const status = document.getElementById('ticket-status');
    status.innerHTML = "> INIT SOPORTE PROTOCOL...<br>> GENERATING TICKET ID...";
    setTimeout(() => {
        status.innerHTML = `✅ TICKET #${Math.floor(Math.random() * 90000 + 10000)} ACTIVE. AGENT ASSIGNED.`;
    }, 1500);
}
function trigger404() { document.getElementById('error-screen').style.display = 'flex'; }
function closeError() { document.getElementById('error-screen').style.display = 'none'; }
