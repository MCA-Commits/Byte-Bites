# Byte-Bites
## Online Food Ordering and Restaurant Management System

### 1. Abstract

Byte-Bites is an online food ordering web application developed to provide users with a simple and convenient food ordering experience.

Users can explore restaurants, browse food categories, view special offers, add food items to their cart, place orders and track their order status.

The project also includes an administrative module to monitor customer orders and manage order information.

### 2. Menu and account pages

The homepage is served from `index.html`. The FoodieHub menu is available at `menu.html`, the standalone login page at `login.html`, and the registration placeholder at `register.html`.

The menu is a React application in `src/`, served with Vite. Run `npm install` once, then `npm run dev` to start the application. Run `npm run build` to create a production build in `dist/`.

The login form validates its required email and password fields in the browser. Authentication is intentionally not simulated. To connect a backend, set the form's `data-login-endpoint` in `login.html` to the login API URL and set `data-home-url` to the actual home-page route. The endpoint should accept a JSON body containing `email`, `password`, and `rememberMe`, establish the authenticated session, and return a successful HTTP status only after authentication succeeds.

Google sign-in and account registration are not configured. The Google button and password-recovery link show an explanatory message, and `register.html` remains a placeholder until those flows are available.

### 3. Tech Stack

The following technologies are used in the project:

| Technology | Purpose |
|---|---|
| HTML | Web page structure |
| CSS | Styling and layout |
| JavaScript | Frontend interactions |
| React.js | Frontend component development |
| PHP | Backend processing and order management |
| MySQL | Database management |
| Git | Version control |
| GitHub | Team collaboration and code hosting |

### 4. Project Structure

The project is organized into separate folders and files for better development and maintenance.

```text
Byte-Bites/
│
├── admin-tracking/
│   ├── assets/
│   │   ├── css/
│   │   │   └── admin.css
│   │   └── js/
│   └── dashboard.php
│
├── orders/
│   ├── config/
│   ├── database/
│   └── order-related PHP files
│
├── src/
│   ├── components/
│   ├── data/
│   ├── pages/
│   └── styles/
│
├── .gitignore
├── index.html
├── menu.html
├── login.html
├── register.html
├── package.json
├── package-lock.json
└── README.md
```

### 5. Tools Used

- Visual Studio Code: Writing and editing source code.
- Git: Tracking code changes and maintaining version history.
- GitHub: Hosting the repository and collaborating with team members.
- XAMPP: Local PHP and MySQL development environment.
- ChatGPT / GitHub Copilot: AI-assisted coding, debugging and code explanations.
- Web Browser: Running and testing the application.

### 6. AI Coding and Prompt Engineering

AI tools are used to support development activities such as code generation, debugging, understanding existing code and improving the application.

Example Prompt:

"Develop an admin dashboard for the Byte-Bites food ordering system using PHP and MySQL. Display total orders, order status statistics, customer information and recent orders. Follow the existing project database structure and use secure coding practices."

AI-generated code is reviewed, understood, modified where necessary and tested before being added to the project.

### 7. Git Branching and Commits

Git is used to manage project versions and track individual contributions.

The team follows a branch-based development workflow.

Example Git commands:

```bash
git clone <repository-url>
git switch -c feature-branch
git add .
git commit -m "Add admin dashboard"
git push origin feature-branch
```

Separate feature branches help team members develop their assigned modules without directly modifying the main branch.

### 8. Pull Request and Code Review

Pull Requests are used to propose code changes and integrate completed features into the main branch.

Development workflow:

1. Create a separate feature branch.
2. Develop the assigned module.
3. Commit and push changes to GitHub.
4. Create a Pull Request.
5. Request review from a team member.
6. Review and correct issues.
7. Merge approved changes into the main branch.

The Order Tracking Admin contribution was submitted through Pull Request #2 and successfully merged into the main branch.

### 9. Conclusion

Byte-Bites provides an online platform for food ordering and order management.

This project helps team members understand practical software development, AI-assisted coding, database integration, version control, branching, merging and collaborative development using GitHub.

The project also provides practical experience in developing, testing and maintaining a web application as a team.
