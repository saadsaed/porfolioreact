import React from "react";
import Pcard from "./Pcard";
import syedimg from "../../assets/syed.jpeg";
import vs from "../../assets/vs.jpeg";

import flex from "../../assets/flex3.png";

const Projects = () => {
  const data = [
    {
      img: vs,
      title: "VS Global Consultants Website",
      desc: "A clean and professional WordPress website for a consulting firm.",
      lin: "https://www.vsglobalconsultants.com/",
    },
    {
      img: syedimg,
      title: "Syed Law Associates Website",
      desc: "A fully functional WordPress website for a law firm.",
      lin: "https://www.syedlawassociates.org/",
    },
    {
      img: flex,
      title: "Social Media & Graphic Designs",
      desc: "Created posters, logos, and social media campaigns for businesses and personal brands.",
      lin: "https://www.instagram.com/vsglobalconsultants/",
    },
  ];
  return (
    <div className="p-24">
      <h1 className="text-4xl font-bold">My Projects</h1>
      <div className="py-12 flex-wrap flex-row flex gap-6">
        {data.map((props) => {
          return (
            <Pcard
              title={props.title}
              desc={props.desc}
              img={props.img}
              lin={props.lin}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Projects;
