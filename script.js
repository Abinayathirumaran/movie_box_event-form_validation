// navbar-toggler-icon

let menuBtn = document.getElementById("menuBtn");
let menuIcon = document.getElementById("menuIcon")

menuBtn.addEventListener("click", () => {
    if (menuIcon.classList.contains("navbar-toggler-icon")) {
        menuIcon.classList.remove("navbar-toggler-icon");
        menuIcon.innerHTML = '<i class="bi bi-x-lg text-white fs-4"></i>';
    }
    else {
        menuIcon.classList.add("navbar-toggler-icon");
        menuIcon.innerText = "";
    }
}
);

// Form-script

let bookingForm = document.getElementById("bookingForm");
let bookButtons = document.querySelectorAll(".book");


bookButtons.forEach(function (button) {                           //Loops through every Book Now button.
    button.addEventListener("click", function () {
        bookingForm.style.display = "flex";
        bookingForm.scrollIntoView({
            behavior: "smooth"
        })

    });
});

// close-form

let closeForm = document.getElementById("closeForm");
closeForm.addEventListener("click", function () {
    bookingForm.style.display = "none";
});

// booking-form
const form = document.getElementById("paymentForm");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const card = document.getElementById("cardnumber").value;
    const otp = document.getElementById("otp").value;


    // regExp
    // username
    const usernamePattern = /^[A-Za-z ]{3,}$/;
    // email (example_05@gmail.com)
    const emailPattern = /^[A-Za-z0-9._#*]+@gmail\.com$/
    // card
    const cardPattern = /^\d{16}$/;
    // otp
    const otpPattern = /^\d{4}$/;

    if (!usernamePattern.test(username)) {
        document.getElementById("username-error").innerText = "Invalid Username";
        return;
    } else {
        document.getElementById("username-error").innerText = "";
    }

    if (!emailPattern.test(email)) {
        document.getElementById("email-error").innerText = "Invalid Email";
        return;
    } else {
        document.getElementById("email-error").innerText = "";
    }
    if (!cardPattern.test(card)) {
        document.getElementById("cardnumber-error").innerText = "Please fill this field,Card number must be 16 digits";
        return;
    } else {
        document.getElementById("cardnumber-error").innerText = "";
    }
    if (seats === "" || seats <= 0) {
        document.getElementById("seats-error").innerText = "Please enter number of seats";
        return;
    } else {
        document.getElementById("seats-error").innerText = "";
    }
    if (!otpPattern.test(otp)) {
        document.getElementById("otp-error").innerText = "Please fill the OTP, must be 4 digits";
        return;
    } else {
        document.getElementById("otp-error").innerText = "";
    }
    form.reset();
    
    alert("Payment Successfu")
})

// Total 
let seatInput = document.getElementById("seats");
let priceInput = document.getElementById("price");
let amountInput = document.getElementById("amount");

seatInput.addEventListener("input", function () {

    let seats = Number(seatInput.value);
    let price = Number(priceInput.value);

    let total = seats * price;

    amountInput.value = "₹" + total;

});


