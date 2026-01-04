"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/switch";
import {
  Menu,
  User,
  Bookmark,
  Users,
  Settings,
  Moon,
  Sparkles,
  HelpCircle,
  Bug,
  Monitor,
  Download,
  Plus,
} from "lucide-react";

const MenuSideBar = () => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
          <Menu className="w-5 h-5  text-gray-600 dark:text-gray-300" />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="start"
        side="bottom"
        className="w-72 p-0 overflow-hidden 
                  
                   backdrop-blur-xl                 
                   border border-white/20 dark:border-gray-800/50
                   shadow-2xl
                   bg-transparent 
                
                   "
      >
        <div className="flex items-center gap-3 p-4 hover:bg-white/50 dark:hover:bg-gray-800/50 cursor-pointer transition-colors">
          <Avatar className="h-10 w-10">
            <AvatarFallback className="bg-gray-500 text-white font-semibold">
              T
            </AvatarFallback>
          </Avatar>
          <div>
            <h3 className="font-semibold text-base">Taha RAHIMY</h3>
          </div>
        </div>

        <DropdownMenuSeparator className="bg-gray-200/50 dark:bg-gray-700/50" />

        <DropdownMenuItem className="flex items-center gap-3 cursor-pointer hover:bg-white/50 dark:hover:bg-gray-800/50">
          <Plus className="w-5 h-5 text-green-500" />
          Add Account
        </DropdownMenuItem>

        <DropdownMenuSeparator className="bg-gray-200/50 dark:bg-gray-700/50" />

        <DropdownMenuItem className="flex items-center gap-3 hover:bg-white/50 dark:hover:bg-gray-800/50">
          <User className="w-5 h-5" />
          My Profile
        </DropdownMenuItem>
        <DropdownMenuItem className="flex items-center gap-3 hover:bg-white/50 dark:hover:bg-gray-800/50">
          <Bookmark className="w-5 h-5" />
          Saved Messages
        </DropdownMenuItem>
        <DropdownMenuItem className="flex items-center gap-3 hover:bg-white/50 dark:hover:bg-gray-800/50">
          <Users className="w-5 h-5" />
          Contacts
        </DropdownMenuItem>
        <DropdownMenuItem className="flex items-center gap-3 hover:bg-white/50 dark:hover:bg-gray-800/50">
          <Settings className="w-5 h-5" />
          Settings
        </DropdownMenuItem>

        <DropdownMenuItem className="flex items-center justify-between hover:bg-white/50 dark:hover:bg-gray-800/50">
          <div className="flex items-center gap-3">
            <Moon className="w-5 h-5" />
            Night Mode
          </div>
          <Switch />
        </DropdownMenuItem>

        <DropdownMenuItem className="flex items-center gap-3 hover:bg-white/50 dark:hover:bg-gray-800/50">
          <Sparkles className="w-5 h-5" />
          Animations
        </DropdownMenuItem>
        <DropdownMenuItem className="flex items-center gap-3 hover:bg-white/50 dark:hover:bg-gray-800/50">
          <HelpCircle className="w-5 h-5" />
          Telegram Features
        </DropdownMenuItem>
        <DropdownMenuItem className="flex items-center gap-3 hover:bg-white/50 dark:hover:bg-gray-800/50">
          <Bug className="w-5 h-5" />
          Report a Bug
        </DropdownMenuItem>
        <DropdownMenuItem className="flex items-center gap-3 hover:bg-white/50 dark:hover:bg-gray-800/50">
          <Monitor className="w-5 h-5" />
          Switch to K Version
        </DropdownMenuItem>
        <DropdownMenuItem className="flex items-center gap-3 hover:bg-white/50 dark:hover:bg-gray-800/50">
          <Download className="w-5 h-5" />
          Install App
        </DropdownMenuItem>

        <div className="p-3 text-xs text-muted-foreground text-center border-t border-gray-200/50 dark:border-gray-700/50">
          Telegram Web A 12.0.14
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default MenuSideBar;
