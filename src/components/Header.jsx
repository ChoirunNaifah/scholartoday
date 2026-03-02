const Header = () => (
  <header className="bg-white border-b border-gray-100 py-5 sticky top-0 z-50 shadow-sm">
    <div className="container mx-auto px-4 md:px-8 flex justify-between items-center max-w-7xl">
      <h1 className="text-3xl font-poppins font-black text-navy-dark tracking-tighter">
        Scholar<span className="text-maroon-primary">Today</span>
      </h1>
      <div className="hidden md:block text-gray-400 text-xs font-bold tracking-widest uppercase">
        Choirun Naifah | Selection Project
      </div>
    </div>
  </header>
);

export default Header;