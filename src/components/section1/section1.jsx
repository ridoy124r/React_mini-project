import React from 'react';
import Navbar from './navbar';
import Contentp1 from './contentp1';

const Section1 = (props) => {
  return (
    <div className="h-screen w-full">
      <Navbar />
      <Contentp1 user={props.user} />
    </div>
  );
};

export default Section1;
