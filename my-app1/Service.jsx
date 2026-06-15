import React from "react";
import Card1 from "./Card1";

import img from "./Images/img.png";
import app from "./Images/app.png";
import ux from "./Images/ux.png";
import seo from "./Images/seo.png";
import d1 from "./Images/d1.png";
import g from "./Images/g.png";

const Service = () => {
  return (
    <>
      <div className="my-5">
        <h1 className="text-center">Our Services</h1>
      </div>

      <div className="container-fluid mb-5">
        <div className="row">
          <div className="col-10 mx-auto">
            <div className="row gy-4">

              <Card1
                imgsrc={img}
                title="Web Development"
                text="Build responsive and modern websites."
              />

              <Card1
                imgsrc={app}
                title="App Development"
                text="Create powerful mobile applications."
              />

              <Card1
                imgsrc={ux}
                title="UI/UX Design"
                text="Design attractive user interfaces."
              />

              <Card1
                imgsrc={seo}
                title="SEO"
                text="Improve website ranking on search engines."
              />

              <Card1
                imgsrc={d1}
                title="Digital Marketing"
                text="Grow your business online."
              />

              <Card1
                imgsrc={g}
                title="Graphic Design"
                text="Create stunning graphics and branding."
              />

            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Service;