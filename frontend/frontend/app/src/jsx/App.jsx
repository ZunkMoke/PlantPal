import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import AccountPage from "../components/AccountPage";
import LandingPage from "../components/Landing";
import { CreateAccountForm } from "../components/CreateAccount";
import { LoginForm } from "../components/Login";
import PlantCard from "../components/PlantCard";
import { set } from "react-hook-form";
import PlantsPage from "../components/PlantsPage";
import { GetPlantDetails } from "../components/PlantDetailsApiCapture";

function App() {
  const [isLoggedIn, setLoggedIn] = useState(false);

  return (
    <Routes>
      <Route path="/" element={<LoginForm />} />
      <Route path="/createaccount" element={<CreateAccountForm />} />
      <Route path="/landing" element={<LandingPage />} />
      <Route path="/account" element={<AccountPage />} />
      <Route path="/plantcard" element={<PlantCard />} />
      <Route path="/plants" element={<PlantsPage />} />

      {/* <Route path="/" element={<GetPlantDetails />} /> */}

      {/* <Route path="/" element={<LoginForm setIsLoggedIn={setIsLoggedIn} /> } />
        <Route path="/createAccount" element={<CreateAccountForm setIsLoggedIn={setIsLoggedIn} /> } />
        <Route path="/landing" element={ isLoggedIn ? <LandingPage /> : <LoginForm /> } />
        <Route path="/map" element={ isLoggedIn ? <MapPage /> : <LoginForm /> } />
        <Route path="/account" element={ isLoggedIn ? <AccountPage /> : <LoginForm /> } /> 
        <Route path="/plants" element={ isLoggedIn ? <PlantsPage /> : <LoginForm /> } */}
    </Routes>
  );
}

export default App;
