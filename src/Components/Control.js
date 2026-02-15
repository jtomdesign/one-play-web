import React from "react";

const Control = ({ handleCloseMovie }) => {
  return (
    <div className="control">
      <button className="btn-back" onClick={handleCloseMovie}>
        Back
      </button>
      <div className="space"></div>
    </div>
  );
};

export default Control;
