import React from "react";

const Experience = () => {
  return (
    <div id="experience">
      <div className="m-20">
        <h1 className="text-4xl font-bold">Experience</h1>
      </div>
      <div className="flex justify-between items-center px-20 pb-5">
        <div>
          <img
            className="h-50 w-65 "
            src="https://static.vecteezy.com/system/resources/previews/020/336/303/non_2x/wordpress-logo-wordpress-icon-transparent-png-free-vector.jpg"
            alt=""
          />
          <ul>
            <h3 className="text-sm font-bold pb-2">
              WordPress Website Developer
            </h3>
            <span className="text-lg">
              Developed professional websites for businesses like VS Global
              Consultants and Syed Law Associates Custom themes, plugins, and
              responsive layouts
            </span>
          </ul>
        </div>
        <div>
          <img
            className="h-50 w-50 "
            src="https://i.pinimg.com/736x/05/24/bc/0524bc4c12dea3c0a76d0f7d860bca50.jpg"
            alt=""
          />
          <ul>
            <h3 className="text-sm font-bold pb-2">Graphic Designer (Canva)</h3>
            <span className="text-lg">
              Designed logos, posters, banners, and social media graphics
              Created visual content for digital marketing campaigns
            </span>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Experience;
