import { ArrowRight } from 'lucide-react';

const StickyBottomActionBar = ({ onClick, total }) => (
  <div className="fixed bottom-0 left-0 right-0 border-t border-gray-200 bg-white px-4 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] shadow-[0_-4px_10px_-1px_rgba(0,0,0,0.05)] z-40">
    <button
      onClick={onClick}
      className="flex w-full items-center justify-between rounded-xl bg-hostelshift-crimson px-4 py-4 font-bold text-white shadow-lg shadow-red-200 active:scale-[0.98] transition-transform"
    >
      <span className="text-lg">Pay ${total.toFixed(2)}</span>
      <span className="flex items-center gap-2">
        Select Date & Book <ArrowRight className="w-5 h-5" />
      </span>
    </button>
  </div>
);

export default StickyBottomActionBar;
