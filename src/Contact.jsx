import React from "react";
import { useParams } from "react-router-dom";

const Contact = () => {
  const { name } = useParams();

  const users = {
    darshita: {
      age: 22,
      city: "Surat",
      phone: "1234567890",
    },
    riya: {
      age: 20,
      city: "Ahmedabad",
      phone: "9876543210",
    },
  };

  const user = users[name];

  return (
    <>
      <h1>Name: {name}</h1>
      <h2>Age: {user.age}</h2>
      <h2>City: {user.city}</h2>
      <h2>Phone: {user.phone}</h2>
    </>
  );
};

export default Contact;