"use client"
import React from "react"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Home } from "lucide-react"
import { cn } from "@/lib/utils"

interface MenuItem {
  id: string
  label: string
  icon: React.ComponentType<{ className?: string }>
  component: React.ComponentType
}

function Hola () {
  return (
    <>Hola</>
  )
}

const menuItems: MenuItem[] = [
  { id: "dashboard", label: "Dashboard", icon: Home, component: Hola },
]

export default function Aside() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeItem, setActiveItem] = useState("dashboard")
  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    const checkScreenSize = () => {
      setIsDesktop(window.innerWidth >= 768)
      if (window.innerWidth >= 768) {
        setIsOpen(true)
      } else {
        setIsOpen(false)
      }
    }

    checkScreenSize()
    window.addEventListener("resize", checkScreenSize)
    return () => window.removeEventListener("resize", checkScreenSize)
  }, [])

  const toggleAside = () => setIsOpen(!isOpen)

  const handleMenuClick = (itemId: string) => {
    setActiveItem(itemId)
    if (!isDesktop) {
      setIsOpen(false)
    }
  }

  const activeComponent = menuItems.find((item) => item.id === activeItem)?.component

  return (
    <div className="flex h-screen bg-background">
      {/* Overlay para móvil */}
      <AnimatePresence>
        {isOpen && !isDesktop && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Botón mejorado para abrir aside en móvil */}
      {!isOpen && !isDesktop && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2 }}
          onClick={toggleAside}
          className="fixed top-4 left-4 z-30 p-3 bg-blue-600 text-white rounded-xl shadow-lg hover:bg-blue-700 active:scale-95 transition-all duration-200"
        >
          <Menu className="w-6 h-6" />
        </motion.button>
      )}

      <motion.aside
        initial={false}
        animate={{
          x: isDesktop ? 0 : isOpen ? 0 : "-100%",
          width: isDesktop ? "384px" : isOpen ? "320px" : "0px",
        }}
        transition={{
          type: "spring",
          stiffness: 400,
          damping: 40,
        }}
        className={cn(
          "bg-white border-r border-gray-200 z-50 shadow-xl",
          isDesktop ? "relative h-full" : "fixed left-0 top-0 h-full overflow-hidden",
        )}
      >
        <div
          className={cn(
            "flex flex-col h-full overflow-y-auto scrollbar-thin scrollbar-track-gray-100 scrollbar-thumb-gray-300 hover:scrollbar-thumb-gray-400 scrollbar-thumb-rounded-full scrollbar-track-rounded-full",
            isDesktop ? "w-96" : "w-80",
          )}
        >
          {/* Header del Aside */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50 sticky top-0 z-10">
            <motion.h2 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xl font-bold text-gray-900">
              Panel de Control
            </motion.h2>
            {!isDesktop && (
              <button
                onClick={toggleAside}
                className="p-2 rounded-lg hover:bg-white/50 transition-colors text-gray-600 hover:text-gray-900"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Lista de Menú */}
          <nav className="p-4 border-b border-gray-200">
            <ul className="space-y-2">
              {menuItems.map((item, index) => {
                const Icon = item.icon
                const isActive = activeItem === item.id

                return (
                  <motion.li
                    key={item.id}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{
                      delay: index * 0.1,
                      duration: 0.3,
                    }}
                  >
                    <button
                      onClick={() => handleMenuClick(item.id)}
                      className={cn(
                        "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200",
                        "hover:bg-gray-100 text-gray-800 hover:text-gray-900 font-medium",
                        isActive &&
                          "bg-blue-600 text-white shadow-lg hover:bg-blue-700 hover:text-white transform hover:scale-[1.02]",
                      )}
                    >
                      <Icon className="w-5 h-5 flex-shrink-0" />
                      <span>{item.label}</span>
                      {isActive && (
                        <motion.div
                          layoutId="activeIndicator"
                          className="ml-auto w-2 h-2 bg-white rounded-full shadow-sm"
                          transition={{ type: "spring", stiffness: 400, damping: 30 }}
                        />
                      )}
                    </button>
                  </motion.li>
                )
              })}
            </ul>
          </nav>

          <div className="flex-1 bg-gray-50 min-h-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 25,
                  duration: 0.4,
                }}
                className="p-6"
              >
                {activeComponent && React.createElement(activeComponent)}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.aside>
    </div>
  )
}
