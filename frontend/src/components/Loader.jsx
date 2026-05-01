function Loader() {
  return (
    <div className="flex flex-col items-center gap-4 mt-16 animate-fade-in">
      <div className="spinner" />
      <p className="text-sm text-gray-500 font-medium">Analyzing market data...</p>
    </div>
  );
}

export default Loader;
