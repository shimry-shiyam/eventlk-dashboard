import React from 'react';

const StatCard = ({ icon: Icon, label, value, subtext, iconColor, progress }) => {
    return (
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between h-44 transition hover:shadow-md">

            {/* Top Section: Icon and Label */}
            <div>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${iconColor}`}>
                    <Icon size={24} />
                </div>
                <h3 className="text-gray-500 text-sm font-medium">{label}</h3>
            </div>

            {/* Bottom Section: Value and Extras */}
            <div>
                <p className="text-3xl font-bold text-gray-800 mb-2">{value}</p>

                {/* If there is a progress bar (like Budget), show it */}
                {progress ? (
                    <div className="w-full">
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-green-500"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                        <p className="text-xs text-gray-400 mt-2">{subtext}</p>
                    </div>
                ) : (
                    /* Otherwise, just show the subtext (like "+12.5%") */
                    <p className="text-sm text-gray-500 font-medium">
                        {subtext}
                    </p>
                )}
            </div>
        </div>
    );
};

export default StatCard;