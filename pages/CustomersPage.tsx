import React from 'react';

const CustomersPage: React.FC = () => {
  return (
    <main className="pt-24 pb-16 md:pt-32 md:pb-24 min-h-screen">
      <div className="container mx-auto px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
          Loved by teams that build for customers
        </h1>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-400 mb-10">
          Discover how leading companies use Enterpret to build better products.
        </p>
        <div className="text-gray-400">Customer stories coming soon.</div>
      </div>
    </main>
  );
};

export default CustomersPage;
