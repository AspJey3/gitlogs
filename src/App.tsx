import { Route, Routes } from "react-router-dom";
import PageMain from "./page/PageMain";
import Repos from "./page/ReposPage";
import CommitPage from "./page/CommitPage";



function App() {
  return (
    <Routes>
      <Route path="/" element={<PageMain />} />
      <Route path="/repositorio/:username" element={<Repos/>} />
      <Route path="/repositorio/:owner/:repo" element={<CommitPage/>} />
    </Routes>
  )
}

export default App;