"use client"; 

import { motion } from "framer-motion";
import {ArrowRight } from "lucide-react";
import { useState } from "react";
import { Input } from "../ui/input";
import MenuSideBar from "./menuSideBar";

export default function MenuToggle() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className=" flex my-2 items-center gap-2  ">
      <motion.button
        
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="p-2 rounded-full bg-transparent hover:bg-gray-100 dark:hover:bg-gray-800"
        aria-label="Toggle menu"
      >
        <motion.div
          initial={false}
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          {isOpen ? (
            <ArrowRight className="w-6 h-6 "onClick={() => setIsOpen(false)} />
          ) : (
            <MenuSideBar />
          )}
        </motion.div>
      </motion.button>
      <Input onFocus={()=>setIsOpen(true)}onBlur={()=>setIsOpen(false)}  placeholder="Search" className="outline-8  rounded-full  "/>
    </div>
  );
}
