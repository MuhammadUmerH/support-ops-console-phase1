import { Routes, Route } from "react-router-dom";

import Dashboard from "../pages/Dashboard";
import Conversations from "../pages/Conversations";
import ConversationDetail from "../pages/ConversationDetail";

import Escalations from "../pages/Escalations";
import EscalationDetail from "../pages/EscalationDetail";

import Orders from "../pages/Orders";
import Customers from "../pages/Customers";
import Settings from "../pages/Settings";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />

      <Route path="/conversations" element={<Conversations />} />
      <Route path="/conversations/:id" element={<ConversationDetail />} />

      <Route path="/escalations" element={<Escalations />} />
      <Route path="/escalations/:id" element={<EscalationDetail />} />

      <Route path="/orders" element={<Orders />} />
      <Route path="/customers" element={<Customers />} />
      <Route path="/settings" element={<Settings />} />
    </Routes>
  );
}
