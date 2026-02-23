import React from "react";
import AccountPage from "../components/AccountPage";
import LandingPage from "../components/Landing";
import { CreateAccountForm } from "../components/CreateAccount";
import { LoginForm } from "../components/Login";

function App() {
  return (
    <div style={{ textAlign: "center" }}>
      {/* <CreateAccountForm /> */}
      <LoginForm />
      {/*      <LandingPage /> */}
      {/* <AccountPage /> */}
    </div>
  );
}

export default App;
