$(document).ready(function() {
    
    // --- Login/Registration Password Toggle ---
    $('.password-toggle').on('click', function() {
        const passwordField = $(this).prev('input');
        const icon = $(this).find('i');
        
        if (passwordField.attr('type') === 'password') {
            passwordField.attr('type', 'text');
            icon.removeClass('uil-eye').addClass('uil-eye-slash');
        } else {
            passwordField.attr('type', 'password');
            icon.removeClass('uil-eye-slash').addClass('uil-eye');
        }
    });

    // --- Book Parcel Form Submission (SweetAlert2) ---
    $('#parcel-booking-form').on('submit', function(e) {
        e.preventDefault();

        // Simulate parcel booking and generate a tracking ID
        const trackingID = 'TG' + Math.floor(10000000 + Math.random() * 90000000);

        Swal.fire({
            icon: 'success',
            title: 'Booking Confirmed!',
            html: `Your parcel has been successfully booked.<br><br>
                   Your **Tracking ID** is: <br>
                   <div class="p-3 bg-light text-primary fw-bold fs-4 rounded-3 mt-2">${trackingID}</div>`,
            confirmButtonText: 'Track My Parcel',
            showCancelButton: true,
            cancelButtonText: 'Book Another',
            customClass: {
                confirmButton: 'btn btn-primary',
                cancelButton: 'btn btn-outline-secondary'
            },
            buttonsStyling: false
        }).then((result) => {
            if (result.isConfirmed) {
                // Redirect to the track page with the ID
                window.location.href = `track.html?id=${trackingID}`;
            } else {
                // Clear the form for a new booking
                this.reset();
            }
        });
    });

    // --- Track Parcel Form Submission (Status update) ---
    $('#track-parcel-form').on('submit', function(e) {
        e.preventDefault();
        
        const trackingID = $('#tracking-id-input').val().trim();
        const statusContainer = $('#parcel-status-container');
        statusContainer.hide().html('');

        // Simulate different statuses
        let statusHtml = '';
        if (trackingID === 'TG12345678') {
            // Simulated Success Status (In Transit)
            statusHtml = `
                <h4 class="text-primary fw-bold mb-3"><i class="uil uil-truck me-2"></i> Status: In Transit</h4>
                <div class="progress mb-4" style="height: 10px;">
                    <div class="progress-bar bg-primary" role="progressbar" style="width: 75%" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100"></div>
                </div>
                <ul class="list-group list-group-flush timeline-list">
                    <li class="list-group-item d-flex align-items-center"><i class="uil uil-check-circle text-success me-3"></i> Parcel Delivered (Oct 18, 2025)</li>
                    <li class="list-group-item d-flex align-items-center"><i class="uil uil-hourglass-end text-primary me-3"></i> Out for Delivery - Local Hub (Oct 18, 2025)</li>
                    <li class="list-group-item d-flex align-items-center"><i class="uil uil-plane-fly text-primary me-3"></i> In Transit - City Transfer (Oct 17, 2025)</li>
                    <li class="list-group-item d-flex align-items-center"><i class="uil uil-check-circle text-success me-3"></i> Parcel Picked Up (Oct 16, 2025)</li>
                    <li class="list-group-item d-flex align-items-center"><i class="uil uil-check-circle text-success me-3"></i> Booking Confirmed (Oct 16, 2025)</li>
                </ul>
            `;
        } else if (trackingID === 'TG99999999') {
            // Simulated Delivered Status
             statusHtml = `
                <h4 class="text-success fw-bold mb-3"><i class="uil uil-check-circle me-2"></i> Status: Delivered</h4>
                <div class="progress mb-4" style="height: 10px;">
                    <div class="progress-bar bg-success" role="progressbar" style="width: 100%" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100"></div>
                </div>
                <p class="lead text-success text-center">Your parcel was delivered successfully on October 18, 2025.</p>
            `;
        } else if (trackingID) {
            // Simulated Error Status
             statusHtml = `
                <h4 class="text-danger fw-bold mb-3"><i class="uil uil-times-circle me-2"></i> Status: Not Found</h4>
                <p class="text-secondary">The tracking ID **${trackingID}** could not be found. Please check the number and try again.</p>
            `;
        } 
        
        if (statusHtml) {
            statusContainer.html(statusHtml).fadeIn(300);
        }
    });
});