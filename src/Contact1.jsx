import React, { useState } from "react";

const Contact1 = () => {
  const [data, setData] = useState({
    fullName: "",
    phoneNumber: "",
    emailAddress: "",
    password: "",
  });

  const inputEvent = (event) => {
    const { name, value } = event.target;

    setData((preVal) => {
      return {
        ...preVal,
        [name]: value,
      };
    });
  };

  const formSubmit = (event) => {
    event.preventDefault();

    alert(
      `Name: ${data.fullName}
Phone: ${data.phoneNumber}
Email: ${data.emailAddress}`
    );
  };

  return (
    <>
      <div className="my-5">
        <h1 className="text-center">Contact Us</h1>
      </div>

      <div className="container contact_div">
        <div className="row">
          <div className="col-md-6 col-10 mx-auto">

            <form onSubmit={formSubmit}>

              <div className="form-group mb-3">
                <label htmlFor="fullName">Full Name</label>
                <input
                  type="text"
                  className="form-control"
                  id="fullName"
                  name="fullName"
                  value={data.fullName}
                  onChange={inputEvent}
                  placeholder="Enter Full Name"
                />
              </div>

              <div className="form-group mb-3">
                <label htmlFor="phoneNumber">Mobile Number</label>
                <input
                  type="tel"
                  className="form-control"
                  id="phoneNumber"
                  name="phoneNumber"
                  value={data.phoneNumber}
                  onChange={inputEvent}
                  placeholder="Enter Mobile Number"
                />
              </div>

              <div className="form-group mb-3">
                <label htmlFor="emailAddress">Email Address</label>
                <input
                  type="email"
                  className="form-control"
                  id="emailAddress"
                  name="emailAddress"
                  value={data.emailAddress}
                  onChange={inputEvent}
                  placeholder="Enter Email"
                />
                <small className="form-text text-muted">
                  We'll never share your email with anyone else.
                </small>
              </div>

              <div className="form-group mb-3">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  className="form-control"
                  id="password"
                  name="password"
                  value={data.password}
                  onChange={inputEvent}
                  placeholder="Password"
                />
              </div>

              <div className="form-check mb-3">
                <input
                  type="checkbox"
                  className="form-check-input"
                  id="exampleCheck1"
                />
                <label
                  className="form-check-label"
                  htmlFor="exampleCheck1"
                >
                  Check me out
                </label>
              </div>

              <button type="submit" className="btn btn-primary">
                Submit
              </button>

            </form>

          </div>
        </div>
      </div>
    </>
  );
};

export default Contact1;