const HelperQuantityPicker = ({ selectedCount, onChange }) => (
  <div className="px-4 py-2">
    <h2 className="text-lg font-bold text-gray-900 mb-3">How many helpers do you need?</h2>
    <div className="flex gap-3">
      {[1, 2].map((count) => (
        <button
          key={count}
          onClick={() => onChange(count)}
          className={`flex-1 rounded-xl p-4 border-2 transition-all duration-200 text-left ${
            selectedCount === count
              ? 'border-hostelshift-crimson bg-red-50'
              : 'border-gray-200 bg-white hover:border-gray-300'
          }`}
        >
          <div className="text-3xl mb-2">{count === 1 ? '🧑' : '🧑🤝🧑'}</div>
          <p className="font-semibold text-gray-900">{count} Helper{count > 1 ? 's' : ''}</p>
          <p className="text-xs text-gray-500 mt-1">{count === 1 ? 'Standard Move' : 'Heavy Move'}</p>
        </button>
      ))}
    </div>
  </div>
);

export default HelperQuantityPicker;
