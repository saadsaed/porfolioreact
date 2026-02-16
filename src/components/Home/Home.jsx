import React from "react";

const Home = () => {
  return (
    <div
      id="profile"
      className="w-full flex justify-between items-start text-white p-20"
    >
      <div className="md:w-2/4 md:pt-20">
        <h1 className="text-3xl md:text-6xl font-bold">Hi I am SAAD</h1>
        <p className="text-sm md:text-2xl md:mt-10">
          I’m a web developer and designer with experience in WordPress and
          graphic design. I’ve built websites for businesses like VS Global
          Consultants and Syed Law Associates, and I create logos, posters, and
          social media content. <br />
          Now, I’m leveling up my skills with ReactJS and Full-Stack
          Development, building modern, responsive web applications.
        </p>
        <button className="bg-white text-black py-2 px-3 rounded-full mt-5 font-bold">
          Contact me
        </button>
      </div>
      <div className=" flex justify-end">
        <img
          className="w-110 h-110 rounded-full"
          src="https://img.freepik.com/free-vector/smiling-young-man-illustration_1308-174669.jpg?semt=ais_user_personalization&w=740&q=80"
          alt=""
        />
      </div>
    </div>
  );
};

export default Home;
