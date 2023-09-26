import React, { useState } from "react";
import "./NavBar.css";
import PlayButton from "../../Assets/PlayGamesButton.svg";
import { Link, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTwitter } from "@fortawesome/free-brands-svg-icons";
import { faHouse } from "@fortawesome/free-solid-svg-icons";

import LoginModal from "../LoginModal/LoginModal";
import SignUpModal from "../signup-modal/SignUpModal";

export default function NavBar() {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isSignUpModalOpen, setIsSignUpModalOpen] = useState(false);

  const handleLoginModalOpen = () => {
    setIsLoginModalOpen(true);
  };

  const handleLoginModalClose = () => {
    setIsLoginModalOpen(false);
  };

  const handleSignUpModalOpen = () => {
    setIsSignUpModalOpen(true);
  };

  const handleSignUpModalClose = () => {
    setIsSignUpModalOpen(false);
  };
  function scrollToSection() {
    if (isHomePage) {
      var section = document.getElementById("GameSection");
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
        inline: "nearest",
      });
    }
  }

  return (
    <div className="NavBar">
      <div className="NavBar-Items">
        <Link to="/">
          <FontAwesomeIcon className="HouseIcon" icon={faHouse} />
        </Link>
        <img
          className="Play-Button"
          src={PlayButton}
          onClick={scrollToSection}
          alt="Play Button"
        />
        <a href="/Questionnaires">FORMS</a>
        <a href="/AboutUs">ABOUT US</a>
        <a href="/Connect" className="Connect">
          CONNECT
        </a>
      </div>
      <div className="SignUp-Social">
        <button className="Sign-Up" onClick={handleSignUpModalOpen}>
          SIGN UP!
        </button>
        <SignUpModal
          isOpen={isSignUpModalOpen}
          onClose={handleSignUpModalClose}
          state={isSignUpModalOpen}
        />
        <button className="Sign-Up" onClick={handleLoginModalOpen}>
          LOGIN!
        </button>
        <LoginModal
          isOpen={isLoginModalOpen}
          onClose={handleLoginModalClose}
          state={isLoginModalOpen}
        />
        <a href="https://twitter.com/">
          <FontAwesomeIcon
            className="TwitterIcon"
            icon={faTwitter}
            size="lg"
            style={{ color: "#D63335" }}
          />
        </a>
      </div>
    </div>
  );
}
