import React from "react";
import { timelineItems } from "../constant/data.js";

export const TimeLine = () => {
  return (
    <div className=" mt-11 space-y-8  ">
      {/* Title  */}
      <div>
        <h3>Work History</h3>
        <p>
          Below you will find a summary of my past employment experience
          additionally.if you require. you can <a href="#" className=" border-b hover:border-emerald-600 transition hover:text-emerald-600 ">Download my resume</a>
        </p>
      </div>
      {/* Wrapper  */}
      <div className=" space-y-10 border-l border-zinc-200 dark:border-zinc-800  ">
        {timelineItems.map((item) => (
          <div key={item.id} className=" space-y-4 pl-7 relative "> 
            <div className=" absolute -left-2.5 top-1.5 bg-emerald-700/40 size-5 rounded-full flex items-center justify-center animate-pulse   ">
            <span className=" size-2.5 bg-emerald-600 rounded-full block  " />
          
            </div>
            <h3>{item.title}</h3> 
            <div className=" flex flex-wrap items-center gap-4 divide-x divide-zinc-700 ">
              {item.list.map((label, index) => (
                <p key={index} className=" pr-3.5  ">{label}</p>
              ))}
            </div>
            <p>{item.time}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
