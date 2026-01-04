// Dummy Data
  const dummyData = {
    movies: 10,
    users: 320,
    bookings: 94,
    revenue: 78500,
    bookingLogs: [
      { user: "Niraj", movie: "The Cinematic Odyssey", seats: 2, total: 700 },
      { user: "Anish", movie: "Galactic Wars", seats: 3, total: 1050 },
      { user: "Sita", movie: "Mystery Manor", seats: 1, total: 350 },
      { user: "Rohan", movie: "Code Breakers", seats: 4, total: 1400 },
      { user: "Kiran", movie: "Adventure Island", seats: 2, total: 700 }
    ]
  };

  // Fill Stats
  document.getElementById("movieCount").innerText = dummyData.movies;
  document.getElementById("userCount").innerText = dummyData.users;
  document.getElementById("bookingCount").innerText = dummyData.bookings;
  document.getElementById("revenueTotal").innerText = "Rs " + dummyData.revenue;

  // Fill Table
  const tableBody = document.getElementById("bookingTable");
  dummyData.bookingLogs.forEach(log => {
    tableBody.innerHTML += `
      <tr>
        <td>${log.user}</td>
        <td>${log.movie}</td>
        <td>${log.seats}</td>
        <td>Rs ${log.total}</td>
      </tr>
    `;
  });

  // Toggle Sidebar (Mobile)
  function toggleSidebar() {
    document.getElementById("sidebar").classList.toggle("active");
  }