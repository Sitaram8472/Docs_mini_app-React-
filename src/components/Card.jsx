import React from "react";
import { FaRegFileAlt } from "react-icons/fa";
import { MdDownload } from "react-icons/md";
import { IoIosClose } from "react-icons/io";
import { motion } from "framer-motion";

const colorMap = {
  green: "bg-green-600",
  red: "bg-red-600",
  blue: "bg-blue-600",
  yellow: "bg-yellow-600",
};

function Card({data, reference}) {
  return (
    <motion.div drag dragConstraints={reference} whileDrag={{scale:1.2}} className=" flex-shrink-0 relative w-60 h-72 rounded-[20px] bg-zinc-700 py-10 px-8 text-white overflow-hidden">
      <FaRegFileAlt />
      <p className="text-xs mt-5 font-semibold leading-tight">
       {data.desc}
      </p>
      <div className="footer absolute bottom-0 left-0 w-full bg-zinc-800/50">
        <div className="flex items-center justify-between px-8 py-2">
          <h5>{data.filesize}</h5>
          <span className="w-5 h-5 bg-zinc-600 rounded-full flex items-center justify-center">
           {data.close ? <IoIosClose/> : <MdDownload size=".7rem" color="#fff"/>}
          </span>
        </div>
         {data.tagdetails.isopen && (
          <div
            className={`tag w-full py-2 ${
              colorMap[data.tagdetails.tagcolor] || "bg-gray-600"
            } flex items-center justify-center`}
          >
          <h3 className="text-sm font-semibold">{data.tagdetails.tagtitle}</h3>
        </div>
        )}
      </div>
    </motion.div>
  );
}

export default Card;
