import { lazy, Suspense, useRef } from "react";
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./App.css";
import Footer from "./components/Footer";
import Header from "./components/Header";
import ScrollToTop from "./components/ScrollToTop";
import RouteFocus from "./components/RouteFocus";
import ReloadScrollRestoration from "./components/ReloadScrollRestoration";
import Home from "./pages/Home";

const Team = lazy(() => import("./pages/Team"));
const MemberPage = lazy(() => import("./pages/MemberPage"));
const Projects = lazy(() => import("./pages/Projects"));
const ProjectDetails = lazy(() => import("./pages/ProjectDetails"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const NotFound = lazy(() => import("./pages/NotFound"));

function RouteLoading() {
  const { t } = useTranslation();

  return (
    <div className="app__loading" role="status">
      {t("common.loading")}
    </div>
  );
}

function AppLayout() {
  const { pathname } = useLocation();
  const previousPathRef = useRef(pathname);

  return (
    <>
      <ScrollToTop />
      <ReloadScrollRestoration />
      <div className="app">
        <Header />
        <div className="app__content">
          <Suspense fallback={<RouteLoading />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/team" element={<Team />} />
              <Route path="/team/:slug" element={<MemberPage />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:id" element={<ProjectDetails />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
            <RouteFocus previousPathRef={previousPathRef} />
          </Suspense>
        </div>
        <Footer />
      </div>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
