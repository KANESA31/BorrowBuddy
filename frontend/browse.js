
const items = [
    // TECHNOLOGY - 15 ITEMS
    { name: "Laptop", category: "Technology", description: "Useful for coding, projects and daily work.", location: "Coimbatore", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600" },
    { name: "Mechanical Keyboard", category: "Technology", description: "Mechanical keyboard for comfortable typing.", location: "Coimbatore", image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600" },
    { name: "Wireless Mouse", category: "Technology", description: "Wireless mouse for laptops and desktops.", location: "Erode", image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600" },
    { name: "Tablet", category: "Technology", description: "Portable tablet for reading and studying.", location: "Coimbatore", image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600" },
    { name: "Headphones", category: "Technology", description: "Headphones for music and online classes.", location: "Tiruppur", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600" },
    { name: "Bluetooth Speaker", category: "Technology", description: "Portable speaker for music and events.", location: "Erode", image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600" },
    { name: "Webcam", category: "Technology", description: "Webcam for meetings and online classes.", location: "Coimbatore", image: "https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=600" },
    { name: "Power Bank", category: "Technology", description: "Portable charger for your devices.", location: "Salem", image: "https://images.unsplash.com/photo-1609592806596-b43bada2f2c7?w=600" },
    { name: "USB Microphone", category: "Technology", description: "Microphone for recording and streaming.", location: "Coimbatore", image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=600" },
    { name: "External Hard Drive", category: "Technology", description: "Extra storage for important files.", location: "Erode", image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600" },
    { name: "Projector", category: "Technology", description: "Projector for presentations and events.", location: "Coimbatore", image: "https://images.unsplash.com/photo-1535016120720-40c646be5580?w=600" },
    { name: "Smart Watch", category: "Technology", description: "Smart watch for daily activity tracking.", location: "Tiruppur", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600" },
    { name: "USB Hub", category: "Technology", description: "Connect multiple devices to your laptop.", location: "Salem", image: "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=600" },
    { name: "Gaming Controller", category: "Technology", description: "Controller for compatible gaming devices.", location: "Coimbatore", image: "https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=600" },
    { name: "Ring Light", category: "Technology", description: "Lighting for video calls and content creation.", location: "Erode", image: "https://images.unsplash.com/photo-1616423640778-28d1b53229bd?w=600" },

    // BOOKS - 15 ITEMS
    { name: "Java Programming Book", category: "Books", description: "Learn Java programming fundamentals.", location: "Coimbatore", image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600" },
    { name: "Data Structures Book", category: "Books", description: "Study arrays, linked lists and trees.", location: "Erode", image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600" },
    { name: "Database Management Book", category: "Books", description: "Understand SQL and database concepts.", location: "Coimbatore", image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600" },
    { name: "Operating Systems Book", category: "Books", description: "Learn operating system concepts.", location: "Salem", image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=600" },
    { name: "Computer Networks Book", category: "Books", description: "Explore networking and communication.", location: "Coimbatore", image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=600" },
    { name: "Python Programming Book", category: "Books", description: "Beginner-friendly Python programming guide.", location: "Tiruppur", image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=600" },
    { name: "Web Development Book", category: "Books", description: "Learn HTML, CSS and JavaScript.", location: "Erode", image: "https://images.unsplash.com/photo-1513001900722-370f803f498d?w=600" },
    { name: "Artificial Intelligence Book", category: "Books", description: "Introduction to artificial intelligence.", location: "Coimbatore", image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600" },
    { name: "Machine Learning Book", category: "Books", description: "Understand machine learning basics.", location: "Salem", image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=600" },
    { name: "Cloud Computing Book", category: "Books", description: "Learn cloud services and architecture.", location: "Coimbatore", image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=600" },
    { name: "Software Engineering Book", category: "Books", description: "Software development principles and methods.", location: "Erode", image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=600" },
    { name: "Aptitude Practice Book", category: "Books", description: "Practice quantitative and logical aptitude.", location: "Tiruppur", image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600" },
    { name: "English Communication Book", category: "Books", description: "Improve grammar and communication skills.", location: "Coimbatore", image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=600" },
    { name: "Competitive Exam Guide", category: "Books", description: "Practice questions for competitive exams.", location: "Salem", image: "https://images.unsplash.com/photo-1509266272358-7701da638078?w=600" },
    { name: "Novel Collection", category: "Books", description: "A collection of fiction and stories.", location: "Erode", image: "https://images.unsplash.com/photo-1476275466078-4007374efbbe?w=600" },

    // PHOTOGRAPHY - 15 ITEMS
    { name: "DSLR Camera", category: "Photography", description: "Camera for professional photography.", location: "Coimbatore", image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600" },
    { name: "Tripod Stand", category: "Photography", description: "Stable tripod for photos and videos.", location: "Erode", image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=600" },
    { name: "Camera Lens", category: "Photography", description: "Lens for different photography styles.", location: "Coimbatore", image: "https://images.unsplash.com/photo-1617005082133-548c4dd27f35?w=600" },
    { name: "Action Camera", category: "Photography", description: "Compact camera for adventure videos.", location: "Tiruppur", image: "https://images.unsplash.com/photo-1508615070457-7baeba4003ab?w=600" },
    { name: "Gimbal Stabilizer", category: "Photography", description: "Stabilizer for smooth video recording.", location: "Salem", image: "https://images.unsplash.com/photo-1589872307379-0ffdf9829123?w=600" },
    { name: "Camera Flash", category: "Photography", description: "External flash for better lighting.", location: "Coimbatore", image: "https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?w=600" },
    { name: "Memory Card", category: "Photography", description: "Storage card for cameras.", location: "Erode", image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600" },
    { name: "Camera Bag", category: "Photography", description: "Protective bag for camera equipment.", location: "Coimbatore", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600" },
    { name: "Studio Light", category: "Photography", description: "Lighting equipment for photo shoots.", location: "Tiruppur", image: "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?w=600" },
    { name: "Backdrop Stand", category: "Photography", description: "Stand for indoor photography backgrounds.", location: "Salem", image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600" },
    { name: "Camera Remote", category: "Photography", description: "Remote shutter for camera operation.", location: "Coimbatore", image: "https://images.unsplash.com/photo-1502982720700-bfff97f2ecac?w=600" },
    { name: "Drone Camera", category: "Photography", description: "Drone for aerial photos and videos.", location: "Erode", image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=600" },
    { name: "Reflector Set", category: "Photography", description: "Reflectors for controlling photo lighting.", location: "Coimbatore", image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=600" },
    { name: "Video Microphone", category: "Photography", description: "Microphone for clear video audio.", location: "Tiruppur", image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=600" },
    { name: "Portable Photo Printer", category: "Photography", description: "Print photographs on the go.", location: "Salem", image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600" },

    // TOOLS & EQUIPMENT - 15 ITEMS
    { name: "Tool Kit", category: "Tools", description: "Basic home repair tool kit.", location: "Coimbatore", image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600" },
    { name: "Electric Drill Machine", category: "Tools", description: "Drill machine for home and workshop use.", location: "Erode", image: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=600" },
    { name: "Screwdriver Set", category: "Tools", description: "Screwdrivers for different repair tasks.", location: "Coimbatore", image: "https://images.unsplash.com/photo-1581783898377-1c85bf937427?w=600" },
    { name: "Professional Tool Box", category: "Tools", description: "Organized storage for repair equipment.", location: "Tiruppur", image: "https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?w=600" },
    { name: "Hammer Set", category: "Tools", description: "Hammer set for household repairs.", location: "Salem", image: "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=600" },
    { name: "Measuring Tape", category: "Tools", description: "Measuring tape for accurate measurements.", location: "Coimbatore", image: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=600" },
    { name: "Electric Screwdriver", category: "Tools", description: "Power screwdriver for quick repairs.", location: "Erode", image: "https://images.unsplash.com/photo-1581147036324-c1c89c2c8b5c?w=600" },
    { name: "Wrench Set", category: "Tools", description: "Wrenches for tightening and loosening bolts.", location: "Coimbatore", image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600" },
    { name: "Ladder", category: "Tools", description: "Ladder for household maintenance.", location: "Tiruppur", image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=600" },
    { name: "Paint Roller Kit", category: "Tools", description: "Painting kit for walls and furniture.", location: "Salem", image: "https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?w=600" },
    { name: "Garden Tool Set", category: "Tools", description: "Tools for basic gardening work.", location: "Coimbatore", image: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=600" },
    { name: "Glue Gun", category: "Tools", description: "Glue gun for craft and repair projects.", location: "Erode", image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600" },
    { name: "Sewing Machine", category: "Tools", description: "Sewing machine for clothing repairs.", location: "Coimbatore", image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600" },
    { name: "Air Pump", category: "Tools", description: "Air pump for bicycles and sports equipment.", location: "Tiruppur", image: "https://images.unsplash.com/photo-1581092162384-8987c1d64718?w=600" },
    { name: "Safety Equipment Kit", category: "Tools", description: "Basic safety equipment for repair work.", location: "Salem", image: "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?w=600" },

    // SPORTS & FITNESS - 15 ITEMS
    { name: "Football", category: "Sports", description: "Football for practice and matches.", location: "Coimbatore", image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=600" },
    { name: "Basketball", category: "Sports", description: "Basketball for indoor and outdoor games.", location: "Erode", image: "https://images.unsplash.com/photo-1519861531473-9200262188bf?w=600" },
    { name: "Cricket Bat", category: "Sports", description: "Cricket bat for practice sessions.", location: "Coimbatore", image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=600" },
    { name: "Badminton Racket", category: "Sports", description: "Racket for badminton games.", location: "Tiruppur", image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=600" },
    { name: "Yoga Mat", category: "Sports", description: "Comfortable mat for yoga and exercise.", location: "Salem", image: "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=600" },
    { name: "Dumbbells", category: "Sports", description: "Weights for strength training.", location: "Coimbatore", image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600" },
    { name: "Skipping Rope", category: "Sports", description: "Skipping rope for cardio workouts.", location: "Erode", image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600" },
    { name: "Tennis Racket", category: "Sports", description: "Tennis racket for practice and games.", location: "Coimbatore", image: "https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?w=600" },
    { name: "Volleyball", category: "Sports", description: "Volleyball for team sports.", location: "Tiruppur", image: "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=600" },
    { name: "Resistance Bands", category: "Sports", description: "Resistance bands for home workouts.", location: "Salem", image: "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=600" },
    { name: "Cycling Helmet", category: "Sports", description: "Protective helmet for cycling.", location: "Coimbatore", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600" },
    { name: "Skateboard", category: "Sports", description: "Skateboard for recreational riding.", location: "Erode", image: "https://images.unsplash.com/photo-1520045892732-304bc3ac5d8e?w=600" },
    { name: "Camping Tent", category: "Sports", description: "Tent for outdoor camping trips.", location: "Coimbatore", image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600" },
    { name: "Fitness Kettlebell", category: "Sports", description: "Kettlebell for strength and conditioning.", location: "Tiruppur", image: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=600" },
    { name: "Table Tennis Set", category: "Sports", description: "Paddles and ball for table tennis.", location: "Salem", image: "https://images.unsplash.com/photo-1611251135345-18c56206b863?w=600" },

    // LIFESTYLE - 15 ITEMS
    { name: "Travel Backpack", category: "Lifestyle", description: "Backpack for travel and daily use.", location: "Coimbatore", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600" },
    { name: "Suitcase", category: "Lifestyle", description: "Suitcase for short and long trips.", location: "Erode", image: "https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=600" },
    { name: "Folding Chair", category: "Lifestyle", description: "Portable chair for events and outdoor use.", location: "Coimbatore", image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=600" },
    { name: "Air Mattress", category: "Lifestyle", description: "Inflatable mattress for temporary use.", location: "Tiruppur", image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600" },
    { name: "Picnic Basket", category: "Lifestyle", description: "Basket for picnics and outdoor outings.", location: "Salem", image: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=600" },
    { name: "Electric Kettle", category: "Lifestyle", description: "Kettle for quickly boiling water.", location: "Coimbatore", image: "https://images.unsplash.com/photo-1594213114663-d94db9b1716a?w=600" },
    { name: "Camping Chair", category: "Lifestyle", description: "Lightweight chair for camping trips.", location: "Erode", image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=600" },
    { name: "Study Table", category: "Lifestyle", description: "Table for studying and working.", location: "Coimbatore", image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=600" },
    { name: "Desk Lamp", category: "Lifestyle", description: "Lamp for reading and studying.", location: "Tiruppur", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600" },
    { name: "Portable Fan", category: "Lifestyle", description: "Fan for personal cooling.", location: "Salem", image: "https://images.unsplash.com/photo-1543198126-a8ad8e47fb22?w=600" },
    { name: "Dinner Set", category: "Lifestyle", description: "Dinnerware set for small gatherings.", location: "Coimbatore", image: "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=600" },
    { name: "Water Dispenser", category: "Lifestyle", description: "Dispenser for convenient drinking water.", location: "Erode", image: "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=600" },
    { name: "Iron Box", category: "Lifestyle", description: "Electric iron for clothes.", location: "Coimbatore", image: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=600" },
    { name: "Portable Projector Screen", category: "Lifestyle", description: "Screen for home movie nights and events.", location: "Tiruppur", image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600" },
    { name: "Storage Organizer", category: "Lifestyle", description: "Organizer for household storage.", location: "Salem", image: "https://images.unsplash.com/photo-1558997519-83ea9252edf8?w=600" }
];

// Selected sample items are marked unavailable for demonstration.
const unavailableItems = [3, 13, 19, 28, 35, 42, 49, 56, 63, 70, 77, 84];

// HTML elements
const itemsContainer = document.getElementById("itemsContainer");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const itemCount = document.getElementById("itemCount");
const noResults = document.getElementById("noResults");

// DISPLAY ITEMS
function displayItems(itemList) {

    itemsContainer.innerHTML = "";

    itemCount.textContent =
        `Showing ${itemList.length} of ${items.length} items`;

    if (itemList.length === 0) {
        noResults.style.display = "block";
        return;
    }

    noResults.style.display = "none";

    itemList.forEach(function(item) {

        const originalIndex = items.indexOf(item);
        const isAvailable = !unavailableItems.includes(originalIndex);

        const card = document.createElement("div");
        card.className = "item-card";

        // ITEM IMAGE
        const image = document.createElement("img");
        image.src = item.image;
        image.alt = item.name;
        image.loading = "lazy";

        image.onerror = function() {
            image.style.display = "none";
        };

        // ITEM DETAILS CONTAINER
        const details = document.createElement("div");
        details.className = "item-details";

        // ITEM NAME
        const name = document.createElement("h3");
        name.textContent = item.name;

        // CATEGORY
        const category = document.createElement("span");
        category.className = "item-category";
        category.textContent = item.category;

        // DESCRIPTION
        const description = document.createElement("p");
        description.textContent = item.description;

        // LOCATION
        const location = document.createElement("p");
        location.className = "item-location";
        location.textContent = "📍 " + item.location;

        // AVAILABILITY STATUS
        const status = document.createElement("span");
        status.className = isAvailable ? "available" : "unavailable";
        status.textContent = isAvailable
            ? "Available"
            : "Currently Borrowed";

        // VIEW DETAILS BUTTON
        const detailsButton = document.createElement("button");
        detailsButton.className = "borrow-btn";
        detailsButton.textContent = "View Details";

        detailsButton.addEventListener("click", function() {
            openItemDetails(item);
        });

        // BORROW BUTTON
        const borrowButton = document.createElement("button");
        borrowButton.className = "borrow-btn";
        borrowButton.textContent = isAvailable
            ? "Borrow Now"
            : "Unavailable";

        borrowButton.disabled = !isAvailable;

        if (isAvailable) {
            borrowButton.addEventListener("click", function() {
                borrowItem(item.name);
            });
        }

        // ADD ELEMENTS
        details.appendChild(name);
        details.appendChild(category);
        details.appendChild(description);
        details.appendChild(location);
        details.appendChild(status);
        details.appendChild(detailsButton);
        details.appendChild(borrowButton);

        card.appendChild(image);
        card.appendChild(details);

        itemsContainer.appendChild(card);
    });
}

// SEARCH AND CATEGORY FILTER
function filterItems() {

    const searchText = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;

    const filteredItems = items.filter(function(item) {

        const matchesSearch =
            item.name.toLowerCase().includes(searchText) ||
            item.description.toLowerCase().includes(searchText) ||
            item.location.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            item.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayItems(filteredItems);
}

// OPEN ITEM DETAILS PAGE
function openItemDetails(item) {

    const itemIndex = items.indexOf(item);

    if (itemIndex === -1) {
        alert("Item not found!");
        return;
    }

    const status = unavailableItems.includes(itemIndex)
        ? "Unavailable"
        : "Available";

    // Send item information to the details page
    const params = new URLSearchParams({
        name: item.name,
        category: item.category,
        description: item.description,
        location: item.location,
        image: item.image,
        status: status
    });

    // Open item-details.html
    window.location.href =
        "item-details.html?" + params.toString();
}

// BORROW ITEM (DEMO ONLY)
function borrowItem(itemName) {

    alert(
        "You selected: " + itemName +
        "\n\nLogin and borrowing functionality will be connected after backend integration."
    );
}

// EVENT LISTENERS
searchInput.addEventListener("input", filterItems);
categoryFilter.addEventListener("change", filterItems);

// DISPLAY ALL ITEMS WHEN PAGE LOADS
displayItems(items);
