'use client';  // برای hover انیمیشن

import Image from 'next/image';
import GlobeIcon from '@/public/globe.svg';
import { motion } from 'framer-motion';

const ChatCard = () => {
  return (
    <motion.div
      whileHover={{  x: 4 }}  // کمی بزرگ و راست بره (مثل تلگرام)
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
      className="flex gap-3 items-center py-3 px-2   cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800/50 rounded-lg transition-colors"
    >
      <Image
        alt="chat icon"
        height={50}
        width={50}
        src={GlobeIcon}
        className="rounded-full"
      />
      <div className="flex-1">
        <h4 className="font-semibold text-base text-foreground">Ghafary guys</h4>
        <p className="text-sm text-muted-foreground">NO DATA YET</p>
      </div>
    </motion.div>
  );
};

export default ChatCard;