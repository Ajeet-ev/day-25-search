// Select input box
const searchInput = document.getElementById("searchInput");

// Select all cards
const cards = document.querySelectorAll(".card");

// Run whenever user types
searchInput.addEventListener("input", () => {

    // Get typed text
    const searchText = searchInput.value.toLowerCase();

    // Check every card
    cards.forEach((card) => {

        // Get name from h2
        const name = card.querySelector("h2").textContent.toLowerCase();

        // Compare
        if(name.includes(searchText)){
            card.style.display = "block";
        }else{
            card.style.display = "none";
        }

    });

});