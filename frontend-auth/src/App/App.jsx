import { useEffect, useState } from "react";
import LoginModal from "../components/LoginModal/LoginModal";
import RegisterModal from "../components/RegisterModal/RegisterModal";
import "./App.css";
import { useCallback } from "react";

function App() {
  const [activeModal, setActiveModal] = useState(null);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    username: "",
  });
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const openRegisterModal = () => {
    setActiveModal("register");
  };

  const openLoginModal = () => {
    setActiveModal("login");
  };

  const closeModal = () => {
    setActiveModal(null);
  };

  const handleSwitchToRegister = () => {
    setActiveModal("register");
  };

  const handleSwitchToLogin = () => {
    setActiveModal("login");
  };

  

  const handleRegister = ({ email, password, username }) => {
    if (!email || !password || !username) {
      setErrorMessage("All fields are required.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;
    if (!passwordRegex.test(password)) {
      setErrorMessage(
        "Password must be at least 6 characters long and contain both letters and numbers.",
      );
      return;
    }

    console.log("Registering with: ", { email, password, username });
    setIsLoggedIn(true);
    closeModal();
  };

  const handleLogin = ({ email, password }) => {
    if (!email || !password) {
      setErrorMessage("All fields are required.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;
    if (!passwordRegex.test(password)) {
      setErrorMessage(
        "Password must be at least 6 characters long and contain both letters and numbers.",
      );
      return;
    }
    console.log("Logging in with: ", { email, password });
    setIsLoggedIn(true);
    closeModal();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => {
      return { ...prevData, [name]: value };
    });
  };

  const closeActiveModal = useCallback(() => {
    setActiveModal("");
  }, []);

  const handleEscape = useCallback(
    (e) => {
      if (e.key === "Escape") {
        closeActiveModal();
      }
    },
    [closeActiveModal],
  );

  const handleOverlayClick = (e) => {
    if (e.target.className === "modal-overlay") {
      closeActiveModal();
    }
  };

  useEffect(() => {
    if (!activeModal) return;
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [activeModal, handleEscape]);

  return (
    <div className="page">
      <h1>Welcome to the Auth App</h1>

      <button className="page__button" type="button" onClick={openLoginModal}>
        Sign In
      </button>

      <button
        className="page__button"
        type="button"
        onClick={openRegisterModal}
      >
        Register
      </button>

      <RegisterModal
        isOpen={activeModal === "register"}
        onClose={closeActiveModal}
        handleRegister={handleRegister}
        switchToLogin={handleSwitchToLogin}
        errorMessage={errorMessage}
    
      />
      <LoginModal
        isOpen={activeModal === "login"}
        onClose={closeActiveModal}
        handleLogin={handleLogin}
        switchToRegister={handleSwitchToRegister}
        errorMessage={errorMessage}
      />
    </div>
  );
}
export default App;
