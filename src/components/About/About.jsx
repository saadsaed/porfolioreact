import React from "react";

const About = () => {
  return (
    <div id="about">
      <div className="m-20">
        <h1 className="text-4xl font-bold">About</h1>
      </div>
      <div className="flex m-20 bg-gray-900 text-white  p-10 rounded-xl justify-between items-center">
        <div className="flex ">
          <div>
            <h1 className="font-bold text-4xl">FrontEnd Developer</h1>
            <p className="mt-5 mb-5 leading-tight">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus
              accusantium molestias repellendus maiores hic dolorem accusamus
              corrupti a, odit consequatur fuga quaerat, atque vero nisi
              voluptas. Neque deleniti excepturi officiis!
            </p>
          </div>
          <div>
            <h1 className="font-bold text-4xl">BackEnd Developer</h1>
            <p className="mt-5 mb-5 leading-tight">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus
              accusantium molestias repellendus maiores hic dolorem accusamus
              corrupti a, odit consequatur fuga quaerat, atque vero nisi
              voluptas. Neque deleniti excepturi officiis!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
