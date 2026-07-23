const LocationSelectorCard = ({ pickup, dropoff, onSelect }) => (
  <div className="mx-4 my-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
    <div className="flex items-start gap-3">
      <div className="mt-1 flex flex-col items-center gap-1">
        <div className="h-3 w-3 rounded-full bg-green-500" />
        <div className="h-8 w-0.5 bg-gray-200" />
        <div className="h-3 w-3 rounded-full bg-hostelshift-crimson" />
      </div>
      <div className="flex-1 space-y-4">
        <div className="border-b border-gray-100 pb-2 cursor-pointer active:bg-gray-50" onClick={() => onSelect('pickup')}>
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Pickup</p>
          <p className="text-gray-900 font-medium mt-1">{pickup || 'Select Hostel Block'}</p>
        </div>
        <div className="cursor-pointer active:bg-gray-50" onClick={() => onSelect('dropoff')}>
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Drop-off</p>
          <p className="text-gray-900 font-medium mt-1">{dropoff || 'Select Hostel Block'}</p>
        </div>
      </div>
    </div>
  </div>
);

export default LocationSelectorCard;
