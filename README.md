# Fitness Class Booking
A responsive single page application for browsing, booking and managing fitness classes. Built with React, TypeScript and Vite for the Advanced Client-Side Development coursework.
- Live site: [https://kavigunarathna20-dot.github.io/fitness-class-booking/]
- Repository: [https://github.com/kavigunarathna20-dot/fitness-class-booking/]
- Domain: Fitness Class Booking
## Features
- Browse all classes, view a class detail page and see sports left
- Create, edit and delete classes
- Book and cancel a booking
- Simulated login with a token, protected routes and logout
- Form validation with field-level error messages and a disabled submit button while invalid
- Loading, error and empty states for data fetching
- Responsive layout tested at about 375px and 1280px
- Accessibility: semantic HTML, lables on every input, skip link, visible keyboard focus, accessible dialog
- 18 unit and componenr tests with Vites and React Testing Library
- Automatic test, build and deploy to GitHub Pages with GitHub Actions
## Tech stack
React 19, TypeScript, Vite, React Router (HashRouter), Zustand, Vitest, React Testing Library.
## Setup and installation
Requires Node.js 22.19 or newer(Node 24 recommended).
```bash
git clone https://github.com.kavigunarathna20-dot/fitness-class-booking.git
cd fitness-class-booking
npm install
```
Running the application
```bash
npm run dev
```
Open the link shown in the terminal(it ends with `/fitness-class-booking/`).
Other Commands:
```bash
npm test # run all tests once
npm run build # type-check and create a production build
npm run preview # preview the production build
```
##Demo login
The login is simulated. Use:
-Username: `member`
-Password: `fitness123`
These are demo values only. No real account or password is used.
##Testing
Tests use Vitest with Reacts Testing Library and jsdom (configuration is in `vite.config.ts` and `src/test/setup.ts`). Run them with `npm test`.
