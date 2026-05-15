function bookTicket() {
    const name = document.getElementById('name').value.trim();
    const from = document.getElementById('from').value;
    const to = document.getElementById('to').value;
    const travelClass = document.getElementById('class').value;
    const date = document.getElementById('date').value;
    const seats = parseInt(document.getElementById('seats').value);

    if (!name || !from || !to || !date) {
        alert('Please fill in all the details.');
        return;
    }

    if (from === to) {
        alert('Departure and Destination cities cannot be the same.');
        return;
    }

    let pricePerSeat = (travelClass === 'Business') ? 3500 : 2000;
    let totalCost = pricePerSeat * seats;

    const ticketDetails = `
        <h2>Booking Confirmed!</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>From:</strong> ${from}</p>
        <p><strong>To:</strong> ${to}</p>
        <p><strong>Class:</strong> ${travelClass}</p>
        <p><strong>Date:</strong> ${date}</p>
        <p><strong>Seats:</strong> ${seats}</p>
        <p><strong>Total Price:</strong> ₹${totalCost}</p>
        <p>Thank you for booking with <b>SkyWings Airlines</b>!</p>
    `;

    const summaryDiv = document.getElementById('ticket-summary');
    summaryDiv.innerHTML = ticketDetails;
    summaryDiv.style.display = 'block';
}