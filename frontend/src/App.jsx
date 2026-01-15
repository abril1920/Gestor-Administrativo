import Router from "./router/router.jsx";
import Navbar from "./components/NavBar.jsx";

export default function App() {
  return (
    <div className="min-h-screen bg-[#BF9169]">
      <Navbar />
      <main className="container mx-auto p-4 h-full">
        <Router />
      </main>
    </div>
  );
}