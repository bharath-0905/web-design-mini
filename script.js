// MENU ITEMS DATA
const foodItems = [
    {
        name: "Chicken Biryani",
        price: "₹180",
        image: "https://images.unsplash.com/photo-1604908811921-609bccd5f3cc"
    },
    {
        name: "Veg Pizza",
        price: "₹220",
        image: "https://images.unsplash.com/photo-1601924928376-df6b34d5d0e8"
    },
    {
        name: "Burger",
        price: "₹120",
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349"
    }
];

// LOAD MENU ITEMS
const menuContainer = document.getElementById("menuItems");

if (menuContainer) {
    foodItems.forEach(item => {
        menuContainer.innerHTML += `
            <div class="card">
                <img src="${item.image}" alt="">
                <h3>${item.name}</h3>
                <p>${item.price}</p>
            </div>
        `;
    });
}

// CONTACT FORM HANDLING
const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", function(e) {
        e.preventDefault();

        let name = document.getElementById("name").value;
        let email = document.getElementById("email").value;
        let message = document.getElementById("message").value;

        document.getElementById("formOutput").innerHTML =
            `Thank you <b>${name}</b>! We received your message.`;
        
        form.reset();
    });
}
