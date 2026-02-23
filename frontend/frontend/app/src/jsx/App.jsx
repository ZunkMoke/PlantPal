import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import AccountPage from "../components/AccountPage";
import LandingPage from "../components/Landing";
import { CreateAccountForm } from "../components/CreateAccount";
import { LoginForm } from "../components/Login";
import MapPage from "../components/MapPage";
import { set } from "react-hook-form";

function App() {
  const [isLoggedIn, setLoggedIn] = useState(false);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginForm />} />
        <Route path="/createaccount" element={<CreateAccountForm />} />
        <Route path="/landing" element={<LandingPage />} />
        <Route path="/account" element={<AccountPage />} />
        <Route path="/map" element={<MapPage />} />

        {/* <Route path="/" element={<LoginForm setIsLoggedIn={setIsLoggedIn} /> } />
        <Route path="/createAccount" element={<CreateAccountForm setIsLoggedIn={setIsLoggedIn} /> } />
        <Route path="/landing" element={ isLoggedIn ? <LandingPage /> : <LoginForm /> } />
        <Route path="/map" element={ isLoggedIn ? <MapPage /> : <LoginForm /> } />
        <Route path="/account" element={ isLoggedIn ? <AccountPage /> : <LoginForm /> } /> */}
      </Routes>
    </Router>
  );
}

export default App;
