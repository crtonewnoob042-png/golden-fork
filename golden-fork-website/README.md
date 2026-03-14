# Golden Fork Restaurant Website

A modern, responsive restaurant website for Golden Fork - Authentic Pakistani Cuisine.

## 🍴 Features

- **Hero Section** - Full-screen hero with golden gradient text and CTA buttons
- **Features Section** - 4 highlight cards (Authentic Recipes, Live BBQ, Fresh Ingredients, Premium Quality)
- **Menu Section** - 100+ menu items organized in 6 categories with tab navigation
- **About Section** - Restaurant story with image gallery
- **Contact Section** - Location, hours, phone, and reservation form
- **Footer** - Brand info, quick links, contact details, social links

## 📍 Restaurant Info

- **Location:** Venus Housing Scheme, Lahore, Pakistan
- **Phone:** +92 326 5111055
- **Website:** goldenfork.pk
- **Hours:** 12:00 PM - 1:30 AM (Daily)
- **Services:** Dine-in • Takeout • Delivery

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **UI Components:** shadcn/ui
- **Fonts:** Playfair Display (headings), Poppins (body)
- **Icons:** Lucide React

## 📦 Installation

1. Make sure you have Node.js 18+ installed

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
bun install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
bun dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
golden-fork-website/
├── public/
│   ├── golden-fork-logo.png
│   ├── interior.png
│   ├── bbq.png
│   ├── karahi.png
│   ├── biryani.png
│   └── naan.png
├── src/
│   ├── app/
│   │   ├── globals.css      # Global styles & theme
│   │   ├── layout.tsx       # Root layout
│   │   └── page.tsx         # Main page component
│   ├── components/
│   │   └── ui/              # shadcn/ui components
│   ├── hooks/
│   └── lib/
├── tailwind.config.ts
├── next.config.ts
├── tsconfig.json
└── package.json
```

## 🎨 Customization

### Colors
The theme uses a golden/burgundy color scheme defined in `globals.css`:
- **Primary (Gold):** oklch(0.65 0.12 75)
- **Secondary (Burgundy):** oklch(0.35 0.12 15)
- **Cream:** oklch(0.98 0.01 75)

### Menu Items
Edit the `menuData` object in `src/app/page.tsx` to update menu items and prices.

### Contact Info
Update contact information in:
- `src/app/page.tsx` - Contact section and footer
- `src/app/layout.tsx` - Metadata

## 📝 License

© 2024 Golden Fork. All rights reserved.

---

Made with ❤️ for Golden Fork Restaurant
