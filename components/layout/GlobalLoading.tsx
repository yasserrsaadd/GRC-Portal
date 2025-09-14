'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { useGlobalLoadingStore } from '@/lib/stores/globalLoadingStore';

interface GlobalLoadingProps {
  children: React.ReactNode;
}

export function GlobalLoading({ children }: GlobalLoadingProps) {
  const { isLoading, loadingMessage } = useGlobalLoadingStore();

  return (
    <>
      {children}

      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[9999] flex items-center justify-center"
            style={{ pointerEvents: 'all' }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3, type: 'spring', damping: 20 }}
              className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm mx-4 text-center"
            >
              {/* Loading spinner */}
              <div className="flex justify-center mb-4">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                >
                  <Loader2 className="h-8 w-8 text-blue-600 dark:text-black" />
                </motion.div>
              </div>

              {/* Loading message */}
              <motion.h3
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="text-lg font-semibold text-gray-900 mb-2 dark:text-black"
              >
                Please wait...
              </motion.h3>

              {loadingMessage && (
                <motion.p
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-sm text-gray-600 dark:text-black"
                  key={loadingMessage} // Re-animate when message changes
                >
                  {loadingMessage}
                </motion.p>
              )}

              {/* Animated dots */}
              <div className="flex justify-center mt-4 space-x-1">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-2 h-2 bg-blue-600 rounded-full"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.5, 1, 0.5],
                    }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      delay: i * 0.2,
                    }}
                  />
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// Alternative minimal loading component
export function MinimalGlobalLoading({ children }: GlobalLoadingProps) {
  const { isLoading } = useGlobalLoadingStore();

  return (
    <>
      {children}

      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-white/80 backdrop-blur-sm z-[9999] flex items-center justify-center"
          >
            <div className="flex items-center space-x-3">
              <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
              <span className="text-gray-700 font-medium">Loading...</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}