const TransparentFareBreakdownSheet = ({ helperFee, baseFee }) => (
  <div className="mx-4 mt-6 rounded-xl bg-gray-50 p-4 border border-gray-200">
    <div className="space-y-2 mb-3">
      <div className="flex justify-between text-sm text-gray-600">
        <span>Helper Fee <span className="text-xs text-green-700 bg-green-100 px-1.5 py-0.5 rounded ml-1 font-medium">(100% to Helper)</span></span>
        <span className="font-medium">${helperFee.toFixed(2)}</span>
      </div>
      <div className="flex justify-between text-sm text-gray-600">
        <span>Platform Base Fee</span>
        <span className="font-medium">${baseFee.toFixed(2)}</span>
      </div>
    </div>
    <div className="flex justify-between border-t border-gray-200 pt-3">
      <span className="font-bold text-gray-900 text-lg">Total</span>
      <span className="font-bold text-gray-900 text-lg">${(helperFee + baseFee).toFixed(2)}</span>
    </div>
  </div>
);

export default TransparentFareBreakdownSheet;
