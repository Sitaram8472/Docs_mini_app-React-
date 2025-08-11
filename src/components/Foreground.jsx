import Card from "./Card";
import React, { useRef } from "react";



function Foreground() {

  const ref = useRef(null);
  
  const data = [
    {
      desc: "Lorem ipsum, dolor sit amet consectetur adipisicing Lorem ipsum dolor",
      filesize: ".9mb",
      close: false,
      tagdetails: { isopen: true, tagtitle: "Download Now",tagcolor: "green"},
    },
     {
      desc: "Lorem ipsum, dolor sit amet consectetur adipisicing Lorem ipsum ipsum, dolor sit amet consectetur dolor",
      filesize: ".6mb",
      close: false,
      tagdetails: { isopen: false, tagtitle: "Download Now",tagcolor: "green"},
    },
     {
      desc: "Lorem  ipsum, dolor sit amet consectetur adipisicing Lorem ipsum dolor",
      filesize: ".5mb",
      close: false,
      tagdetails: { isopen: true, tagtitle: "Upload Now",tagcolor: "green"},
    },
  ];

  return (
    <div ref={ref} className="fixed top-0 left-0 z-[3] w-full h-full flex gap-10 flex-wrap p-5">
      {data.map((item, index) => (
        <Card key={index} data={item} reference={ref}/>
      ))}
    </div>
  );
}

export default Foreground;
