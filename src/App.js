import React, { useState } from "react";
import Home from "./pages/Home";
import EngageUsPage from "./pages/EngageUsPage";

function App() {
    const [currentPage, setCurrentPage] = useState("Home");

    const renderPage = () => {
        if (currentPage === "Home") {
            return <Home onEngageUsClick={() => setCurrentPage("EngageUs")} />;
        }
        if (currentPage === "EngageUs") {
            return <EngageUsPage onGoBack={() => setCurrentPage("Home")}/>;
        }
    };

    return (
        <div className="min-h-screen flex flex-col">
            {renderPage()}
        </div>
    );
}

export default App;