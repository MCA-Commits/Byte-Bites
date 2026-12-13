# Byte-Bites
## Online Food Ordering and Restaurant Management System

### 1. Abstract

Byte-Bites is an online food ordering web application developed to provide users with a simple and convenient food ordering experience.

Users can explore restaurants, browse food categories, view special offers, add food items to their cart, place orders and track their order status.

The project also includes an administrative module to monitor customer orders and manage order information.

The main objective of this project is to provide a simple, user-friendly food ordering experience with restaurant listings, food categories, special offers and an easy checkout process.

### 2. Tech Stack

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

### 3. Project Structure

The project is organized into separate folders and files for development and maintenance.

```text
Byte-Bites/
├── admin-tracking/
│   ├── assets/
│   │   ├── css/
│   │   └── js/
│   └── dashboard.php
├── orders/
│   ├── config/
│   ├── database/
│   └── order-related PHP files
├── Frontend/
│   ├── app.js
│   ├── register.html
│   └── styles.css
├── src/
│   ├── components/
│   ├── data/
│   ├── pages/
│   └── styles/
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

### 4. Login Page Files

The `Frontend` directory contains the login form behavior in `app.js`, its styles in `styles.css`, and a registration placeholder in `register.html`. The login page HTML entry point is not currently present. Authentication is not connected; a backend login endpoint must be configured before sign-in can work.

Google sign-in and account registration are not configured.

### 5. Tools Used

- Visual Studio Code: Writing and editing source code.
- Git: Tracking code changes and maintaining version history.
- GitHub: Hosting the project and collaborating with team members.
- XAMPP: Local PHP and MySQL development environment.
- ChatGPT / GitHub Copilot: AI-assisted coding, debugging and code explanations.
- Web Browser: Running and testing the application.

### 6. AI Coding and Prompt Engineering

AI tools support development activities such as code generation, debugging, understanding existing code and improving the application.

Example prompt:

> Develop an admin dashboard for the Byte-Bites food ordering system using PHP and MySQL. Display total orders, order status statistics, customer information and recent orders. Follow the existing project database structure and use secure coding practices.

AI-generated code is reviewed, understood, modified where necessary and tested before being added to the project.

### 7. Git Branching and Commits

Git is used to manage project versions and track individual contributions. The team follows a branch-based development workflow.

```bash
git clone <repository-url>
git switch -c feature-branch
git add .
git commit -m "Add admin dashboard"
git push origin feature-branch
```

Separate feature branches help team members develop their assigned modules without directly modifying the main branch.

### 8. Pull Request and Code Review

Pull requests are used to propose code changes and integrate completed work into the main branch.

1. Create a separate feature branch.
2. Develop the assigned module.
3. Commit and push changes to the feature branch.
4. Create a pull request.
5. Request a review from a team member.
6. Address review feedback.
7. Merge the approved pull request into the main branch.

The Order Tracking Admin contribution was submitted through Pull Request #2 and merged into the main branch.

### 9. Conclusion

Byte-Bites provides an online platform for food ordering and order management. The project helps team members gain practical experience in application development, database integration, testing, version control and collaboration.
