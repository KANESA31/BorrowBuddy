
// GET ITEM DETAILS FROM URL

const urlParams = new URLSearchParams(window.location.search);

// Read item information
const name = urlParams.get("name");
const category = urlParams.get("category");
const description = urlParams.get("description");
const locationName = urlParams.get("location");
const image = urlParams.get("image");
const status = urlParams.get("status");

// GET HTML ELEMENTS

const itemImage = document.getElementById("itemImage");
const itemName = document.getElementById("itemName");
const itemCategory = document.getElementById("itemCategory");
const itemDescription = document.getElementById("itemDescription");
const itemLocation = document.getElementById("itemLocation");
const itemStatus = document.getElementById("itemStatus");
const borrowButton = document.getElementById("borrowButton");

// DISPLAY ITEM INFORMATION

if (name) {

    itemName.textContent = name;
    itemCategory.textContent = category || "General";
    itemDescription.textContent =
        description || "No description available.";

    itemLocation.textContent =
        locationName || "Location not specified";

    // Display item image
    if (image && /^https?:\/\//i.test(image)) {
        itemImage.src = image;
    } else {
        itemImage.alt = "Image not available";
        itemImage.style.display = "none";
    }

    // Handle broken image
    itemImage.onerror = function () {
        this.style.display = "none";
    };

    // DISPLAY AVAILABILITY

    if (status === "Available") {

        itemStatus.textContent = "Available";
        itemStatus.style.color = "#10B981";

    } else {

        itemStatus.textContent = "Currently Unavailable";
        itemStatus.style.color = "#14213D";

        borrowButton.disabled = true;
        borrowButton.textContent = "Currently Unavailable";
    }

} else {

    // IF ITEM IS NOT FOUND

    itemName.textContent = "Item Not Found";

    itemDescription.textContent =
        "Please return to Browse Items and select an item.";

    itemCategory.textContent = "Not Available";
    itemLocation.textContent = "Not Available";
    itemStatus.textContent = "Not Available";

    borrowButton.disabled = true;
    borrowButton.textContent = "Item Not Found";
}


// BORROW BUTTON DEMO ACTION

borrowButton.addEventListener("click", function () {

    if (status === "Available" && name) {

        alert(
            "You selected " + name +
            "! Please login to send a borrowing request."
        );

    }

});
