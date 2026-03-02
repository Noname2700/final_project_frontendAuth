import ModalWithForm from "../ModalWithForm/ModalWithForm";
import { useForm } from "../../hooks/useForm";
import { useEffect } from "react";

function LoginModal({ isOpen, onClose, handleLogin, switchToRegister, errorMessage }) {
  const { values, handleChange, errors, isValid, resetForm } = useForm({
    email: "",
    password: "",
  });

  useEffect(() => {
    if (isOpen) {
      resetForm({ email: "", password: "" });
    }
  }, [isOpen, resetForm]);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(values);
    handleLogin(values);
  };

  return (
    <ModalWithForm
      title="Sign In"
      buttontext="Sign In"
      onSubmit={handleSubmit}
      handleCloseClick={onClose}
      isOpen={isOpen}
      isValid={isValid}
      hideSubmitButton={true}
    >
      <label className="modal__label">
        <input
          name="email"
          type="email"
          required
          placeholder="Enter your email"
          value={values.email}
          onChange={handleChange}
          autoComplete="email"
        />
        <span>{errors.email}</span>
        <input
          name="password"
          type="password"
          required
          minLength={6}
          placeholder="Enter your password"
          value={values.password}
          onChange={handleChange}
        />
        <span>{errors.password}</span>
      </label>
      <div className="modal__button-row">
        {errorMessage && <span className="modal__error modal__error_visible">{errorMessage}</span>}
        <button
          type="submit"
          className={`modal__submit-btn ${!isValid ? "modal__submit-btn_disabled" : ""}`}
          disabled={!isValid}
        >
          Sign In
        </button>
        <button
          type="button"
          className="modal__link-btn"
          onClick={switchToRegister}
        >
          Switch to Register
        </button>
      </div>
    </ModalWithForm>
  );
}

export default LoginModal;
