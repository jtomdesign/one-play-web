import React, { useRef } from "react";

const AlertSound = ({ isPlaying }) => {
  const playNotification = useRef(null);

  isPlaying && playNotification.current.play();

  return <audio src="/mixkit-long-pop-2358.wav" ref={playNotification}></audio>;
};

export default AlertSound;
