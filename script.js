// ---------- 1. Menu filter ----------
function showFood(category, clickedButton) {
  var cards = document.getElementsByClassName("card");
  var buttons = document.querySelectorAll(".filters button");

  for (var i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("active");
  }

  clickedButton.classList.add("active");

  for (var j = 0; j < cards.length; j++) {
    if (category === "all" || cards[j].getAttribute("data-category") === category) {
      cards[j].style.display = "";
    } else {
      cards[j].style.display = "none";
    }
  }
}

// ---------- 2. Guests counter ----------
var guests = 2;

function changeGuests(number) {
  guests = guests + number;

  if (guests < 1) {
    guests = 1;
  }

  if (guests > 10) {
    guests = 10;
  }

  document.getElementById("guestCount").innerHTML = guests;
}

// ---------- 3. Reservation form ----------
document.getElementById("reservationForm").addEventListener("submit", function (event) {

  event.preventDefault();

  var name = document.getElementById("name").value;
  var phone = document.getElementById("phone").value;
  var date = document.getElementById("date").value;
  var time = document.getElementById("time").value;
  var message = document.getElementById("message");

  if (name === "" || phone === "" || date === "" || time === "") {

    message.style.color = "#ff9b85";
    message.innerHTML = "Please fill all the details first.";

  } else if (phone.length !== 10 || isNaN(phone)) {

    message.style.color = "#ff9b85";
    message.innerHTML = "Phone number must be 10 digits.";

  } else {

    message.style.color = "#b7e0bd";
    message.innerHTML = "Thank you, " + name + "! Table booked for " + guests + " guests.";

  }

});