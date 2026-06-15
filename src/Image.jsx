import React from "react";

const Images = (props) => {
  const img = `https://source.unsplash.com/600x400/?${props.name}`;

  return (
    <>
      <img src={img} alt="search" />
    </>
  );
};

export default Images;