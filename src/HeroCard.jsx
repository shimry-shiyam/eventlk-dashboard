import React from 'react';
import { Calendar, MapPin, Users, DollarSign, Clock, CheckCircle, AlertCircle } from 'lucide-react';

const HeroCard = () => {
    return (
        <div className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-8 text-white shadow-lg mb-8">

            {/* Top Header Section */}
            <div className="flex justify-between items-start mb-8">
                <div>
                    <div className="flex gap-3 mb-2">
                        <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-medium">Currently Planning</span>
                        <span className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-xs font-medium border border-green-500/30">In Progress</span>
                    </div>
                    <h1 className="text-3xl font-bold mb-2">Annual Tech Summit 2025</h1>
                    <p className="text-blue-100 opacity-80 text-sm max-w-2xl">
                        Annual technology summit featuring keynote speakers, workshops, and networking sessions.
                    </p>
                </div>

                {/* Countdown Box */}
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center min-w-[100px]">
                    <div className="text-3xl font-bold">12</div>
                    <div className="text-xs text-blue-100">Days to go</div>
                </div>
            </div>

            {/* Stats Grid inside Purple Card */}
            <div className="grid grid-cols-4 gap-4 mb-6">
                {/* Date */}
                <div className="bg-white/10 rounded-xl p-4">
                    <div className="flex items-center gap-2 text-blue-200 text-xs mb-1">
                        <Calendar size={14} /> Event Date
                    </div>
                    <div className="font-semibold">December 25, 2025</div>
                </div>

                {/* Venue */}
                <div className="bg-white/10 rounded-xl p-4">
                    <div className="flex items-center gap-2 text-blue-200 text-xs mb-1">
                        <MapPin size={14} /> Venue
                    </div>
                    <div className="font-semibold">University Campus</div>
                </div>

                {/* Reg Progress */}
                <div className="bg-white/10 rounded-xl p-4">
                    <div className="flex items-center gap-2 text-blue-200 text-xs mb-1">
                        <Users size={14} /> Registrations
                    </div>
                    <div className="font-semibold mb-2">168 / 200</div>
                    <div className="h-1.5 bg-black/20 rounded-full overflow-hidden">
                        <div className="h-full bg-white w-[84%]"></div>
                    </div>
                </div>

                {/* Budget Progress */}
                <div className="bg-white/10 rounded-xl p-4">
                    <div className="flex items-center gap-2 text-blue-200 text-xs mb-1">
                        <DollarSign size={14} /> Budget Used
                    </div>
                    <div className="font-semibold mb-2">$45,200 / $60k</div>
                    <div className="h-1.5 bg-black/20 rounded-full overflow-hidden">
                        <div className="h-full bg-white w-[75%]"></div>
                    </div>
                </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
                <button className="bg-white text-indigo-600 px-6 py-2 rounded-lg font-semibold text-sm hover:bg-blue-50 transition">
                    View Full Details
                </button>
                <button className="bg-indigo-500/50 text-white border border-indigo-400/30 px-6 py-2 rounded-lg font-medium text-sm hover:bg-indigo-500/70 transition">
                    Edit Event
                </button>
            </div>
        </div>
    );
};

export default HeroCard;