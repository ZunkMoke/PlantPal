import React from "react";
import styles from "../css/LandingPage_Style.module.css";
import { useNavigate, Link } from 'react-router-dom';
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
      <div className="header_bar" id ="header_bar_home">
          <img src={PlantPal_Logo} id="logo" alt="Plant Pal Logo" />
          <h1>
              <Link to="/landing">Home</Link>
              <Link to="/map">Map</Link>
              <Link to="/plants">Plants</Link>
              <Link to="/account">Profile</Link>
          </h1>
      </div>
      {/* text above explanation box */}
      <div className={styles.body}>
        <div className={styles.container2}>
          <h1>Welcome to Plant Pal!</h1>
          <p>Here you can learn about different plants and when to grow them.</p>
        </div>

        {/* bottom box with explanations for the different pages */}
        <div className={styles.info_box}>
          <div className={styles.info_section}>
            <h2>MAP </h2>
            <p>- Shows you where in the US a selected plant grows best in.</p>
          </div>
          <div className={styles.info_section}>
            <h2>PLANTS </h2>
            <p>- Allows you to search for plants, look at their info, and save them as a favorite.</p>
          </div>
          <div className={styles.info_section}>
            <h2>PROFILE </h2>
            <p>- Displays information including your location and favorite plants.</p>
          </div>
        </div>
        {/*}
        <table className={styles.info_box}>
          <tbody>
            <tr>
              <td id="left_col">
                <h2>MAP</h2>
              </td>
              <td id="right_col">
                <p>Shows you where in the US a selected plant grows best in.</p>
              </td>
            </tr>
            <tr>
              <td id="left_col">
                <h2>PLANTS</h2>
              </td>
              <td id="right_col">
                <p>Allows you to search for plants, look at their info, and save them as a favorite.</p>
              </td>
            </tr>
            <tr>
              <td id="left_col">
                <h2>PROFILE</h2>
              </td>
              <td id="right_col">
                <p>Displays information including your location and favorite plants.</p>
              </td>
            </tr>
          </tbody>
        </table>
        */}
      </div>
    </>
  );
}
