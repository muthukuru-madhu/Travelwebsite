# Travel Explorer ✈️

A modern, highly responsive tourism website engineered from scratch using HTML5, CSS3, and Vanilla JavaScript. Built with an elegant **Frosted Glass (Glassmorphism)** theme design, including deep backdrop blurs, subtle translucent outlines, soft gradients, and custom animations.

This project uses Indian Rupees (₹) for transparent pricing and is fully optimized for college frontend assignments, personal portfolios, or travel agency showcases.

---

## 🎨 Design System & Theme: Frosted Glass
This edition uses a carefully balanced **Glassmorphism** visual theme:
- **Primary Color:** `#0D6EFD` (Royal Blue - signifying sky, water, and trust)
- **Secondary Color:** `#00B894` (Aqua Green - signifying lush environments and lagoons)
- **Accent Color:** `#FFC107` (Warm Amber - signifying sunny sands and ratings)
- **Background Color:** `#F8FAFC` (Soft Slate - eye-safe negative spaces)
- **Glassmorphic Attributes:** `backdrop-filter: blur(12px)`, translucent borders (`rgba(255, 255, 255, 0.4)`), and ambient shadow elevations.
- **Typography:** *Poppins* Google Sans-serif pairing with modern sizing and tracking.

---

## ✨ Features Checklist
1. **Sticky Glassmorphic Navigation:** Dynamic blur and height shrink upon scrolling.
2. **Interactive Mobile Hamburger Menu:** Modern transition animation converting a three-line bar into a close cross.
3. **Hero Image Slider:** Custom JavaScript fade transition with bullet navigation.
4. **Interactive Packages Filter:** Smoothly filter tours based on category (Adventure, Beach, Family, Luxury) with reflow animations.
5. **Full-screen Custom Lightbox:** Interactive gallery lightbox with next/prev buttons, caption tracker, and escape-key listener.
6. **Robust Form Validation:** Custom error checks on inputs (Full Name, 10-digit Phone, Email, Travel Date constraints).
7. **Pre-filled Bookings:** Passing destinations via URL parameters (e.g., clicking 'Book Tour' on Bali page pre-selects 'Bali' inside the booking form).
8. **Animated Counter Statistics:** Smooth counting animation from zero when scrolling to stats.
9. **Scroll to Top Indicator:** Subtly fades in after scrolling down 400px.
10. **Custom Ripple Animation:** Interactive visual ripple effects when clicking CTA buttons.
11. **Responsive Media Queries:** Crafted desktop-first layouts converting gracefully into multi-grid tablet and single-column mobile views.
12. **Complete SEO & Metadata:** Customized unique titles, meta descriptions, keywords, and Open Graph tags on all pages.

---

## 📁 Folder Structure

```text
travel-website/
│
├── index.html          # Homepage with Hero Slider, Testimonials, Newsletter
├── about.html          # Story, Vision/Mission, Counters, Team Members
├── packages.html       # 8+ tour packages with real category filtering
├── gallery.html        # 12+ masonry images with interactive JS Lightbox
├── contact.html        # Smart Booking form, contact cards, Google Maps Embed
│
├── css/
│   ├── style.css       # Core styling, layouts, variables, and animations
│   └── responsive.css  # Precise media query overrides for mobile/tablet
│
├── js/
│   └── script.js       # All interactive components, validations, and filters
│
└── README.md           # Documentation and guides
```

---

## 🛠️ Local Installation

To open and run this project locally on your computer:

1. **Clone or Download:** Clone this repository or download the ZIP file and extract it.
2. **Open index.html:** Double-click on `index.html` to open it in any standard web browser (Chrome, Firefox, Safari, Edge).
3. **Live Server Option (Recommended for development):**
   - If using **VS Code**, install the **Live Server** extension.
   - Right-click on `index.html` and select **"Open with Live Server"** to run with hot reload support.

---

## 🚀 Deployment Guides

### 1. Deployment on GitHub Pages (Free)
1. Initialize Git in your project folder:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Travel Explorer website"
   ```
2. Create a new repository on your **GitHub** account.
3. Link the repository and push your code:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```
4. On GitHub, navigate to **Settings** > **Pages** (under Code and automation).
5. Under **Build and deployment**, set the source to **"Deploy from a branch"** and select the `main` branch and `/ (root)` folder.
6. Click **Save**. Your site will be live at `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/` within a couple of minutes!

---

### 2. Deployment on Netlify (Free & Drag-and-Drop)
1. Sign up/Log in to your **Netlify** account.
2. Go to your Netlify dashboard.
3. Scroll down to the bottom where you see **"Want to deploy a new site without connecting to Git?"**.
4. Drag and drop the **entire `travel-website` root folder** directly onto the upload zone.
5. Netlify will analyze and host your static files in seconds.
6. You will receive an automated link (e.g. `https://random-words.netlify.app`) which you can customize in **Site Settings** > **Change Site Name**.
