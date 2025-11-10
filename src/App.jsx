import React from "react";
import Profile from "./profile";
import Section1 from "./components/section1/section1";
import Section2 from "./components/section2/section2";

const users = [
  {
    img: "https://t3.ftcdn.net/jpg/05/09/34/54/360_F_509345401_Ed5JfCfoOmuSyUJUyqP00FpHeeS1XhCi.jpg",

    color:"blue",

    tag: "Satisfied",
  },
  {
    img: "https://media.istockphoto.com/id/1369917172/photo/young-woman-in-office-working-on-laptop-stock-photo.jpg?s=612x612&w=0&k=20&c=0fzkASX1fOw9Z5oPMGzqgVAfPQh6wMwMa1ANg9uGdXI=",
    tag: "Underserve",
    color:"pink-500"
  },
  {
    img: "https://images.pexels.com/photos/2422278/pexels-photo-2422278.jpeg?cs=srgb&dl=pexels-jopwell-2422278.jpg&fm=jpg",
    color:"green-500",
    tag: "Understand",
    
  },
  {
    img: "https://images.pexels.com/photos/2422278/pexels-photo-2422278.jpeg?cs=srgb&dl=pexels-jopwell-2422278.jpg&fm=jpg",
    tag: "Banked",
    color:"cyan-500",
  },
  {
    img: "https://static.vecteezy.com/system/resources/thumbnails/013/415/666/original/happy-office-worker-in-formal-clothes-jacket-and-tie-works-at-laptop-and-funny-rejoices-at-successful-deal-on-white-background-emotions-joy-and-happiness-employee-great-job-and-career-growth-concept-video.jpg",
    tag: "UnderWorLD",
    color:"yellow-500",
  },
];

function App() {
  return (
    <div>
      <Section1 user={users} />
    
    </div>
  );
}

export default App;
