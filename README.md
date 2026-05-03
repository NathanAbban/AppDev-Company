# NathanAbban Technology Company — Website

Static marketing site for **NathanAbban Technology Company**, a London-based mobile app development studio. Built with HTML, CSS, JavaScript, and Bootstrap 5.

## Features

- Responsive layout for desktop, tablet, and mobile
- Multi-page structure: Home, Services, Tech Stack, Process, About, Contact
- Contact page with enquiry form (demo toast — wire to your backend or form service for production)
- Embedded Google Maps on the contact page
- Footer with navigation and social links (LinkedIn, Facebook, Instagram, X, YouTube)

## Tech stack

- [Bootstrap 5.3](https://getbootstrap.com/) (CDN)
- [Bootstrap Icons](https://icons.getbootstrap.com/) (CDN)
- [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) (Google Fonts)
- Vanilla JavaScript (`js/main.js`)

No build step or package manager is required.

## Project structure

```
├── index.html          # Home (hero + explore links)
├── services.html
├── tech-stack.html
├── process.html
├── about.html
├── contact.html
├── css/
│   └── style.css       # Brand styles and components
├── js/
│   └── main.js         # Navigation, smooth scroll, contact form demo
└── README.md
```

## Run locally

**Option A — open in browser**

Double-click `index.html`, or drag it into Chrome / Edge / Firefox.

**Option B — local server (recommended)**

From the project folder:

```bash
# Python 3
python -m http.server 8080

# Node (if you have npx)
npx serve .
```

Then visit `http://localhost:8080` (or the URL shown by `serve`).

## Deploy to GitHub

### 1. Create a repository on GitHub

Create a new empty repository (no README if you are pushing an existing project, or keep GitHub’s README and merge later).

### 2. Initialize Git and push from your machine

In the project directory:

```bash
git init
git add .
git commit -m "Initial commit: NathanAbban Technology Company website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your GitHub username and repository name.

### 3. Optional — GitHub Pages

1. On GitHub: **Settings → Pages**
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**
3. Choose branch **`main`** and folder **`/ (root)`**
4. Save. After a minute or two, the site will be available at  
   `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`

Ensure all asset paths are relative (they are in this project) so CSS/JS load correctly on Pages.

## Customisation checklist

| Item | Where to edit |
|------|----------------|
| Social profile URLs | Footer block on each `.html` file (search for `footer-social-link`) |
| Contact form backend | Replace demo behaviour in `js/main.js` and/or form `action` on `contact.html` |
| Map embed | `contact.html` — iframe under **Location** |
| Brand colours | `css/style.css` — `:root` CSS variables |

## Browser support

Modern evergreen browsers (Chrome, Firefox, Safari, Edge) with ES5+ JavaScript.

## License

Proprietary — © NathanAbban Technology Company unless you choose to attach an open-source license.

---

**Company** · NathanAbban Technology Company · London, UK  
**Contact** · [email@nathanabban.com](mailto:email@nathanabban.com) · +44 20 8548 3954
