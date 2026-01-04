  // Retrieve booking data from localStorage
        const bookingData = JSON.parse(localStorage.getItem('bookingData'));
        const mainContent = document.getElementById('mainContent');

        if (!bookingData) {
            mainContent.innerHTML = `
                <div class="error-message">
                    <h2>No Booking Found</h2>
                    <p>Please select a movie and seats first.</p>
                    <button class="back-btn" onclick="window.history.back()">Go Back</button>
                </div>
            `;
        } else {
            renderBookingPage();
        }

        function renderBookingPage() {
            const { movie, showtime, seats, ticketPrice, bookingFee } = bookingData;
            const ticketsTotal = seats.length * ticketPrice;
            const totalAmount = ticketsTotal + bookingFee;

            // Format seats for display
            const seatsDisplay = formatSeatsForDisplay(seats);

            mainContent.innerHTML = `
                <div class="container">
                    <div class="section">
                        <h2 class="section-title">Booking Summary</h2>
                        
                        <div class="movie-info">
                            <div class="movie-poster">
                                <img src="${movie.img}" alt="${movie.title}">
                            </div>
                            <div class="movie-details">
                                <h3>${movie.title}</h3>
                                <p>${showtime} - IMAX</p>
                            </div>
                        </div>

                        <div class="seats-info">
                            <h4>Selected Seats</h4>
                            <p>${seatsDisplay}</p>
                        </div>

                        <div class="cost-breakdown">
                            <div class="cost-row">
                                <span>Tickets (${seats.length}x)</span>
                                <span>Rs ${ticketsTotal}</span>
                            </div>
                            <div class="cost-row">
                                <span>Booking Fee</span>
                                <span>Rs ${bookingFee}</span>
                            </div>
                            <div class="cost-row total">
                                <span>Total Amount</span>
                                <span>Rs ${totalAmount}</span>
                            </div>
                        </div>

                        <button class="back-btn" onclick="goBack()">Back to Booking</button>

                        <div class="support-link">
                            Need Help? <a href="#">Contact Customer Support</a>
                        </div>
                    </div>

                    <div class="section">
                        <h2 class="section-title">Payment Information</h2>

                        <div class="payment-options">
                            <div class="payment-option active" onclick="selectPayment('credit')">
                                <input type="radio" name="payment" id="credit" checked>
                                <label for="credit">Credit Card</label>
                                <span class="icon">💳</span>
                            </div>
                            <div class="payment-option disabled" onclick="selectPayment('paypal')">
                                <input type="radio" name="payment" id="paypal" disabled>
                                <label for="paypal">PayPal (Coming Soon)</label>
                                <span class="icon">💳</span>
                            </div>
                        </div>

                        <form id="paymentForm" onsubmit="processPayment(event)">
                            <div class="form-group">
                                <label for="cardNumber">Card Number</label>
                                <input type="text" id="cardNumber" placeholder="XXXX XXXX XXXX XXXX" maxlength="19" required>
                            </div>

                            <div class="form-row">
                                <div class="form-group">
                                    <label for="expiry">Expiration Date</label>
                                    <input type="text" id="expiry" placeholder="MM/YY" maxlength="5" required>
                                </div>
                                <div class="form-group">
                                    <label for="cvc">CVC</label>
                                    <input type="text" id="cvc" placeholder="XXX" maxlength="3" required>
                                </div>
                            </div>

                            <div class="form-group">
                                <label for="zip">Billing Zip Code</label>
                                <input type="text" id="zip" placeholder="XXXXX" maxlength="5" required>
                            </div>

                            <button type="submit" class="pay-btn">Pay Now</button>
                        </form>
                    </div>
                </div>
            `;

            // Add event listeners after rendering
            setupFormListeners();
        }

        function formatSeatsForDisplay(seats) {
            // Create seat badges with row and seat number
            return seats.map(seatNum => {
                const row = String.fromCharCode(65 + Math.floor((seatNum - 1) / 10));
                const seatInRow = ((seatNum - 1) % 10) + 1;
                return `<span class="seat-badge">${row}${seatInRow}</span>`;
            }).join('');
        }

        function setupFormListeners() {
            // Format card number with spaces
            document.getElementById('cardNumber').addEventListener('input', function(e) {
                let value = e.target.value.replace(/\s/g, '');
                let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
                e.target.value = formattedValue;
            });

            // Format expiry date
            document.getElementById('expiry').addEventListener('input', function(e) {
                let value = e.target.value.replace(/\D/g, '');
                if (value.length >= 2) {
                    value = value.slice(0, 2) + '/' + value.slice(2, 4);
                }
                e.target.value = value;
            });

            // Only allow numbers in CVC
            document.getElementById('cvc').addEventListener('input', function(e) {
                e.target.value = e.target.value.replace(/\D/g, '');
            });

            // Only allow numbers in zip
            document.getElementById('zip').addEventListener('input', function(e) {
                e.target.value = e.target.value.replace(/\D/g, '');
            });
        }

        function selectPayment(type) {
            const options = document.querySelectorAll('.payment-option');
            options.forEach(option => {
                option.classList.remove('active');
            });
            event.currentTarget.classList.add('active');
        }

        function goBack() {
            // Don't clear booking data when going back - keep it for seat preservation
            window.location.href = '/movieDetail.html';
        }

        function processPayment(event) {
            event.preventDefault();
            
            const cardNumber = document.getElementById('cardNumber').value;
            const expiry = document.getElementById('expiry').value;
            const cvc = document.getElementById('cvc').value;
            const zip = document.getElementById('zip').value;

            if (cardNumber && expiry && cvc && zip) {
                const { movie, showtime, seats, ticketPrice, bookingFee } = bookingData;
                const totalAmount = (seats.length * ticketPrice) + bookingFee;
                
                // Format seats for alert
                const seatsFormatted = seats.map(seatNum => {
                    const row = String.fromCharCode(65 + Math.floor((seatNum - 1) / 10));
                    const seatInRow = ((seatNum - 1) % 10) + 1;
                    return `${row}${seatInRow}`;
                }).join(', ');

                alert(`Payment Successful! 🎉\n\nMovie: ${movie.title}\nShowtime: ${showtime}\nSeats: ${seatsFormatted}\nTotal: Rs ${totalAmount}\n\nEnjoy your movie!`);
                
                // Clear booking data after successful payment
                localStorage.removeItem('bookingData');
                
                // Redirect to home or confirmation page
                setTimeout(() => {
                    window.location.href = '/home.html';
                }, 2000);
            }
        }