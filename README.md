🚀 Salaryfy.io – Next.js App

A modern financial planning and salary calculation web app built with Next.js 15, TailwindCSS, and Framer Motion. It provides tools to understand salaries, taxes, and education, with a responsive UI, dark mode support, and smooth animations.

✨ Features

⚡ Next.js 15 (App Router) – fast, scalable, production-ready.

🎨 TailwindCSS – utility-first responsive design.

🌙 Dark Mode – toggle and persist theme with localStorage.

📱 Responsive Layout – desktop navigation + animated mobile menu.

🎭 Framer Motion Animations – smooth transitions and effects.

🖼️ Next.js Image Optimization – with fallback support.

🧩 Reusable Components – buttons, layout, header, footer.

📂 Project Structure
src/
├── app/ # Next.js app router pages
│ ├── layout.js # Root layout
│ ├── page.js # Home page
│ └── globals.css # Global styles
│
├── components/
│ ├── layout/ # Navigation + Footer
│ │ └── Layout.js
│ ├── ui/ # Reusable UI components
│ │ ├── button.js
│ │ └── card.js
│ └── ImageWithFallback.js
│
└── public/ # Static assets (favicon, images)

🛠️ Tech Stack

Frontend: Next.js 15

- React

Styling: TailwindCSS

- shadcn/ui

Animations: Framer Motion

Icons: Lucide React

⚙️ Getting Started
1️⃣ Clone the Repository
git clone https://github.com/yourusername/salaryfy.io.git
cd salaryfy.io

2️⃣ Install Dependencies
npm install

# or

yarn install

# or

pnpm install

3️⃣ Run the Development Server
npm run dev

👉 Open http://localhost:3000
in your browser.

📦 Build for Production
npm run build
npm run start
