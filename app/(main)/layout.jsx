import React from "react";

const MainLayout = ({ children }) => {
  return (
    <div className="min-h-[calc(100dvh-64px)] sm:min-h-[calc(100dvh-70px)] w-full pt-5 sm:pt-8 pb-10 sm:pb-16 px-3 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50/80 via-white to-slate-50/60">
      <div className="max-w-7xl mx-auto w-full min-w-0">{children}</div>
    </div>
  );
};

export default MainLayout;
