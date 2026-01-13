import React from 'react';
import { Home, Calendar, Layout, DollarSign, Users, Sparkles, BarChart2, Settings } from 'lucide-react';

const Sidebar = () => {
    const menuItems = [
        { icon: Home, label: 'Home', active: true },
        { icon: Calendar, label: 'My Events' },
        { icon: Layout, label: 'Task Board' },
        { icon: DollarSign, label: 'Budget Tracker' },
        { icon: Users, label: 'Team' },
        { icon: Sparkles, label: 'AI Recommendations' }, // Your project's special feature
        { icon: BarChart2, label: 'Analytics' },
        { icon: Settings, label: 'Settings' },
    ];

    return (
        <div className="w-64 bg-white h-screen border-r border-gray-100 fixed left-0 top-0 p-6 flex flex-col">
            {/* Logo Area */}
            <div className="text-2xl font-bold text-indigo-600 mb-10 px-2">
                EventLK
            </div>

            {/* Navigation Menu */}
            <nav className="space-y-2">
                {menuItems.map((item) => (
                    <div
                        key={item.label}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-colors ${item.active
                                ? 'bg-indigo-50 text-indigo-600 font-medium'
                                : 'text-gray-500 hover:bg-gray-50'
                            }`}
                    >
                        <item.icon size={20} />
                        <span>{item.label}</span>
                    </div>
                ))}
            </nav>
        </div>
    );
};

export default Sidebar;