/ LASHXTEND WITH PEARL
// BOOKING FORM FUNCTIONALITY - EMAILJS

const bookingForm = document.getElementById("bookingForm");

emailjs.init({
    publicKey: "8E_mMP8FbPtyl65cj"
});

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
        await emailjs.send(
            "service_evioxr8",
            "template_ma4plid",
            {
                from_name: name,
                from_email: email,
                phone: phone,
                service: service,
                appointment_date: date,
                appointment_time: time,
                message: message
            }
        );

        alert(
            "Thank you, " + name + "!\n\n" +
            "Your booking has been received.\n" +
            "We will contact you to confirm."
        );

        bookingForm.reset();

    } catch (error) {
        alert(
            "Sorry, your booking could not be sent. " +
            "Please try again."
        );

        console.error("EmailJS Error:", error);

    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Submit Booking";
    }
});
