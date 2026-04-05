import * as React from "react"
import { cn } from "../../lib/utils"
import { ChevronDown } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

const Accordion = ({ children, className }) => {
  const [openIndex, setOpenIndex] = React.useState(null)

  return (
    <div className={cn("space-y-4", className)}>
      {React.Children.map(children, (child, index) => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child, {
            isOpen: openIndex === index,
            onToggle: () => setOpenIndex(openIndex === index ? null : index),
          })
        }
        return child
      })}
    </div>
  )
}

const AccordionItem = ({ title, content, isOpen, onToggle, className }) => {
  return (
    <div className={cn("border rounded-2xl bg-white overflow-hidden transition-all duration-300", isOpen ? "shadow-md border-primary/20 ring-1 ring-primary/10" : "hover:border-slate-300", className)}>
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between py-5 px-6 font-semibold text-left transition-all hover:text-primary"
      >
        <span className="text-lg">{title}</span>
        <ChevronDown className={cn("h-5 w-5 shrink-0 transition-transform duration-300 text-slate-400", isOpen && "rotate-180 text-primary")} />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
          >
            <div className="px-6 pb-5 pt-0 text-slate-600 leading-relaxed border-t border-slate-100 mt-2">
              <div className="pt-4">{content}</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export { Accordion, AccordionItem }
