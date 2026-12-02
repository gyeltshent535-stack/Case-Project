# DrukFix – Figma-aligned responsive website

## Run with Visual Studio Code and Live Server
1. Extract `DrukFix-Website.zip`.
2. Open Visual Studio Code.
3. Choose **File → Open Folder** and select the `DrukFix` folder.
4. In VS Code, open `index.html`.
5. If Live Server is installed, right-click `index.html` and choose **Open with Live Server**.
6. The browser will open the website. When you save an HTML or CSS file, Live Server refreshes the page.

If Live Server is not installed:
1. Open the Extensions panel in VS Code.
2. Search for **Live Server**.
3. Install it, then repeat step 5.

## Folder structure
- `index.html` – public landing page
- `authentication/` – login, registration, forgot password, and success screens
- `dashboard/` – dashboard
- `requests/` – My Requests and request details
- `report-issue/` – location, category, details, and review steps
- `notifications/` – notification centre
- `profile/` – profile and edit profile
- `settings/` – account, security, notification preferences, language, privacy, and about
- `help-support/` – help and support
- `logout/` – logout confirmation
- `assets/css/style.css` – shared design and responsive rules
- `assets/js/main.js` – simple JavaScript interactions
- `assets/images/` – Bhutan-inspired illustrations

## Responsive design
The website uses CSS media queries:
- Desktop: left navigation sidebar and main content area.
- Tablet: narrower sidebar and adjusted page spacing.
- Mobile: navigation changes into a horizontal scrollable menu, cards become one column, and tables can scroll horizontally.

## Beginner explanation
- **HTML** makes the structure: headings, forms, buttons, tables, and links.
- **CSS** controls the colours, sizes, spacing, layout, and mobile design.
- **JavaScript** adds simple actions such as demo form messages, search, and image preview.
- `href` connects one page to another.
- A CSS `class` lets several pages share the same design.

## Important project note
This is a front-end prototype. The forms and buttons demonstrate the interface but do not save reports or user accounts to a real database. Real login and report storage require a backend, database, server-side validation, secure password handling, and HTTPS. Do not enter real passwords or sensitive student data into this demo.

## Presentation explanation
"We created the DrukFix interface with HTML, styled it with CSS, and used basic JavaScript for simple interactions. The pages are organised into folders so they are easy to find. The shared CSS file keeps the design consistent. Media queries make the website fit desktop, tablet, and mobile screens. We use Live Server in Visual Studio Code to preview our work while editing."
