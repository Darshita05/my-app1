import React, { useState } from "react";

const MyAccordion = ({ question, answer }) => {
  const [show, setShow] = useState(false);

  const showValue=()=>{
    setShow(!show);
  };

  return (
    <>
      <button type="button" onClick={showValue}>
        {show ? "-" : "+"} {question}
      </button>
      {show && <p>{answer}</p>}
    </>
  );
};
export default MyAccordion;
