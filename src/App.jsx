import Header from "./components/Header";
import Profile from "./components/Profile";
import Transactions from "./components/Transactions";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div id="top" className="page">
      <Header />
      <main className="main">
        <Profile />
        <Transactions />
      </main>
      <Footer />
    </div>
  );
}
