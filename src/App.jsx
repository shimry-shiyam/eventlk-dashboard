import React from 'react';
import Sidebar from './Sidebar';
import HeroCard from './HeroCard';
import { Search, Bell, Plus } from 'lucide-react';
import StatCard from './StatCard';
import { Users, DollarSign, CheckSquare, Clock } from 'lucide-react';

function App() {
  return (
    <div className="flex min-h-screen bg-[#F8F9FC]">
      {/* 1. Sidebar */}
      <Sidebar />

      {/* 2. Main Content Area */}
      <div className="flex-1 ml-64">

        {/* Header */}
        <header className="flex justify-between items-center p-8 bg-white border-b border-gray-100 sticky top-0 z-10">
          {/* Search Bar */}
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search events, tasks, or team members..."
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-indigo-500 text-sm"
            />
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-6">
            <button className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition shadow-sm shadow-indigo-200">
              <Plus size={18} />
              <span className="text-sm font-medium">Create New Event</span>
            </button>
            <div className="relative">
              <Bell size={22} className="text-gray-600 cursor-pointer" />
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border border-white"></div>
            </div>
            <div className="flex items-center gap-3 pl-6 border-l border-gray-200">
              <div className="text-right hidden md:block">
                <div className="text-sm font-semibold text-gray-800">Shimry Shiyam</div>
                <div className="text-xs text-gray-500">Front-end Developer</div>
              </div>
              <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold border-2 border-white shadow-sm">
                SS
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="p-8">
          <HeroCard />
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

            {/* Card 1: Total Attendees */}
            <StatCard
              icon={Users}
              label="Total Attendees"
              value="1,248"
              subtext={<span className="text-green-500 font-semibold">+12.5% from last month</span>}
              iconColor="bg-blue-50 text-blue-600"
            />

            {/* Card 2: Budget Status */}
            <StatCard
              icon={DollarSign}
              label="Budget Status"
              value="$45,200"
              subtext="of $60,000"
              progress={75} // This triggers the progress bar logic
              iconColor="bg-green-50 text-green-600"
            />

            {/* Card 3: Pending Tasks */}
            <StatCard
              icon={CheckSquare}
              label="Pending Tasks"
              value="8"
              subtext="High Priority"
              iconColor="bg-orange-50 text-orange-600"
            />

            {/* Card 4: Days Until Next Event */}
            <StatCard
              icon={Clock}
              label="Days Until Next Event"
              value="12"
              subtext="Annual Tech Summit"
              iconColor="bg-indigo-50 text-indigo-600"
            />
          </div>

          {/* Bottom Stats Grid (Simple placeholder for now) */}
          <div className="grid grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm h-40 flex items-center justify-center text-gray-400">
                Stat Card {item}
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;