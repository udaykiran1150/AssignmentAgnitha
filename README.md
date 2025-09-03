
#  Recipe Ideas with AI (Assignment - Aganitha)

This project is a **Recipe Finder Web Application** built as part of the Aganitha Take-Home UI Challenge.  
It integrates both **TheMealDB API** (for structured recipe data) and **Google Gemini API** (for AI-powered recipe generation and enhancements).

---

##  Features

-  **Ingredient-based Search**  
  Enter available ingredients and fetch matching recipes from **TheMealDB API**.

- **Recipe Details**  
  View instructions, ingredients, and meal category in a clean, responsive UI.

-  **AI-Powered Enhancements (Gemini API)**  
  - Generate **custom recipes** from user prompts.  
  - Suggest **substitutions** (e.g., vegetarian or gluten-free alternatives).  
  - Simplify cooking steps into **easy-to-follow instructions**.



-  **Responsive UI**  
  Built with **React + Tailwind CSS**, ensuring a smooth experience across devices.

-  **Fast Development & Build**  
  Powered by **Vite** for blazing-fast development.

---

##  Tech Stack

- **Frontend Framework:** React 19 (via Vite)  
- **Styling:** Tailwind CSS + Tailwind Typography  
- **APIs:**  
  - [TheMealDB API](https://www.themealdb.com/api.php)  
  - [Google Gemini API](https://ai.google.dev/)  
- **State Management:** React Hooks & Context  
- **Utilities:** dotenv for environment variables  
- **Linting:** ESLint  
- **Deployment:** Vercel / Netlify (recommended)  

1.Clone the Repo

2. Install dependencies
npm install

3. Setup environment variables

Create a .env file in the root directory:

VITE_GEMINI_API_KEY=your_google_gemini_api_key_here

4. Run the development server
npm run dev

5. Build for production
npm run build
npm run preview

🧑‍🍳 Usage

Enter ingredients in the search bar → recipes fetched from TheMealDB.

Click a recipe card → view full recipe details.

Ask Gemini AI to:

Generate new recipe ideas


**Note:

I am pushing my gemini api key and all env for your convinence