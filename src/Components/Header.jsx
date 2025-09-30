import React from "react";
import { HeaderContainer, HeaderHolder } from "./HeaderStyle";
import LPLogo from "../assets/LPLogo.png";
const Header = () => {
  return (
    <HeaderContainer>
      <HeaderHolder>
        <div className="Logo">
          <img src={LPLogo} alt="" />
        </div>
        <div className="Menu">
          <ul>
            <li style={{ color: "#6b8e23" }}>Home</li>
            <li>About</li>
            <li>Contact Us</li>
          </ul>
        </div>
        <div className="Question">
          <button>FAQs</button>
        </div>
      </HeaderHolder>
    </HeaderContainer>
  );
};

export default Header;
