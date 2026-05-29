# 🎓 Matireddy Mohan Surendra | Developer Portfolio

A stunning, professional developer portfolio website built using **Vite + React + Vanilla CSS**, designed to be an exact visual and structural replica of `portfoliogc-27.netlify.app` and populated with **Matireddy Mohan Surendra's** academic, career, and technical details.

This portfolio is ultra-fast, responsive, has zero heavy asset loading overheads, and features a state-of-the-art Emerald Green (`#10b981`) glassmorphism aesthetic.

---

## ✨ Features & Architecture

*   **🎨 Slate & Emerald Aesthetic**: Classic deep slate backdrop paired with beautiful neon emerald highlights, glowing borders, and translucent glassmorphism panels.
*   **🌓 Seamless Theme Switching**: Seamlessly toggle between dark slate-950 and light slate-50 themes. Theme states are synchronized natively using body classes and persisted in `localStorage`.
*   **✨ Interactive Scroll Reveal**: Targeted headings, timeline cards, skill category panels, and forms fade and translate upward smoothly as you scroll, using a performant native `IntersectionObserver` system.
*   **📱 Fully Fluid Responsive Design**: Responsive mobile menu drawer and sliding navlinks, paired with fluid layout grids for tablet, desktop, and widescreen displays.
*   **👤 Custom Avatar Visuals**: Rendered as a glowing initials circle profile avatar (`MS`) that animates beautifully within the vector morphing background blob.
*   **📄 Print-Media CV Integration**: Optimized with custom print-media styles. Clicking the **Resume** button automatically hides headers, sliders, footers, and web forms, reformatting your online portfolio into a pristine, black-and-white 1-page paper resume.
*   **📬 Stateful Formspree Form**: Fully stateful contact form wired directly to the Formspree ingestion endpoint.

---

## 🛠️ Technology Stack

1.  **Framework**: [Vite](https://vite.dev/) + [React JS](https://react.dev/)
2.  **Styling**: Modern CSS variables & responsive layout selectors
3.  **Fonts**: Google Fonts (`Inter` and `Outfit`)
4.  **Icons**: FontAwesome 6.5.0 CDN Icons
5.  **Build System**: Vite lightning-fast ES Module bundler (compiles production build in <350ms)

---

## 📂 Project Structure

```text
portfolio/
├── index.html            # Core HTML entry with FontAwesome & Google Fonts links
├── package.json          # Dependency mappings & script commands
├── src/
│   ├── main.jsx          # Root rendering entry point
│   ├── App.jsx           # Main layout builder & scroll reveal trigger
│   ├── index.css         # Visual design system, colors, variables, & print styles
│   └── components/
│       ├── Navbar.jsx    # Sticky transparent header, logo, theme toggles & print resume trigger
│       ├── Hero.jsx      # Name headers, short bio description, socials & morphing initials blob
│       ├── About.jsx     # Journey, Pragati B.Tech & Intermediate timelines, Skills tags, & Credentials
│       ├── Projects.jsx  # Flight Ticket Booking & Smart Traffic Management System project cards
│       ├── Contact.jsx   # Contact detail cards & stateful Formspree contact form inputs
│       └── Footer.jsx    # Copyright labels, logos, and custom social link anchors
```

---

## 🚀 Getting Started Locally

### 1. Installation
Clone the repository and install all node packages and dependencies:
```bash
npm install
```

### 2. Run the Development Server
Launch the local development server:
```bash
npm run dev
```
Open your browser and navigate to:
👉 **[http://localhost:5173/](http://localhost:5173/)**

### 3. Build for Production
Compile the production-ready build to the `/dist` directory:
```bash
npm run build
```
Vite will bundle and compile your HTML, JS, and CSS files in less than 350 milliseconds!

---

## ⚙️ Configuration & Customization

### Formspree Contact Form
The contact form is pre-configured to handle and process submissions. To receive emails directly to your personal inbox:
1. Register a free account at [Formspree](https://formspree.io/).
2. Create a new form and copy your unique Form ID (e.g., `xbjnprvz`).
3. Open `src/components/Contact.jsx` and replace the form action ID:
   ```jsx
   // Replace 'xbjnprvz' with your unique Formspree form ID
   <form action="https://formspree.io/f/YOUR_FORMSPREE_ID" method="POST" className="contact-form">
   ```

### Printable CV
Clicking **Resume** in the navigation header triggers the print action:
* On desktop, it launches the browser's printing and PDF exporting interface.
* To save it as a high-quality PDF document, select **Save as PDF** as the destination printer.
* You can customize the content that appears on the printed resume directly in `src/index.css` under the `@media print` styles block.
