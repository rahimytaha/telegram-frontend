import React from "react";
import SideBarHeader from "./header";
import ChatListProvider from "@/app/main/chatListProvider";

export const SideBar = () => {
  return <div className="min-w-96    px-3      bg-card h-screen">
    <SideBarHeader/>
    <ChatListProvider/>
  </div>;
};
