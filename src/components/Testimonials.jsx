import React from "react";
import { testimonialsItems, statsItems } from "../constant/data.js";
import { RiStarFill } from "@remixicon/react";

const Testimonials = () => {
  return (
    <section className="pt-28">
      <div className=" container ">
        {/* TItile  */}
        <div>
          <h2 className="section-title">Testimonials</h2>
          <p>Real feedback from real projects.</p>
        </div>
        {/* wrapper  */}
        <div className="grid gap-7 mt-8 sm:grid-cols-2 lg:grid-cols-3  ">
          {testimonialsItems.map((item) => (
            //Card
            <div className=" bg-zinc-100 p-8 rounded-lg flex flex-col dark:bg-zinc-900 " key={item.id}>
              <p className=" mb-5 "> {item.text} </p>
              {/* {Author Info} */}
              <div className=" flex items-center mt-auto gap-3 ">
                <p className=" font-semibold  "> {item.name} </p>
                <div className=" flex items-center text-yellow-600 ">
                  <RiStarFill size={16} />
                  <RiStarFill size={16} />
                  <RiStarFill size={16} />
                  <RiStarFill size={16} />
                  <RiStarFill size={16} />
                  <RiStarFill size={16} />
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* {Status} */}

        <div className=" flex flex-col gap-12 md:gap-14 sm:flex-row justify-center sm:flex-wrap mt-14  ">
          {statsItems.map((item) => (
            <div key={item.id} className=" text-center ">
              <h3 className=" text-4xl ">{item.value}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
