import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import Posts from "./components/Posts";

function App() {
  return (
    <div className="">
      <Navbar />
      <main className="p-4">
        <Posts />
      </main>
      <Footer />
    </div>
  );
}

export default App;
