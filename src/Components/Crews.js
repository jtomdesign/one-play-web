import React from "react";

const Crews = ({ crew }) => {
  return (
    <div className="crews">
      <h3>
        <span className="job">Director:</span>
        <span className="name">
          {crew.find(person => person.job === "Director")?.name || "N/A"}
        </span>
      </h3>
      <h3>
        <span className="job">Producer:</span>
        <span className="name">
          {crew.find(person => person.job === "Producer")?.name || "N/A"}
        </span>
      </h3>
      <h3>
        <span className="job">Editor:</span>
        <span className="name">
          {crew.find(person => person.job === "Editor")?.name || "N/A"}
        </span>
      </h3>
      <h3>
        <span className="job">Art Direction:</span>
        <span className="name">
          {crew.find(person => person.job === "Art Direction")?.name || "N/A"}
        </span>
      </h3>
    </div>
  );
};

export default Crews;
