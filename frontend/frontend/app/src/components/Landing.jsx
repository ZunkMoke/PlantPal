import React from "react";
import "../css/LandingPage_Style.css";

export default function LandingPage() {
  return (
    <>
      {/* Ben Burris - 10/17/25 */}

      {/* These meta and title tags normally go in index.html, not inside a component */}
      {/* <meta charSet="UTF-8" /> */}
      {/* <title>Landing Page</title> */}

      {/* top bar containing links to other pages */}
      <table id="header_bar">
        <tbody>
          <tr>
            <td style={{ width: "12%" }}>
              <img src="../css/PlantPal_Logo.png" id="logo" alt="Plant Pal Logo" />
            </td>
            <td>
              <h1>
                <a href="#">Home</a>
              </h1>
            </td>
            <td>
              <h1>
                <a href="#">Map</a>
              </h1>
            </td>
            <td>
              <h1>
                <a href="#">Plants</a>
              </h1>
            </td>
            <td>
              <h1>
                <a href="#">Profile</a>
              </h1>
            </td>
          </tr>
        </tbody>
      </table>

      {/* text above explanation box */}
      <div>
        <h2>Welcome to Plant Pal!</h2>
        <p>Here you can learn about different plants and when to grow them.</p>
      </div>

      {/* bottom box with explanations for the different pages */}
      <table id="info_box">
        <tbody>
          <tr>
            <td>
              <p>MAP</p>
            </td>
            <td>
              <p>Shows you where in the US a selected plant grows best in.</p>
            </td>
          </tr>
          <tr>
            <td>
              <p>PLANTS</p>
            </td>
            <td>
              <p>
                Allows you to search for plants, look at their info, and save
                them as a favorite.
              </p>
            </td>
          </tr>
          <tr>
            <td>
              <p>PROFILE</p>
            </td>
            <td>
              <p>
                Displays information including your location and favorite
                plants.
              </p>
            </td>
          </tr>
        </tbody>
      </table>
    </>
  );
}
