import { useState } from 'react';
import CampusHeader from './components/CampusHeader';
import LocationSelectorCard from './components/LocationSelectorCard';
import HelperQuantityPicker from './components/HelperQuantityPicker';
import TransparentFareBreakdownSheet from './components/TransparentFareBreakdownSheet';
import StickyBottomActionBar from './components/StickyBottomActionBar';
import LiveTracker from './components/LiveTracker';
import Receipt from './components/Receipt';

function App() {
  const [appState, setAppState] = useState('BOOKING'); // BOOKING, TRACKING, RECEIPT
  
  // Booking State
  const [pickup, setPickup] = useState('Hostel Block A');
  const [dropoff, setDropoff] = useState('Hostel Block B');
  const [helperCount, setHelperCount] = useState(1);

  // Pricing State
  const BASE_HELPER_RATE = 10.00;
  const PLATFORM_FEE_PER_HELPER = 1.50;

  const helperFee = helperCount * BASE_HELPER_RATE;
  const baseFee = helperCount * PLATFORM_FEE_PER_HELPER;
  const totalAmount = helperFee + baseFee;

  const handleBooking = () => {
    setAppState('TRACKING');
  };

  const handleMoveComplete = () => {
    setAppState('RECEIPT');
  };

  const handleNewBooking = () => {
    setHelperCount(1);
    setAppState('BOOKING');
  };

  return (
    <div className="min-h-screen flex flex-col font-sans max-w-md mx-auto bg-gray-50 shadow-xl border-x border-gray-100 relative">
      <CampusHeader campusName="Thapar University - Main Campus" />
      
      {appState === 'BOOKING' && (
        <div className="flex-1 flex flex-col pb-24">
          <HelperQuantityPicker 
            selectedCount={helperCount} 
            onChange={setHelperCount} 
          />
          
          <LocationSelectorCard 
            pickup={pickup} 
            dropoff={dropoff} 
            onSelect={(type) => {
              // Mock location selection
              if (type === 'pickup') {
                const newLoc = prompt("Enter Pickup Block", pickup);
                if (newLoc) setPickup(newLoc);
              } else {
                const newLoc = prompt("Enter Drop-off Block", dropoff);
                if (newLoc) setDropoff(newLoc);
              }
            }} 
          />
          
          <TransparentFareBreakdownSheet 
            helperFee={helperFee} 
            baseFee={baseFee} 
          />
          
          <StickyBottomActionBar 
            total={totalAmount} 
            onClick={handleBooking} 
          />
        </div>
      )}

      {appState === 'TRACKING' && (
        <LiveTracker onComplete={handleMoveComplete} />
      )}

      {appState === 'RECEIPT' && (
        <Receipt 
          helperFee={helperFee} 
          baseFee={baseFee} 
          onNewBooking={handleNewBooking} 
        />
      )}
    </div>
  );
}

export default App;
