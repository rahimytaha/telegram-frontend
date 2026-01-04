'use client';  // مهم! چون انیمیشن کلاینت می‌خواد

import ChatCard from '@/components/chatCard';
import { motion } from 'framer-motion';
import React from 'react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 1,  
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.4 } },
};

const ChatList = () => {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="divide-y divide-gray-200 dark:divide-gray-800"  
    >
      <ChatCard  />
      <ChatCard />
      <ChatCard />
    </motion.div>
  );
};

export default ChatList;