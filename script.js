// Food Menu Data
const menuItems = [
    // Breakfast Items
    {
        id: 1,
        name: "Paratha",
        category: "breakfast",
        description: "Aloo Paratha with Butter",
        price: "150/-",
        image: "/images/paratha.jpg"
    },
    {
        id: 2,
        name: "Breakfast Biryani",
        category: "breakfast",
        description: "Egg Fried Rice",
        price: "200/-",
        image: "/images/egg-rice.jpg"
    },
    {
        id: 3,
        name: "Omelette",
        category: "breakfast",
        description: "Cheese & Egg Omelette",
        price: "120/-",
        image: "/images/cheese-omelette.jpg"
    },
    {
        id: 4,
        name: "Pancakes",
        category: "breakfast",
        description: "Fluffy Pancakes with Honey",
        price: "180/-",
        image: "/images/pac-cakes.jpg"
    },
    // Lunch Items
    {
        id: 5,
        name: "Chicken Biryani",
        category: "lunch",
        description: "Fragrant Biryani Rice with Chicken",
        price: "299/-",
        image: "/images/chicken-biryani.jpg"
    },
    {
        id: 6,
        name: "Mutton Biryani",
        category: "lunch",
        description: "Premium Mutton Biryani",
        price: "499/-",
        image: "/images/muton-biryani.jpg"
    },
    {
        id: 7,
        name: "Chicken Korma",
        category: "lunch",
        description: "Creamy Chicken Korma with Rice",
        price: "299/-",
        image: "/images/korma.jpg"
    },
    {
        id: 8,
        name: "Beef Nihari",
        category: "lunch",
        description: "Traditional Beef Nihari",
        price: "499/-",
        image: "/images/nihari.jpg"
    },
    {
        id: 9,
        name: "Chicken Karahi",
        category: "lunch",
        description: "Spicy Chicken Karahi",
        price: "349/-",
        image: "/images/chicken-karahi.jpg"
    },
    // Dinner Items
    {
        id: 10,
        name: "Grilled Chicken",
        category: "dinner",
        description: "BBQ Grilled Chicken with Naan",
        price: "399/-",
        image: "/images/grilled-chicken.jpg"
    },
    {
        id: 11,
        name: "Butter Chicken",
        category: "dinner",
        description: "Creamy Butter Chicken with Rice",
        price: "349/-",
        image: "/images/butter-chicken.jpg"
    },
    {
        id: 12,
        name: "Seafood Biryani",
        category: "dinner",
        description: "Shrimp & Fish Biryani",
        price: "599/-",
        image: "/images/seafood-biryani.jpg"
    },
    {
        id: 13,
        name: "Lamb Seekh",
        category: "dinner",
        description: "Minced Lamb Kebab with Chutney",
        price: "449/-",
        image: "/images/lamb-seekh.jpg"
    },
    // Beverage Items
    {
        id: 14,
        name: "Lassi",
        category: "beverage",
        description: "Yogurt & Milk Lassi",
        price: "149/-",
        image: "/images/lassi.jpg"
    },
    {
        id: 15,
        name: "Pina Colada",
        category: "beverage",
        description: "Mango Pina Colada",
        price: "299/-",
        image: "/images/pinacolada.jpg"
    },
    {
        id: 16,
        name: "Cold Brew",
        category: "beverage",
        description: "Iced Coffee with Milk",
        price: "199/-",
        image: "/images/cold-brew.jpg"
    },
    {
        id: 17,
        name: "Smoothie",
        category: "beverage",
        description: "Strawberry Banana Smoothie",
        price: "249/-",
        image: "/images/smoothe.jpg"
    }
];

let currentCategory = 'all';
let currentSearch = '';

// DOM Elements
const menuContainer = document.getElementById('menu-container');
const filterBtns = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('search-item');

// Display menu items
function displayMenuItems(items) {
    if (items.length === 0) {
        menuContainer.innerHTML = '<h2 style="text-align: center; color: red; margin-top: 50px;">Item not found!</h2>';
        return;
    }

    // Group items into rows of 2
    const cardsHTML = items.map(item => `
        <div class="card-1">
            <img src="${item.image}" alt="${item.name}" height="100%" width="250px">
            <div class="card-1-p">
                <h2>${item.name}</h2>
                <p>${item.description}</p>
                <p style="font-weight: bold; color: green;">${item.price}</p>
                <button style="height: 40px; width: 150px; background-color: yellow; font-weight:bold;border-radius: 15px;">Order Now</button>
            </div>
        </div>
    `).join('');

    // Create cards rows
    const rows = [];
    for (let i = 0; i < cardsHTML.length; i += 2) {
        rows.push(cardsHTML.substring(0, cardsHTML.indexOf('</div>') + 6).substring(i * cardsHTML.indexOf('<div class="card-1">'), (i + 1) * cardsHTML.indexOf('<div class="card-1">')));
    }

    // Simpler approach using proper grouping
    let groupedHTML = '';
    items.forEach((item, index) => {
        if (index % 2 === 0) {
            groupedHTML += '<div class="cards">';
        }
        groupedHTML += `
            <div class="card-1">
                <img src="${item.image}" alt="${item.name}" height="100%" width="250px">
                <div class="card-1-p">
                    <h2>${item.name}</h2>
                    <p>${item.description}</p>
                    <p style="font-weight: bold; color: green;">${item.price}</p>
                    <button style="height: 40px; width: 150px; background-color: yellow; font-weight:bold;border-radius: 15px;">Order Now</button>
                </div>
            </div>
        `;
        if (index % 2 === 1 || index === items.length - 1) {
            groupedHTML += '</div>';
        }
    });

    menuContainer.innerHTML = groupedHTML;
}

// Filter items by category
function filterByCategory(category) {
    currentCategory = category;
    currentSearch = '';
    searchInput.value = '';

    if (category === 'all') {
        displayMenuItems(menuItems);
    } else {
        const filtered = menuItems.filter(item => item.category === category);
        displayMenuItems(filtered);
    }
}

// Search items
function searchItems(searchTerm) {
    currentSearch = searchTerm.toLowerCase();
    
    if (currentSearch === '') {
        filterByCategory(currentCategory);
        return;
    }

    const filtered = menuItems.filter(item =>
        item.name.toLowerCase().includes(currentSearch) ||
        item.description.toLowerCase().includes(currentSearch)
    );

    if (filtered.length === 0) {
        alert(`Item "${searchTerm}" not found!`);
        menuContainer.innerHTML = '<h2 style="text-align: center; color: red; margin-top: 50px;">Item not found!</h2>';
    } else {
        displayMenuItems(filtered);
    }
}

// Event listeners for filter buttons
filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.style.backgroundColor = 'yellow');
        // Add active class to clicked button
        e.target.style.backgroundColor = 'orange';
        
        const category = e.target.dataset.category;
        filterByCategory(category);
    });
});

// Event listener for search
searchInput.addEventListener('keyup', (e) => {
    const searchTerm = e.target.value.trim();
    if (searchTerm.length > 0) {
        searchItems(searchTerm);
    } else {
        filterByCategory('all');
    }
});

// Initial display
window.addEventListener('DOMContentLoaded', () => {
    displayMenuItems(menuItems);
    // Set first button as active
    filterBtns[0].style.backgroundColor = 'orange';
});
