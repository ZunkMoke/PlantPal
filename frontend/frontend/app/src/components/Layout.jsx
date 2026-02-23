// This is for the fade-in
import React from "react";
import HeaderBar from "./HeaderBarComponent";
import "../css/Layout_Style.css";

export default function Layout({ children }) {
  return (
    <>
      <div className="page-content">{children}</div>
    </>
  );
}
