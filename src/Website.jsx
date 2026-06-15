import React from 'react';
import "bootstrap/dist/css/bootstrap.min.css";

const Website = () => {
    return(
        <>
          <h1>welcome to my website</h1>
          <div className="container text-center">
            <div className="row">
              <div className="col">
                <div className="card" style={{ width: "18rem" }}>
                  <img src="https://media.istockphoto.com/id/517188688/photo/mountain-landscape.jpg?s=612x612&w=0&k=20&c=A63koPKaCyIwQWOTFBRWXj_PwCrR4cEoOw2S9Q7yVl8=" className="card-img-top" alt="Card preview" />
                  <div className="card-body">
                    <h5 className="card-title">Card title</h5>
                    <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                    <a href="#" className="btn btn-primary">Go somewhere</a>
                  </div>
                </div>
              </div>
              <div className="col">
                <div className="card" style={{ width: "18rem" }}>
                  <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrEoz8s-_mj6c8HhEqiI_NzQ84YidE9merXV2osV6Nqk0hNhWGL_DdJh8&s" className="card-img-top" alt="Card preview" />
                  <div className="card-body">
                    <h5 className="card-title">Card title</h5>
                    <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                    <a href="#" className="btn btn-primary">Go somewhere</a>
                  </div>
                </div>
              </div>
              <div className="col">
                <div className="card" style={{ width: "18rem" }}>
                  <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTwCORcTMtyQYL8El1DlNsDGHDhlxb-yGmRuN5R53KWA&s=10" className="card-img-top" alt="Card preview" />
                  <div className="card-body">
                    <h5 className="card-title">Card title</h5>
                    <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                    <a href="#" className="btn btn-primary">Go somewhere</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
    );
};
export default Website;