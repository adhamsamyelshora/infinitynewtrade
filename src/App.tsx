/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import React from "react";
import AdminLayout from "./admin/AdminLayout";
import AdminOverview from "./admin/AdminOverview";
import AdminUsers from "./admin/AdminUsers";
import AdminReports from "./admin/AdminReports";
import AdminChats from "./admin/AdminChats";
import AdminCalls from "./admin/AdminCalls";
import AdminLogin from "./admin/AdminLogin";
import MessengerLayout from "./messenger/MessengerLayout";
import ChatDetail from "./messenger/ChatDetail";
import ProfileSettings from "./messenger/ProfileSettings";
import Settings from "./messenger/Settings";
import LoginPage from "./messenger/LoginPage";
import { useAuth } from "./lib/AuthContext";

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminOverview />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="reports" element={<AdminReports />} />
          <Route path="chats" element={<AdminChats />} />
          <Route path="calls" element={<AdminCalls />} />
        </Route>
        <Route path="/messenger" element={
          <ProtectedRoute>
            <MessengerLayout />
          </ProtectedRoute>
        }>
          <Route path=":chatId" element={<ChatDetail />} />
          <Route path="profile" element={<ProfileSettings />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}
