import React from "react";
import Home from "./pages/Home";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Home />
      <Footer />
    </div>
  );
};

export default App;
