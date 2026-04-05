import * as React from "react"
import { cn } from "../../lib/utils"
import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"

const Sheet = ({ open, onOpenChange, children }) => {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm"
            onClick={() => onOpenChange(false)}
          />
          <div className="fixed inset-0 z-50 flex justify-end pointer-events-none">
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="pointer-events-auto h-full w-4/5 max-w-sm bg-background shadow-2xl flex flex-col pt-20 px-6 border-l"
            >
              <button 
                onClick={() => onOpenChange(false)}
                className="absolute right-6 top-6 rounded-full p-2 opacity-70 hover:opacity-100 bg-slate-100 hover:bg-slate-200 transition-colors"
              >
                <X className="h-6 w-6 text-slate-700" />
                <span className="sr-only">Close</span>
              </button>
              {children}
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}

export { Sheet }
