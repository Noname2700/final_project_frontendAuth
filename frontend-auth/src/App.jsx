import { useState } from "react";
import LoginModal from "./components/LoginModal/LoginModal";
import RegisterModal from "./components/RegisterModal/RegisterModal";
import "./App.css";
import { useCallback } from "react";

function App() {
  const [activeModal, setActiveModal] = useState(null);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    username: "",
  });

  const openLoginModal = () => {
    setActiveModal("login");
  };

  const openRegisterModal = () => {
    setActiveModal("register");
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


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => {
      return { ...prevData, [name]: value };
    })  
  
  };


  const handleClose = useCallback((e) => {
    if (e.key === "Escape") {
      closeModal();
    }
  }, []);

  const handleOverlayClick = (e) => {
    if (e.target.className === "modal-overlay") {
      closeModal();
    }
  };

  return (
    <div className="page">

      
      <RegisterModal
        isOpen={activeModal === "register"}
        onClose={closeModal}
        handleRegister={(data) => {
          console.log("Registering user:", data);
          closeModal();
        }}
        switchToLogin={handleSwitchToLogin}
      />
      <LoginModal
        isOpen={activeModal === "login"}
        onClose={closeModal}
        handleLogin={handleLogin}
        switchToRegister={handleSwitchToRegister}
      />

    </div>
  );
}
export default App;
