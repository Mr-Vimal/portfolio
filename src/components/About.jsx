import React from "react";
import Skills from "./Skills";
import { TimeLine } from "./TimeLine";

const About = () => {
  return (
    <section className=" pt-20 md:pt-28 " id="about" >
      <div className="container">
        {/* Title  */}
        <div>
          <h2 className=" section-title mb-3.5  ">About Me</h2>
          <p>
            I'm a highly skilled full-stack engineer with more than 8 years of
            experience in building web applications. On this page,you can learn
            more about my knowledge stack and my previous work experience.
          </p>
        </div>
        {/* Wrapper  */}
        <div className=" border mt-8 px-8 py-4 rounded-lg border-zinc-200 dark:border-zinc-900  ">
            <Skills/>
            <TimeLine/>
        </div>
      </div>
    </section>
  );
};

export default About;
