$(document).ready(function() {
    
    // --- DataTables Initialization ---
    if ($.fn.DataTable) {
        $('#adminParcelsTable').DataTable({
            responsive: true,
            "pageLength": 10
        });

        $('#customerBookingsTable').DataTable({
            responsive: true,
            "order": [[ 0, "desc" ]] // Order by ID descending
        });

        $('#staffAssignedParcelsTable').DataTable({
            responsive: true,
            "order": [[ 1, "asc" ]] // Order by status
        });
    }

    // --- Admin Dashboard: Assign Staff Logic (SweetAlert2) ---
    $('#assignStaffModal').on('shown.bs.modal', function (event) {
        const button = $(event.relatedTarget);
        // Get the tracking ID from the table row (Simulated)
        const trackingId = button.closest('tr').find('td:eq(1)').text() || 'TGXXXXXX';
        $(this).find('.modal-body p').text(`Tracking ID: ${trackingId}`);
        $(this).find('.btn-primary').off('click').on('click', function() {
            const staff = $('#staffSelect').val();
            if (staff && staff !== 'Choose a staff member') {
                $('#assignStaffModal').modal('hide');
                Swal.fire({
                    icon: 'success',
                    title: 'Staff Assigned!',
                    text: `Parcel ${trackingId} has been assigned to ${staff}.`,
                    timer: 2000,
                    showConfirmButton: false
                });
            } else {
                 Swal.fire('Error', 'Please select a staff member.', 'error');
            }
        });
    });

    // --- Staff Dashboard: Update Status Logic (SweetAlert2) ---
    $('#updateStatusModal').on('shown.bs.modal', function (event) {
        const button = $(event.relatedTarget);
        // Get the tracking ID from the table row (Simulated)
        const trackingId = button.closest('tr').find('td:eq(0)').text() || 'TGYYYYYY';
        $(this).find('.modal-body p').text(`Tracking ID: ${trackingId}`);
        $(this).find('.btn-success').off('click').on('click', function() {
            const status = $('#statusSelect').val();
            if (status && status !== 'Select a status update') {
                $('#updateStatusModal').modal('hide');
                Swal.fire({
                    icon: 'success',
                    title: 'Status Updated!',
                    text: `Parcel ${trackingId} status changed to "${status}".`,
                    timer: 2000,
                    showConfirmButton: false
                });
            } else {
                 Swal.fire('Error', 'Please select a new status.', 'error');
            }
        });
    });
});