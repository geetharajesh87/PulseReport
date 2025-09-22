import { useState } from "react";
import { NavLink } from "react-router-dom";
import { 
  LayoutDashboard, 
  FolderOpen, 
  BarChart3, 
  FileText, 
  Puzzle, 
  Building2, 
  Users, 
  Phone, 
  Bell,
  ChevronLeft,
  ChevronRight,
  Layers
} from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Pods", href: "/pods", icon: Layers },
  { name: "Projects", href: "/projects", icon: FolderOpen, count: "3/5" },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Reports", href: "/reports", icon: FileText, badge: "New" },
  // { name: "Extensions", href: "/extensions", icon: Puzzle },
  // { name: "Companies", href: "/companies", icon: Building2, count: "17" },
  { name: "People", href: "/people", icon: Users, count: "164" },
];

const bottomNavigation = [
  { name: "Contact", href: "/help", icon: Phone },
  { name: "Notifications", href: "/notifications", icon: Bell, count: "3" },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={cn(
      "flex flex-col h-screen bg-white border-r border-gray-200 transition-all duration-300",
      collapsed ? "w-16" : "w-64"
    )}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        {!collapsed && (
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gray-900 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">SC</span>
            </div>
            <span className="font-semibold text-gray-900">Sonu Chandra</span>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded-md hover:bg-gray-100 transition-colors"
        >
          {collapsed ? (
            <ChevronRight className="w-4 h-4 text-gray-600" />
          ) : (
            <ChevronLeft className="w-4 h-4 text-gray-600" />
          )}
        </button>
      </div>

      {/* Search */}
      {!collapsed && (
        <div className="p-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-3 pr-10 py-2 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <div className="absolute inset-y-0 right-0 flex items-center pr-3">
              <kbd className="px-2 py-1 bg-gray-100 border border-gray-200 rounded text-xs text-gray-600">⌘F</kbd>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 px-2 py-4">
        <ul className="space-y-1">
          {navigation.map((item) => (
            <li key={item.name}>
              <NavLink
                to={item.href}
                className={({ isActive }) =>
                  cn(
                    "flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors",
                    isActive
                      ? "bg-blue-50 text-blue-700"
                      : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                  )
                }
              >
                <item.icon className="w-5 h-5 mr-3 flex-shrink-0" />
                {!collapsed && (
                  <>
                    <span className="flex-1">{item.name}</span>
                    {item.count && (
                      <span className="text-xs text-gray-500">{item.count}</span>
                    )}
                    {item.badge && (
                      <span className="px-2 py-0.5 bg-green-100 text-green-800 text-xs rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Bottom Navigation */}
      <div className="border-t border-gray-200 p-2">
        <ul className="space-y-1">
          {bottomNavigation.map((item) => (
            <li key={item.name}>
              <NavLink
                to={item.href}
                className="flex items-center px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors"
              >
                <item.icon className="w-5 h-5 mr-3 flex-shrink-0" />
                {!collapsed && (
                  <>
                    <span className="flex-1">{item.name}</span>
                    {item.count && (
                      <span className="px-2 py-0.5 bg-red-100 text-red-800 text-xs rounded-full">
                        {item.count}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* User Profile */}
        {/* {!collapsed && (
          <div className="mt-4 p-3 bg-gray-50 rounded-md">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center">
                <span className="text-white font-medium text-sm">EC</span>
              </div>
              <div className="ml-3 flex-1">
                <p className="text-sm font-medium text-gray-900">Ember Crest</p>
              </div>
            </div>
            <div className="mt-3">
              <div className="text-xs text-gray-600 mb-1">Starter set overview</div>
              <div className="text-xs text-gray-500">3 of 5 projects created</div>
              <div className="mt-2">
                <div className="flex items-center text-xs text-gray-600">
                  <span>Get full access</span>
                  <span className="ml-1">🚀</span>
                </div>
              </div>
            </div>
          </div>
        )} */}
      </div>
    </div>
  );
}
