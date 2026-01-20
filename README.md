# TransiGo - Modern Online Courier Service Frontend

This repository contains the complete frontend for a modern, responsive Online Courier Service Application, built using HTML5, Bootstrap 5, custom CSS (style.css/dashboard.css), and JavaScript (jQuery, SweetAlert2, DataTables.js).

## Design Philosophy

- **Theme:** Clean, minimal, and professional (Blue and White).
- **UI:** Tech-inspired with smooth animations, rounded cards, and subtle shadows.
- **Typography:** Inter (Google Fonts).
- **Icons:** Unicons (Line style).

## File Structure Overview

| File/Folder | Description |
| :--- | :--- |
| `index.html` | Home Page with Hero, Features, and Testimonials. |
| `book.html` | Parcel Booking Form (uses `script.js` and SweetAlert2 for confirmation). |
| `track.html` | Parcel Tracking Page (uses `script.js` for status lookup/timeline). |
| `login.html`, `register.html` | Login/Registration with modern glassmorphic UI. |
| `customer-dashboard.html` | Customer area to view booking history (uses DataTables). |
| `admin-dashboard.html` | Admin overview with statistics and parcel management (uses DataTables and Modals). |
| `staff-dashboard.html` | Delivery Staff task list with status update buttons (uses DataTables and Modals). |
| `contact.html` | Contact Form and Company Details (with Map embed). |
| `about.html` | Mission, Vision, and Company Overview. |
| `assets/css/` | Custom CSS files for global styles and dashboard specifics. |
| `assets/js/` | JavaScript files for core logic, dashboard features, and basic validation. |

## Dependencies (CDNs Used)

- Bootstrap 5.3.3
- Inter Google Font
- Unicons (IconScout)
- jQuery 3.7.1
- SweetAlert2 (for alerts and confirmations)
- DataTables (for responsive dashboard tables)