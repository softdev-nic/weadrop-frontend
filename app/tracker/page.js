import React from 'react';
import TrackProgress from '../components/TrackProgress';

const TrackerPage = () => {
  const progressItems = [
    { icon: '📝', title: 'Order placed', subtitle: 'Confirmed' },
    { icon: '🔍', title: 'Picked up', subtitle: 'By partner' },
    { icon: '🚚', title: 'In transit', subtitle: 'On the way' },
    { icon: '🎉', title: 'Delivered', subtitle: 'Enjoy!' },
  ];

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-8 p-4">
      <h1 className="text-3xl font-bold tracking-tight">Track your order</h1>
      <TrackProgress progressItems={progressItems} currentStep={0} />
    </div>
  );
};

export default TrackerPage;
