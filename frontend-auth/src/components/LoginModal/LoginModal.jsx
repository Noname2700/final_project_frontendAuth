import ModalWithForm from "../ModalWithForm/ModalWithForm";
import { useForm } from "../../hooks/useForm";
import { useEffect } from "react";

function LoginModal({ isOpen, onClose, handleLogin, switchToRegister }) {
  const { values, handleChange, errors, isValid } = useForm({
    email: "",
    password: "",
  });

  useEffect(() => {
    if (isOpen) {
      resetForm();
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
      buttonText="Sign In"
      onSubmit={handleSubmit}
      handleCloseClick={onClose}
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
        <button
          type="submit"
          buttonText="Sign In"
          className={`modal__submit-btn ${isValid ? "modal__submit-btn_disabled" : ""}`}
          disabled={!isValid}
        ></button>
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
