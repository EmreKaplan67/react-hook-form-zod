import { useState } from "react";
import { useAuth } from "./auth/AuthContext";
import { Dashboard } from "./pages/Dashboard";
import { SignInPage } from "./pages/SignInPage";
import { SignUpPage } from "./pages/SignUpPage";

type Page = "signin" | "signup" | "dashboard";

function App() {
  const { user } = useAuth();
  const [currentPage, setCurrentPage] = useState<Page>("signin");

  if (user) {
    return <Dashboard />;
  }

  if (currentPage === "signup") {
    return <SignUpPage onNavigateToSignIn={() => setCurrentPage("signin")} />;
  }

  return <SignInPage onNavigateToSignUp={() => setCurrentPage("signup")} />;
}

export default App;