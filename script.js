// Leave requests data
let leaveRequests = [
    { id: 1, name: "Urwa Badar", type: "Casual", dates: "02-05-2026", status: "Approved" },
    { id: 2, name: "Haneen Yusuf", type: "Sick", dates: "01-05-2026 to 03-05-2026", status: "Pending" },
    { id: 3, name: "Haya Suleman", type: "Annual", dates: "01-05-2026 to 01-06-2026", status: "Rejected" }
];

// Render Leave History table
function renderLeaveHistory() {
    const tableBody = document.getElementById("leave-history");
    if (!tableBody) return;

    tableBody.innerHTML = "";
    leaveRequests.forEach(req => {
        let badgeClass =
            req.status === "Approved" ? "bg-success" :
                req.status === "Rejected" ? "bg-danger" :
                    "bg-warning text-dark";

        tableBody.innerHTML += `
            <tr>
                <td>${req.name}</td>
                <td>${req.type}</td>
                <td>${req.dates}</td>
                <td><span class="badge ${badgeClass}">${req.status}</span></td>
            </tr>
        `;
    });
}

// Approve/Reject functions
function approve(id) { updateStatus(id, "Approved"); }
function reject(id) { updateStatus(id, "Rejected"); }
function updateStatus(id, status) {
    const request = leaveRequests.find(req => req.id === id);
    if (request) {
        request.status = status;
        alert(`Leave ${status}!`);
        renderLeaveHistory();
    }
}

// Charts
document.addEventListener("DOMContentLoaded", () => {
    renderLeaveHistory();

    // Leaves per Month Chart
    const ctxMonth = document.getElementById('leavesPerMonthChart');
    if (ctxMonth) {
        new Chart(ctxMonth, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Leaves',
                    data: [2, 4, 3, 5, 6, 2],
                    backgroundColor: [
                        'rgba(78, 115, 223, 0.8)',
                        'rgba(28, 200, 138, 0.8)',
                        'rgba(246, 194, 62, 0.8)',
                        'rgba(231, 74, 59, 0.8)',
                        'rgba(54, 185, 204, 0.8)',
                        'rgba(153, 102, 255, 0.8)'
                    ],
                    borderRadius: 10,
                    borderWidth: 2,
                    borderColor: '#fff'
                }]
            },
            options: {
                responsive: true,
                animation: {
                    duration: 1200,
                    easing: 'easeOutBounce'
                },
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        enabled: true,
                        backgroundColor: '#333',
                        titleColor: '#fff',
                        bodyColor: '#fff'
                    },
                    title: {
                        display: true,
                        text: 'Leaves per Month',
                        font: { size: 18, weight: 'bold' },
                        color: '#333'
                    }
                },
                scales: {
                    y: { beginAtZero: true, ticks: { color: '#333' } },
                    x: { ticks: { color: '#333' } }
                }
            }
        });
    }

    // Leave Type Distribution Chart
    const ctxType = document.getElementById('leaveTypeChart');
    if (ctxType) {
        new Chart(ctxType, {
            type: 'doughnut',
            data: {
                labels: ['Casual', 'Sick', 'Annual'],
                datasets: [{
                    data: [5, 3, 4],
                    backgroundColor: [
                        'rgba(28, 200, 138, 0.9)',
                        'rgba(231, 74, 59, 0.9)',
                        'rgba(246, 194, 62, 0.9)'
                    ],
                    borderColor: '#fff',
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                cutout: '65%',
                animation: {
                    animateScale: true,
                    animateRotate: true,
                    duration: 1200,
                    easing: 'easeOutElastic'
                },
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { font: { size: 14 }, color: '#333' }
                    },
                    tooltip: {
                        enabled: true,
                        backgroundColor: '#333',
                        titleColor: '#fff',
                        bodyColor: '#fff'
                    },
                    title: {
                        display: true,
                        text: 'Leave Type Distribution',
                        font: { size: 18, weight: 'bold' },
                        color: '#333'
                    }
                }
            }
        });
    }
});
