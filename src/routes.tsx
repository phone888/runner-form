import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Login from "./login/Login";
import Dashboard from "./admin/index";
import Users from "./admin/users/index";
import Layout from "./components/Layout";
import Hotels from "./admin/hotels/index";
import Setting from "./admin/setting";
import { ProtectedRoute } from "./auth/ProtectedRoute";
import { useAuth } from "./auth/useAuth";
import Running from "./admin/running";

export default function AppRoute() {
  const  { isAuthenticated } = useAuth();

  return (
    <BrowserRouter>
      <Routes>
        {/* ถ้า login แล้วจะไม่ให้เข้า /login */}
        <Route
          path="/login"
          element={
            isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />
          }
        />

        {/* หน้า Dashboard ต้อง login ก่อน */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="users" element={<Users />} />
          <Route path="hotels" element={<Hotels />} />
          <Route path="traveling" element={<Setting />} />
          <Route path="running" element={<Running />} />
        </Route>

        {/* ถ้าเปิด root ให้ redirect ไป /login */}
        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
