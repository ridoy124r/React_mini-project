import React from "react";

const RightCardContent = (props) => {
  return (
    <div className="absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between text-white">

      {/* Step indicator */}
      <h2 className="bg-white text-black text-xl font-semibold rounded-full h-12 w-12 flex justify-center items-center">
        {props.id+1}
      </h2>

      {/* Content */}
      <div>
        <p className="text-xl leading-normal mb-14">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. 
          Iure accusamus cupiditate voluptatibus mollitia alias tempora.
        </p>

        {/* Buttons */}
        <div className="flex justify-between items-center">
          <button className="bg-blue-600 text-white font-medium px-8 py-2 rounded-full hover:bg-blue-700 transition">
        {props.tag}
          </button>

          <button className="bg-blue-600 text-white font-medium px-3 py-2 rounded-full hover:bg-blue-700 transition">
            <i className="ri-arrow-right-line text-lg"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default RightCardContent;
