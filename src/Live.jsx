import React, { useState } from "react";
import Image from './Image';
const Live = () => {
  const [img, setImg] = useState("");

  const changeImg = (event) => {
    setImg(event.target.value);
  };

  return (
    <>
      <input
        type="text"
        placeholder="search anything"
        value={img}
        onChange={changeImg}
      />
      <Image name={img}/>
    </>
  );
};

export default Live;