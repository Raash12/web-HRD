import * as React from "react"
import { cn } from "../../lib/utils"
import { motion } from "framer-motion"

const Tabs = ({ defaultValue, onValueChange, children, className }) => {
  const [activeTab, setActiveTab] = React.useState(defaultValue)
  
  const handleTabChange = (value) => {
    setActiveTab(value)
    if(onValueChange) onValueChange(value)
  }

  return (
    <div className={cn("w-full", className)}>
      {React.Children.map(children, child => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child, { activeTab, handleTabChange })
        }
        return child
      })}
    </div>
  )
}

const TabsList = ({ activeTab, handleTabChange, children, className }) => {
  return (
    <div className={cn("inline-flex h-14 items-center justify-center rounded-2xl bg-slate-100 p-1.5 text-muted-foreground shadow-inner", className)}>
      {React.Children.map(children, child => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child, { activeTab, handleTabChange })
        }
        return child
      })}
    </div>
  )
}

const TabsTrigger = ({ value, activeTab, handleTabChange, children, className }) => {
  const isActive = activeTab === value
  return (
    <button
      onClick={() => handleTabChange(value)}
      className={cn(
        "relative inline-flex items-center justify-center whitespace-nowrap rounded-xl px-6 py-2.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
        isActive ? "text-foreground shadow-sm" : "hover:text-slate-800",
        className
      )}
    >
      {isActive && (
        <motion.div
          layoutId="activeTabBadge"
          className="absolute inset-0 bg-white rounded-xl shadow-sm"
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
        />
      )}
      <span className="relative z-10">{children}</span>
    </button>
  )
}

const TabsContent = ({ value, activeTab, children, className }) => {
  if (value !== activeTab) return null
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className={cn("mt-6 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", className)}
    >
      {children}
    </motion.div>
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent }
