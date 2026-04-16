# Tejaswini Dharne — Portfolio

Interactive bubble-navigation portfolio built with React + Vite + Framer Motion.

---

## ▶ HOW TO RUN

1. Make sure Node.js is installed → https://nodejs.org
2. Open a terminal, navigate to this folder:

   cd tejaswini-portfolio

3. Install dependencies:

   npm install

4. Start the dev server:

   npm run dev

5. Open http://localhost:5173 in your browser.

---

## 🚀 DEPLOY TO VERCEL

1. Push this folder to a GitHub repo.
2. Go to https://vercel.com → Import Project → Select your repo.
3. Click Deploy. Done.

---

## ✏ WHERE TO EDIT YOUR CONTENT

### Name & Tagline
→ src/pages/Landing.jsx
   Look for the comments: "EDIT: Change your name here" and "EDIT: Change this tagline"

### Projects
→ src/pages/Projects.jsx
   Edit the PROJECTS array at the top of the file.
   Each object has: name, description, tags, demoLink, githubLink
   Set demoLink or githubLink to null to hide that button.

### Education
→ src/pages/Education.jsx
   Edit the EDUCATION array at the top of the file.
   Each object has: school, degree, year, description

### Skills
→ src/pages/Skills.jsx
   Edit the SKILLS array at the top of the file.
   Each object has: category, color, items (array of strings)

### Contact Links
→ src/pages/Contact.jsx
   Edit the LINKS array at the top of the file.
   Each object has: type, icon, value, href
   Replace the placeholder GitHub, LinkedIn, and email values with your own.

### Contact Form (sending emails)
→ src/pages/Contact.jsx → handleSubmit function
   Replace the console.log with your preferred service:
   - EmailJS: https://www.emailjs.com
   - Formspree: https://formspree.io

---

## 📁 FILE STRUCTURE

src/
  components/
    StarsBackground.jsx   → animated starfield canvas
    Bubble.jsx            → individual floating bubble
    ProjectCard.jsx       → project card with links
    PageWrapper.jsx       → shared topbar + scroll layout
  pages/
    Landing.jsx           → click-to-enter title screen
    BubbleMenu.jsx        → bubble navigation screen
    Projects.jsx          → projects grid page
    Education.jsx         → timeline page
    Skills.jsx            → skill badges page
    Contact.jsx           → contact form + links page
  App.jsx                 → screen state manager
  main.jsx                → React entry point
  index.css               → global CSS variables + resets
