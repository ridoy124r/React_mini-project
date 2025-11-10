import React from "react";
import "remixicon/fonts/remixicon.css";
import Rightcard from "./Rightcard";

const Rightcontent = (props) => {
  return (
    <div 
    id="right" className=" h-full w-3/4 p-6  flex flex-nowrap overflow-x-auto gap-10 rounded-4xl ">
      {props.user.map((elem,idx) => {
        return <Rightcard color={elem.color} key={idx} id={idx} img={elem.img} tag={elem.tag} />;
      })}

    </div>
  );
};

export default Rightcontent;
