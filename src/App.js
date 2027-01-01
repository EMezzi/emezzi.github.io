import React, { useEffect } from "react";
import { Navigate, useLocation, useRoutes } from "react-router-dom";
import About from "./components/About/About";
import Footer from "./components/Footer";
import Home from "./components/Home/Home";
import PublicationsPage from "./components/Publications/PublicationsPage";
import Resume from "./components/Resume/Resume";
import SiteNav from "./components/SiteNav";
import Talks from "./components/Talks/Talks";

// New pages also go in scripts/postbuild.js, so that their address works online.
const pages = [
  { path: "/", element: <Home /> },
  { path: "/about", element: <About /> },
  { path: "/project", element: <PublicationsPage /> },
  { path: "/talks", element: <Talks /> },
  { path: "/resume", element: <Resume /> },
  { path: "*", element: <Navigate to="/" replace /> },
];

function App() {
  const page = useRoutes(pages);
  const { pathname } = useLocation();

  // Every page opens at its top, without a visible scroll.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <>
      <SiteNav />
      <main>{page}</main>
      <Footer />
    </>
  );
}

export default App;
