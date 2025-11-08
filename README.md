# ez-work

## EZ Labs Front-End Assignment

Single-page React application that recreates the EZ Labs homepage from the provided Figma design. The page showcases V Films’ services, highlight reel, team, and a fully functional contact form connected to the provided API endpoint.

### Tech Stack
- React 19 (Vite)
- Tailwind CSS 3.x for styling
- Heroicons for basic iconography

### Features
- Responsive layout tailored for mobile, tablet, and desktop viewports
- Section-based composition matching the design structure (Hero, Services, Story, Highlight Reel, Team, Contact)
- Accessible navigation with mobile fly-out menu
- Contact form with client-side validation, loading and success/error states, and integration with `https://vernanbackend.ezlab.in/api/contact-us/`
- Placeholder gradients indicating where exported design assets should be placed
- Postman collection documenting the contact form request (see `postman/EZ-Labs.postman_collection.json`)

### Getting Started
```powershell
npm install
npm run dev
```
The dev server defaults to `http://localhost:5173`. Use `npm run build` to create a production bundle and `npm run preview` to test it locally.

### Environment Notes
No additional environment variables are required. The contact form posts directly to the provided hosted API.

### Deployment
Deploy the `dist` output directory on Vercel, Netlify, or GitHub Pages. Ensure the build command is `npm run build` and the output directory is `dist`.

### Postman Collection
Import the JSON file located in `postman/EZ-Labs.postman_collection.json` to test the contact endpoint manually. Update example payloads with your own data as needed.
