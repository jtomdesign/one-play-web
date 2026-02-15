import React, { useEffect } from "react";
import { FaBell } from "react-icons/fa6";
import { IoMdAlert, IoMdClose } from "react-icons/io";

const Alert = ({
  message = "Hello mister erros",
  setShowAlert,
  error,
  notif,
  setError,
  setNotif,
  setIsPlaying,
}) => {
  const onCloseAlert = () => {
    setError("");
    setNotif("");
  };

  return (
    <div
      className={`alert ${error ? "alert-negative" : ""} ${
        notif ? "alert-positive" : ""
      }`}
    >
      <div className="alert-message">
        {error && <IoMdAlert />}
        {notif && <FaBell />}
        <p className="alert-info">{message}</p>
      </div>
      <IoMdClose className="icon" onClick={onCloseAlert} />
    </div>
  );
};

export default Alert;
