import "./App.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Gallery from "./components/Gallery";

function App() {
  return (
    <>
      <div className="bg-gray-700">
        <Header />
        <Hero />
        <Gallery />
      </div>
    </>
  );
}

export default App;
