import React from "react";

function Time({ time, pray }) {
  return (
    <div>
      <div className="inputbox">
        <p>{pray}</p>
        <p>{time}</p>
      </div>
    </div>
  );
}

export default Time;
