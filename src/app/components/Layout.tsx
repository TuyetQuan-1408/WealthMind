import { Outlet, Link, useLocation } from 'react-router';
import {
  LayoutDashboard,
  Receipt,
  Target,
  Bell,
  Sparkles,
  User,
  LogOut,
  Building,
  DollarSign,
  Settings as SettingsIcon,
} from 'lucide-react';
import { cn } from './ui/utils';
import { useIsMobile } from './ui/use-mobile';
import { mockAlerts } from '../lib/mockData';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import FloatingChat from './FloatingChat';

const navigation = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Transactions', path: '/transactions', icon: Receipt },
  { name: 'Goals', path: '/goals', icon: Target },
  { name: 'Alerts', path: '/alerts', icon: Bell },
  { name: 'Advisor', path: '/advisor', icon: Sparkles },
];

const desktopNavigation = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Transactions', path: '/transactions', icon: Receipt },
  { name: 'Goals', path: '/goals', icon: Target },
  { name: 'Advisor', path: '/advisor', icon: Sparkles },
];

export default function Layout() {
  const location = useLocation();
  const isMobile = useIsMobile();
  const unreadCount = mockAlerts.filter((a) => !a.isRead).length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Desktop Sidebar */}
      {!isMobile && (
        <aside className="fixed left-0 top-0 h-screen w-64 border-r bg-white flex flex-col">
          <div className="flex h-16 items-center px-6">
            <h1 className="text-xl font-semibold text-blue-600">WealthMind</h1>
          </div>
          <nav className="space-y-1 px-3 flex-1">
            {desktopNavigation.map((item) => {
              const isActive =
                location.pathname === item.path ||
                (item.path !== '/' && location.pathname.startsWith(item.path));
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2 rounded-lg transition-colors relative',
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-700 hover:bg-blue-50'
                  )}
                >
                  <item.icon className="size-5" />
                  <span>{item.name}</span>
                  {item.name === 'Alerts' && unreadCount > 0 && (
                    <span className="ml-auto size-5 flex items-center justify-center rounded-full bg-red-500 text-xs text-white">
                      {unreadCount}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
          
          {/* User Avatar Menu (Desktop) */}
          <div className="border-t p-3">
            <div className="flex items-center gap-2">
              {/* Avatar Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center gap-3 w-full px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="size-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
                      JD
                    </div>
                    <div className="flex-1 text-left">
                      <div className="text-sm font-medium">John Doe</div>
                      <div className="text-xs text-gray-500">john@example.com</div>
                    </div>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link to="/profile/account" className="cursor-pointer">
                      <User className="size-4 mr-2" />
                      My Account
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/connect-bank" className="cursor-pointer">
                      <Building className="size-4 mr-2" />
                      Connected Banks
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/profile/financial" className="cursor-pointer">
                      <DollarSign className="size-4 mr-2" />
                      Financial Profile
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/profile/baseline" className="cursor-pointer">
                      <SettingsIcon className="size-4 mr-2" />
                      Baseline Preferences
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/profile/alert-settings" className="cursor-pointer">
                      <Bell className="size-4 mr-2" />
                      Alert Settings
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-red-600 cursor-pointer">
                    <LogOut className="size-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Notifications Popup */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors">
                    <Bell className="size-5 text-gray-700" />
                    {unreadCount > 0 && (
                      <span className="absolute top-0 right-0 size-4 flex items-center justify-center rounded-full bg-red-500 text-[10px] text-white">
                        {unreadCount}
                      </span>
                    )}
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-80">
                  <DropdownMenuLabel className="flex items-center justify-between">
                    <span>Notifications</span>
                    <div className="flex items-center gap-2">
                      {unreadCount > 0 && (
                        <button className="text-xs text-blue-600 hover:underline font-normal">
                          Mark all read
                        </button>
                      )}
                      <Link to="/alerts" className="text-xs text-blue-600 hover:underline font-normal">
                        View all
                      </Link>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <div className="max-h-[400px] overflow-y-auto">
                    {mockAlerts.slice(0, 5).map((alert) => (
                      <DropdownMenuItem 
                        key={alert.id} 
                        className={cn(
                          "cursor-pointer p-3 flex-col items-start gap-1",
                          !alert.isRead && "bg-blue-50"
                        )}
                      >
                        <div className="flex items-start gap-2 w-full">
                          <div className={cn(
                            "size-2 rounded-full mt-1.5 flex-shrink-0",
                            alert.severity === 'critical' && 'bg-red-500',
                            alert.severity === 'warning' && 'bg-yellow-500',
                            alert.severity === 'info' && 'bg-blue-500'
                          )} />
                          <div className="flex-1 min-w-0">
                            <div className={cn(
                              "text-sm",
                              !alert.isRead && "font-semibold"
                            )}>
                              {alert.title}
                            </div>
                            <div className="text-xs text-gray-500 line-clamp-2">
                              {alert.message}
                            </div>
                            <div className="text-xs text-gray-400 mt-1">
                              {alert.date}
                            </div>
                          </div>
                          {!alert.isRead && (
                            <div className="size-2 rounded-full bg-blue-600 flex-shrink-0 mt-1.5" />
                          )}
                        </div>
                      </DropdownMenuItem>
                    ))}
                  </div>
                  {mockAlerts.length === 0 && (
                    <div className="p-8 text-center text-gray-500 text-sm">
                      No notifications
                    </div>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </aside>
      )}

      {/* Main Content */}
      <main
        className={cn(
          'min-h-screen',
          isMobile ? 'pb-20' : 'ml-64',
          'bg-gray-50'
        )}
      >
        {/* Mobile Header with Avatar */}
        {isMobile && (
          <div className="sticky top-0 z-10 bg-white border-b px-4 py-3 flex items-center justify-between">
            <h1 className="text-lg font-semibold text-blue-600">WealthMind</h1>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="size-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold relative">
                  JD
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 size-5 flex items-center justify-center rounded-full bg-red-500 text-xs text-white">
                      {unreadCount}
                    </span>
                  )}
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div>John Doe</div>
                  <div className="text-xs font-normal text-gray-500">john@example.com</div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link to="/alerts" className="cursor-pointer">
                    <Bell className="size-4 mr-2" />
                    Alerts
                    {unreadCount > 0 && (
                      <span className="ml-auto size-5 flex items-center justify-center rounded-full bg-red-500 text-xs text-white">
                        {unreadCount}
                      </span>
                    )}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link to="/profile/account" className="cursor-pointer">
                    <User className="size-4 mr-2" />
                    My Account
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/connect-bank" className="cursor-pointer">
                    <Building className="size-4 mr-2" />
                    Connected Banks
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/profile/financial" className="cursor-pointer">
                    <DollarSign className="size-4 mr-2" />
                    Financial Profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/profile/baseline" className="cursor-pointer">
                    <SettingsIcon className="size-4 mr-2" />
                    Baseline Preferences
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/profile/alert-settings" className="cursor-pointer">
                    <Bell className="size-4 mr-2" />
                    Alert Settings
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-red-600 cursor-pointer">
                  <LogOut className="size-4 mr-2" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )}
        
        <Outlet />
        <FloatingChat />
      </main>

      {/* Mobile Bottom Navigation */}
      {isMobile && (
        <nav className="fixed bottom-0 left-0 right-0 border-t bg-white">
          <div className="flex justify-around items-center h-16">
            {navigation.map((item) => {
              const isActive =
                location.pathname === item.path ||
                (item.path !== '/' && location.pathname.startsWith(item.path));
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    'flex flex-col items-center justify-center gap-1 px-3 py-2 relative',
                    isActive ? 'text-blue-600' : 'text-gray-600'
                  )}
                >
                  <item.icon className="size-5" />
                  <span className="text-xs">{item.name}</span>
                  {item.name === 'Alerts' && unreadCount > 0 && (
                    <span className="absolute top-1 right-2 size-4 flex items-center justify-center rounded-full bg-red-500 text-[10px] text-white">
                      {unreadCount}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
}