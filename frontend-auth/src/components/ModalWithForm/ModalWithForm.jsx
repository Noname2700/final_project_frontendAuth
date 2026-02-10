import "./ModalWithForm.css";

function ModalWithForm({
  children,
  title,
  buttonText,
  onSubmit,
  handleCloseClick,
  isOpen,
  isValid,
  hideSubmitButton = false,
}) {
  return (
    <div className={`modal ${isOpen ? "modal-opened" : ""}`}>
      <div className="modal__content">
        <h2>{title}</h2>
        <button
          className="modal__close-button"
          type="button"
          onClick={handleCloseClick}
        ></button>
        <form className="modal__form" onSubmit={onSubmit}>
          {children}
          {!hideSubmitButton && (
            <button type="submit" disabled={!isValid}>
              {buttonText}
            </button>
          )}{" "}
        </form>
      </div>
    </div>
  );
}

export default ModalWithForm;