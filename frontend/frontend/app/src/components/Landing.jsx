import React from "react";
import "../css/Master-Style.css";
import "../css/LandingPage_Style.css";
import { useNavigate, Link } from 'react-router-dom';
import AccountPage from "./AccountPage";
import MapPage from "./MapPage";
import PlantPal_Logo from "../assets/PlantPal_Logo.png"

export default function LandingPage() {
  const navigate = useNavigate();

  const handleAccountNavigation = () => {
    navigate('/account');
  };

 /* const handleMapNavigation = () => {
    navigate('/map');
  }
  const handlePlantsNavigation = () => {
    navigate('/plants');
  } */
  return (
    <>
      {/* top bar containing links to other pages */}
      <div className="header_bar"id ="header_bar_home">
          <img src={PlantPal_Logo} id="logo" alt="Plant Pal Logo" />
          <h1>
              <Link to="/landing">Home</Link>
              <Link to="/map">Map</Link>
              <Link to="/plants">Plants</Link>
              <Link to="/account">Profile</Link>
          </h1>
      </div>
      {/* text above explanation box */}
      <div className="container2">
        <h2>Welcome to Plant Pal!</h2>
        <p>Here you can learn about different plants and when to grow them.</p>
      </div>

      {/* bottom box with explanations for the different pages */}
      <table id="info_box">
        <tbody>
          <tr>
            <td id="left_col">
              <p>MAP</p>
            </td>
            <td id="right_col">
              <p>Shows you where in the US a selected plant grows best in.</p>
            </td>
          </tr>
          <tr>
            <td id="left_col">
              <p>PLANTS</p>
            </td>
            <td id="right_col">
              <p>Allows you to search for plants, look at their info, and save them as a favorite.</p>
            </td>
          </tr>
          <tr>
            <td id="left_col">
              <p>PROFILE</p>
            </td>
            <td id="right_col">
              <p>Displays information including your location and favorite plants.</p>
            </td>
          </tr>
        </tbody>
      </table>
    </>
  );
}
