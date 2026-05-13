import { Routes, Route } from "react-router";
import Categories from "./pages/Categories";
import Dashboard from "./pages/Dashboard";
import Import from "./pages/Import";
import Savings from "./pages/Savings";
import Settings from "./pages/Settings";
import Transactions from "./pages/Transactions";
import Layout from "./components/Layout"

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="/categories" element={<Categories />} />
          <Route index element={<Dashboard />} />
          <Route path="/import" element={<Import />} />
          <Route path="/savings" element={<Savings />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/transactions" element={<Transactions />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
