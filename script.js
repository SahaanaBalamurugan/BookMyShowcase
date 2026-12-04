
// EVENT PRICES

const eventPrices = {
    music: 499,
    tech: 799,
    art: 399,
    comedy: 299
};

// GET HTML ELEMENTS

const eventType = document.getElementById("eventType");
const tickets = document.getElementById("tickets");

const ticketPrice = document.getElementById("ticketPrice");
const ticketCount = document.getElementById("ticketCount");
const totalPrice = document.getElementById("totalPrice");

// CALCULATE TOTAL PRICE

function calculatePrice() {

    const selectedEvent = eventType.value;

    const quantity = Number(tickets.value);

    const price = eventPrices[selectedEvent] || 0;

    const total = price * quantity;

    ticketPrice.textContent = "₹" + price;
    ticketCount.textContent = quantity;
    totalPrice.textContent = "₹" + total;

}

// UPDATE PRICE WHEN EVENT CHANGES

eventType.addEventListener("change", calculatePrice);

// UPDATE PRICE WHEN TICKET COUNT CHANGES

tickets.addEventListener("input", calculatePrice);

// EVENT CARD BOOKING BUTTON

function selectEvent(event) {

    eventType.value = event;

    calculatePrice();

}

// FORM SUBMISSION

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const selectedEvent = eventType.value;

    const quantity = Number(tickets.value);

    // VALIDATION

    if (name.length < 2) {
        alert("Please enter a valid name.");
        return;
    }

    if (!eventPrices[selectedEvent]) {
        alert("Please select an event.");
        return;
    }

    if (!Number.isInteger(quantity) ||
        quantity < 1 || quantity > 10) {

        alert("Please select between 1 and 10 tickets.");
        return;

    }

    // CALCULATE TOTAL

    const price = eventPrices[selectedEvent];

    const total = price * quantity;

    // STORE BOOKING DETAILS

    const booking = {

        name: name,

        event: eventType.options[
            eventType.selectedIndex
        ].text.split(" - ")[0],

        tickets: quantity,

        price: price,

        total: total

    };

    sessionStorage.setItem(
        "bookingDetails",
        JSON.stringify(booking)
    );

    // REDIRECT TO CONFIRMATION PAGE

    window.location.href = "confirmation.html";

});

// INITIAL PRICE DISPLAY

calculatePrice();

