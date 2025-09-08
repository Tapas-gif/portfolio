import Footer from './section/Footer';
import Home from './section/Home';
import Navbar from './section/Navbar';
import Contact from './components/Contact';  // ✅ Import Contact

function App() {
  return (
    <div className="bg-gray-950">
      <Navbar />
      <Home />
      <Contact />   {/* ✅ Added Contact section */}
      <Footer />
    </div>
  );
}

export default App;
