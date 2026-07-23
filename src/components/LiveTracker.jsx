import { useState, useEffect } from 'react';
import { Phone, MessageCircle, MapPin, CheckCircle2, Circle } from 'lucide-react';

const LiveTracker = ({ onComplete }) => {
  const [step, setStep] = useState(0);

  // Simulate progress
  useEffect(() => {
    if (step < 4) {
      const timer = setTimeout(() => {
        setStep(prev => prev + 1);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  const steps = [
    "Searching for Nearby Helpers...",
    "Helper Assigned",
    "Arrived at Pickup Block",
    "Move in Progress",
    "Move Completed"
  ];

  return (
    <div className="flex-1 flex flex-col bg-gray-50 pb-[env(safe-area-inset-bottom)]">
      {/* Mock Map View */}
      <div className="h-48 bg-blue-100 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: 'radial-gradient(circle at center, #60A5FA 1px, transparent 1px)',
          backgroundSize: '20px 20px'
        }}></div>
        <div className="z-10 flex flex-col items-center">
          <MapPin className="w-10 h-10 text-hostelshift-crimson animate-bounce" />
          <span className="text-sm font-bold text-gray-700 mt-2">Live GPS Tracking</span>
        </div>
      </div>

      <div className="px-4 py-4 space-y-4 -mt-4 relative z-20">
        {/* OTP Card */}
        {step >= 1 && step < 4 && (
          <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm text-center">
            <p className="text-sm text-gray-500 mb-2">Share PIN with Helper upon arrival</p>
            <div className="flex justify-center gap-3 text-2xl font-bold tracking-widest text-gray-900">
              <span className="bg-gray-100 px-3 py-1 rounded">4</span>
              <span className="bg-gray-100 px-3 py-1 rounded">2</span>
              <span className="bg-gray-100 px-3 py-1 rounded">9</span>
              <span className="bg-gray-100 px-3 py-1 rounded">1</span>
            </div>
          </div>
        )}

        {/* Stepper */}
        <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm space-y-4">
          {steps.map((label, index) => (
            <div key={index} className="relative">
              <div className="flex items-start gap-3">
                <div className="mt-0.5">
                  {index <= step ? (
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                  ) : (
                    <Circle className="w-5 h-5 text-gray-300" />
                  )}
                </div>
                <div className="flex-1">
                  <p className={`font-medium ${index <= step ? 'text-gray-900' : 'text-gray-400'}`}>
                    {label}
                  </p>
                  
                  {/* Helper Details Card shown when assigned */}
                  {index === 1 && step >= 1 && (
                    <div className="mt-3 p-3 rounded-lg border border-gray-100 bg-gray-50 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gray-300 overflow-hidden flex items-center justify-center text-xl">
                          🧑
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900 text-sm">Ramesh Kumar</p>
                          <p className="text-xs text-gray-500">⭐ 4.8 (120 moves)</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button className="p-2 rounded-full bg-white border border-gray-200 shadow-sm">
                          <Phone className="w-4 h-4 text-green-600" />
                        </button>
                        <button className="p-2 rounded-full bg-white border border-gray-200 shadow-sm">
                          <MessageCircle className="w-4 h-4 text-blue-600" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              {/* Connecting line */}
              {index < steps.length - 1 && (
                <div className={`absolute left-2.5 top-6 bottom-[-16px] w-0.5 ${
                  index < step ? 'bg-green-500' : 'bg-gray-200'
                }`}></div>
              )}
            </div>
          ))}
        </div>

        {step === 4 && (
          <button
            onClick={onComplete}
            className="w-full py-4 rounded-xl bg-hostelshift-crimson text-white font-bold shadow-lg"
          >
            View Receipt
          </button>
        )}
      </div>
    </div>
  );
};

export default LiveTracker;
