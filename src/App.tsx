// import UserForm from "./admin/users/components/user-form";
import { AuthProvider } from "./auth/AuthProvider";
import AppRoute from "./routes";

function App() {
  return (
    <AuthProvider>
      <AppRoute />
    </AuthProvider>
  );
}

export default App;
