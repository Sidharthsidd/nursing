import React, { useState, useEffect } from "react";
import { BrowserRouter as Router } from "react-router-dom";
import Navbar from "./components/NavBar";
import VisitorFormModal from "./components/form";

export default function App() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsFormOpen(true);
    }, 5000 );
    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-background text-foreground">
        <Navbar />
        {isFormOpen && (
    
              <VisitorFormModal/>
           
        )}
      </div>
    </Router>
  );
}
