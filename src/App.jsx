import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./component/layout/Header";
import Sidebar from "./component/layout/Header";
import Details from "./pages/details";
import Search from "./pages/search";
import Feed from "./pages/feed";

const App = () => {
  return (
    <BrowserRouter>
      <div className="min-h-screen">
        <Header />
        <div className="flex w-full">
          <sidebar />
          <main className="flex-1 w-full overflow-y-auto overflow-x-hidden">
            <Routes>
              <Route path="/" element={<Feed />} />
              <Route path="/watch" element={<Details />} />
              <Route path="/results" element={<Search />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;
