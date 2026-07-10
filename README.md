# 🚕 Taxi Booking App

A taxi booking application built with **Next.js** and **React**, where users can sign in, book a ride, track the map in real time, view/cancel their booking history, and browse a Tips page.

---

## ✨ Features

- 🔐 **Sign in / Sign up** using [Clerk](https://clerk.com)
- 🏠 **Home Page** with a Navbar + Booking section
- 📍 **Booking section**:
  - Pickup location (From)
  - Destination (To)
  - Car type selection (Economy / Comfort / Premium / SUV / Van)
  - Payment method (Cash / Card / Wallet)
- 🗺️ **Interactive map** that updates instantly when a booking is confirmed, showing the destination location
- 📜 **History Page**: all bookings you've made, with the ability to cancel any of them
- 💡 **Tips Page**: 20 cards with various tips for the user/driver
- 🔔 **Toast notifications** for every action (booking success, cancellation, errors...) using Sonner
- 🎨 UI built with **shadcn/ui** and **Tailwind CSS**

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [Next.js](https://nextjs.org/) | Core framework (App Router) |
| [React](https://react.dev/) | UI building |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Tailwind CSS](https://tailwindcss.com/) | Styling |
| [shadcn/ui](https://ui.shadcn.com/) | Prebuilt, customizable UI components |
| [Clerk](https://clerk.com/) | Authentication |
| [Sonner](https://sonner.emilkowal.ski/) | Toast notifications |
| [React Leaflet](https://react-leaflet.js.org/) + [Leaflet](https://leafletjs.com/) | Interactive map rendering |
| [Nominatim (OpenStreetMap)](https://nominatim.org/) | Geocoding (place name → lat/lng) |
| Strapi (or any backend API) | Storing booking data |

---

## 📂 Project Structure

```
├── app/
│   ├── (auth)/               # Sign in / Sign up pages (Clerk)
│   ├── home/                 # Home page (Navbar + Booking)
│   ├── history/               # Booking history page
│   ├── tips/                  # 20-card tips page
│   └── layout.tsx
├── components/
│   ├── Navbar.tsx
│   ├── Mapping.tsx            # Booking section + map
│   ├── BookingCard.tsx        # Card used in History
│   ├── TipCard.tsx             # Card used in Tips
│   └── ui/                    # shadcn/ui components
├── lib/
│   └── utils.ts
├── public/
├── .env.local
├── tailwind.config.ts
├── next.config.js
├── package.json
└── README.md
```

---

## ⚙️ Getting Started

### 1. Install dependencies

```bash
npm install
# or
yarn install
```

### 2. Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key

NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/home
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/home

NEXT_PUBLIC_API_URL=http://localhost:1337/api
```

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔐 Authentication (Clerk)

- Sign in / sign up is handled entirely by Clerk (`<SignIn />``).
- After a successful sign-in, the user is redirected to `/home`.
- Protect routes (like `/history`) using `clerkMiddleware` in `middleware.ts` to prevent unauthenticated users from accessing them.

---

## 🗺️ Mapping Component

The core of the booking page. Key points:

- Uses **React Leaflet** (`MapContainer`, `TileLayer`, `Marker`, `Popup`) to render the map.
- The user types a destination (`to`), which is sent to the **Nominatim API** to get lat/lng coordinates:

```ts
const getLocation = async (place: string) => {
  const response = await fetch(
    `https://nominatim.openstreetmap.org/search?format=json&q=${place}`
  );
  const data = await response.json();
  if (data.length > 0) {
    setPosition([Number(data[0].lat), Number(data[0].lon)]);
  }
};
```

- ⚠️ **Important note**: react-leaflet's `MapContainer` only uses the `center` prop on the initial render and ignores subsequent changes. To make the map actually recenter every time you book or search a new place, add an inner component that uses `useMap()` and manually calls `setView()` whenever the position changes:

```tsx
function RecenterMap({ position }: { position: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(position, map.getZoom());
  }, [position, map]);
  return null;
}
```

- When **Confirm Booking** is clicked:
  1. The destination is geocoded and the map recenters.
  2. A request is sent to the bookings API (`/api/taxibookings`) with the trip data (from, to, car type, payment method, time and date).
  3. On success, a **Toast** notification is shown and the input fields are cleared (the inputs must be **controlled** with `value` for the reset to actually show up on screen).

---

## 📜 History Page

- Fetches all of the user's bookings from the API.
- Each booking is displayed as a card with trip details (From, To, car type, payment method, date and time).
- Each card has a **Cancel** button that sends a delete/update request to the API and shows a confirmation Toast.

---

## 💡 Tips Page

- A page with **20 cards**, each containing a short tip (for riders or drivers, depending on the app's concept).
- Cards are built with **shadcn/ui** components (`Card`, `CardHeader`, `CardContent`...) and styled with Tailwind.

---

## 🔔 Toast Notifications

Every key action (booking confirmation, cancellation, network errors...) triggers a visual notification using `sonner`:

```ts
import { toast } from "sonner";

toast.success("Booking confirmed successfully");
toast.error("Something went wrong, please try again");
```

Make sure `<Toaster />` is included in the root `layout.tsx` so notifications show up across all pages.

---

## 📦 Scripts

```bash
npm run dev      # Run the dev server
npm run build    # Build the production bundle
npm run start    # Start the production server
npm run lint     # Lint the codebase
```

---

## 🚀 Roadmap

- [ ] Live driver location tracking on the map
- [ ] Automatic fare calculation based on distance
- [ ] Driver rating after trip completion
- [ ] Push notifications when the driver arrives

---

## 📄 License

This project is for educational/personal purposes. Adjust the license as needed.
## Live Demo

Live Demo :https://taxi-booking-a5j6.vercel.app/

