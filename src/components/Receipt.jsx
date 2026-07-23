import { Download, CheckCircle2 } from 'lucide-react';

const Receipt = ({ helperFee, baseFee, onNewBooking }) => {
  const total = helperFee + baseFee;

  return (
    <div className="flex-1 flex flex-col bg-gray-50 pb-[env(safe-area-inset-bottom)] px-4 py-6">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        {/* Receipt Header */}
        <div className="bg-gray-900 text-white p-6 text-center">
          <CheckCircle2 className="w-12 h-12 text-green-400 mx-auto mb-3" />
          <h2 className="text-2xl font-bold">Move Completed</h2>
          <p className="text-gray-400 text-sm mt-1">Thapar University - Main Campus</p>
        </div>

        {/* Receipt Body */}
        <div className="p-6 space-y-4">
          <div className="border-b border-dashed border-gray-200 pb-4 space-y-3">
            <div className="flex justify-between text-gray-600">
              <span>Helper Labor Fee</span>
              <span className="font-medium text-gray-900">${helperFee.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>HostelShift Platform Fee</span>
              <span className="font-medium text-gray-900">${baseFee.toFixed(2)}</span>
            </div>
          </div>
          
          <div className="flex justify-between pt-2">
            <span className="font-bold text-xl text-gray-900">Total Paid</span>
            <span className="font-bold text-xl text-gray-900">${total.toFixed(2)}</span>
          </div>

          <div className="bg-green-50 border border-green-100 rounded-lg p-3 mt-4 flex items-start gap-2">
            <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
            <p className="text-sm text-green-800">
              <strong>100%</strong> of the Helper Fee (${helperFee.toFixed(2)}) went directly to Ramesh Kumar.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8 space-y-3">
        <button className="w-full py-4 rounded-xl border-2 border-gray-200 bg-white font-bold text-gray-700 flex items-center justify-center gap-2 active:bg-gray-50">
          <Download className="w-5 h-5" /> Download Invoice (PDF)
        </button>
        <button 
          onClick={onNewBooking}
          className="w-full py-4 rounded-xl bg-hostelshift-crimson font-bold text-white shadow-lg active:scale-[0.98] transition-transform"
        >
          Book Another Move
        </button>
      </div>
    </div>
  );
};

export default Receipt;
