import { useForm } from "../../hooks/useForm";
import { useEffect } from "react";
import ModalWithForm from "../ModalWithForm/ModalWithForm";

function RegisterModal({
  isOpen,
  onClose,
  handleRegister,
  switchToLogin,
  errorMessage,
}) {
  const { values, handleChange, errors, isValid, resetForm } = useForm({
    email: "",
    password: "",
    username: "",
  });

  useEffect(() => {
    if (isOpen) {
      resetForm({ email: "", password: "", username: "" });
    }
  }, [isOpen, resetForm]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const { email, password, username } = values;
    console.log("Registering with:", { email, password, username });
    if (handleRegister) {
      handleRegister({ email, password, username });
    }
  };

  return (
    <ModalWithForm
      title="Sign Up"
      buttontext="Sign Up"
      isOpen={isOpen}
      handleCloseClick={onClose}
      onSubmit={handleSubmit}
      isValid={isValid}
      hideSubmitButton={true}
    >
      <label className="modal__label">
        <input
          name="email"
          type="email"
          placeholder="Enter your email"
          value={values.email}
          onChange={handleChange}
          required
          autoComplete="email"
          className="modal__input"
        />
        <span className="modal__error">{errors.email}</span>
        <input
          name="password"
          type="password"
          placeholder="Enter your password"
          value={values.password}
          onChange={handleChange}
          required
          minLength={6}
          className="modal__input"
        />
        <span className="modal__error">{errors.password}</span>
        <input
          name="username"
          type="text"
          minLength={3}
          placeholder="Enter your username"
          value={values.username}
          onChange={handleChange}
          className="modal__input"
        />
        <span className="modal__error">{errors.username}</span>
      </label>
      <div className="modal__button-row">
        {errorMessage && <span className="modal__error modal__error_visible">{errorMessage}</span>}
        <button
          type="submit"
          className={`modal__submit-btn ${!isValid ? "modal__submit-btn_disabled" : ""}`}
          disabled={!isValid}
        >
          Sign Up
        </button>
        <button
          type="button"
          className="modal__link-btn"
          onClick={switchToLogin}
        >
          Switch to Login
        </button>
      </div>
    </ModalWithForm>
  );
}

export default RegisterModal;
