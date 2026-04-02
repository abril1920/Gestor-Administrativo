import Router from "./router/router.jsx";
import Navbar from "./components/NavBar.jsx";

export default function App() {
  return (
    <div className="min-h-screen bg-[#F5EDE4]">
      <Navbar />
      <main className="container mx-auto px-4 py-6">
        <Router />
      </main>
    </div>
  );
}