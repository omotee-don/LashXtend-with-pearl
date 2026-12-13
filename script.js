// LASHXTEND WITH PEARL
// BOOKING FORM FUNCTIONALITY

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const email = document.getElementById("email").value;
    const service = document.getElementById("service").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const message = document.getElementById("message").value;

    const submitButton = bookingForm.querySelector(
        'button[type="submit"]'
    );

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    try {
        const response = await fetch(bookingForm.action, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                name: name,
                phone: phone,
                email: email,
                service: service,
                date: date,
                time: time,
                message: message,
                _subject: "New LashXtend Booking"
            })
        });

        const result = await response.json();

        if (result.success === true ||
            result.success === "true") {

            alert(
                "Thank you, " + name + "!\n\n" +
                "Your booking has been received.\n" +
                "The company will contact you to confirm."
            );

            bookingForm.reset();

        } else {
            throw new Error(
                result.message || "Booking could not be sent."
            );
        }

    } catch (error) {
        alert(
            "Sorry, your booking could not be sent. " +
            "Please try again."
        );

        console.error(error);

    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Submit Booking";
    }
});