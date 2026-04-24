# Web Development Assignment: Angular User Registration Application

**Title:** Angular Application for User Registration, Login, and Profile
**Objective:** Use Angular framework, Angular CLI, FormsModule, and routing to implement user authentication and data display.

---

## 1. Step-by-Step Procedure to Create and Run the Project

1. **Prerequisites & Installation:**
   - Ensure Node.js LTS version is installed on the system.
   - Install Angular CLI globally using the command: `npm install -g @angular/cli`.

2. **Project Creation:**
   - Open the terminal and create a new Angular project using the standard structure (NgModules):
     ```bash
     ng new project-name --standalone=false --routing=true --style=css
     ```
   - Navigate into the project folder:
     ```bash
     cd project-name
     ```

3. **Generate Components and Services:**
   - Use the Angular CLI to generate the required components:
     ```bash
     ng generate component register
     ng generate component login
     ng generate component profile
     ng generate component navbar
     ```
   - Generate the user service to handle shared logic:
     ```bash
     ng generate service services/user
     ```

4. **Implementation:**
   - Defined the `User` model interface (`src/app/models/user.model.ts`).
   - Implemented registration, login validations, and session storage logic inside `user.service.ts`.
   - Updated `app.module.ts` to import `FormsModule` for two-way data binding.
   - Designed forms using `[(ngModel)]` in the Register and Login components.
   - Configured paths in `app-routing.module.ts` to navigate between `/register`, `/login`, and `/profile`.
   - Protected the Profile component by adding a check within its `ngOnInit` to ensure the user is logged in.

5. **Running the Application:**
   - Start the development server using the command:
     ```bash
     ng serve --open
     ```
   - The application will automatically open in the default web browser at `http://localhost:4200/`.

---

## 2. Explanation of Angular Concepts Used

### Forms (FormsModule & ngModel)
Angular provides two approaches to handling forms: Template-driven and Reactive. For this beginner-friendly lab assignment, Template-driven forms were utilized via the `FormsModule`. The `[(ngModel)]` directive achieves two-way data binding, meaning any change in the input field updates the component's variable instantly, and vice versa. It simplifies form state tracking completely within the HTML.

### Routing (`@angular/router`)
Routing allows the application to act as a Single Page Application (SPA), dynamically updating the visible component without refreshing the browser. Components are mapped to URL paths in the `AppRoutingModule`. The root layout (`app.component.html`) contains the navbar and the `<router-outlet></router-outlet>`, which serves as the container where routed components (Login, Register, Profile) are injected based on the active URL.

### Services and Dependency Injection
Services in Angular are used to centralize business logic, state management, and data handling away from components, making the code modular and reusable. The `UserService` acts as a central repository for user data. Using Angular’s Dependency Injection, this service is injected into the constructors of Register, Login, and Profile components, giving them shared access to the in-memory array of users and tracking the active session.

---

## 3. Sample Output Description

- **Default Route (`/login`):**
  When opening the application, the user is redirected to the Login page. It shows an input field for *Username* and *Password*. Since no user is logged in, the Navigation Bar shows standard "Login" and "Register" links.

- **Registration Page (`/register`):**
  Clicking "Register" navigates to the registration form containing `Username`, `Email`, and `Password` form fields. Submitting the form logs the new data into the `UserService` array, prints the user to the browser console, displays a "Registration successful" alert, and automatically redirects back to the Login page.

- **Login Page (`/login`):**
  Submitting matching credentials in the Login page successfully triggers an alert, saves the user session in the shared service, and redirects to the Profile page. An error message appears if the user enters invalid credentials.

- **Profile Page (`/profile`):**
  This route is conditionally restricted (Basic Logic: if `isLoggedIn()` returns false, it re-routes the user back). For a successfully logged-in user, it displays their specific Username and Email on a neatly styled panel. A "Logout" button is available which terminates the session and returns the user to the login view. The Navbar also updates dynamically to show "Profile" instead of the login/register links.

---

## 4. Conclusion

In this lab session, a functional single-page web application was successfully developed using the Angular framework. We gained hands-on experience utilizing core Angular CLI commands, implemented component-based architecture, handled form validations via `FormsModule` and `ngModel`, and utilized Services for data sharing. Proper SPA routing was established using standard Angular Router capabilities, meeting all the requirements needed for building interactive, multi-view web layouts.
