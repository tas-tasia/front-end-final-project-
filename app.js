
// Header Scroll
window.addEventListener("scroll", () => {
    document.querySelector("header")?.classList.toggle("scrolled", window.scrollY > 50);
});


// Burger Menu
const burger = document.querySelector(".burger-menu");
const nav = document.querySelector("nav");

if (burger && nav) {
    burger.onclick = () => {
        nav.classList.toggle('active');
        burger.classList.toggle('active');
    };
    
    nav.querySelectorAll("a").forEach(link => {
        link.onclick = () => {
            nav.classList.remove('active');
            burger.classList.remove('active');
        };
    });
    
    document.onclick = (e) => {
        if (!nav.contains(e.target) && !burger.contains(e.target)) {
            nav.classList.remove('active');
            burger.classList.remove('active');
        }
    };
}


//  Spells API 
const spellsContainer = document.getElementById('spells-grid');

// შემოწმება რომ spells container არსებობს გვერდზე
if (spellsContainer) {
    // API-დან Spells-ის მოთხოვნა
    async function getSpells() {
        try {
            const response = await fetch('https://potterhead-api.vercel.app/api/spells');
            const data = await response.json();
            displaySpells(data);
        } catch(error) {
            spellsContainer.innerHTML = '<p class="error">The magic failed. Try again.</p>';
        }
    }

    // Spells-ის ჩვენება DOM-ში
    function displaySpells(spells) {
        spellsContainer.innerHTML = '';
        
        spells.forEach((spell, index) => {
            const spellRow = document.createElement('div');
            spellRow.className = 'spell-row';
            
            // ანიმაციის დაყოვნება - სათითაოდ გამოჩენა
            spellRow.style.animationDelay = `${index * 0.05}s`;
            
            spellRow.innerHTML = `
                <div class="spell-info">
                    <span class="spell-name">${spell.name}</span>
                    <span class="spell-desc">${spell.description}</span>
                </div>
            `;
            
            spellsContainer.appendChild(spellRow);
        });
    }

    getSpells();
}