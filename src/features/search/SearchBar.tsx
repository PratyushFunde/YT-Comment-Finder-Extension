import { useAppStore } from "../../store/useAppStore";

const SearchBar = () => {
  const query = useAppStore((state) => state.query);
  const setQuery = useAppStore((state) => state.setQuery);

  const startScan = useAppStore((state) => state.startScan);
  // const pauseScan = useAppStore((state) => state.pauseScan);
  const stopScan = useAppStore((state) => state.stopScan);

  // const findAnswers = useAppStore((state) => state.findAnswers);
  const isScanning = useAppStore((state) => state.isScanning);

  return (
    <div className="p-3 border-b border-(--border) space-y-3">

      {/* Input */}
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search comments..."
        className="w-full px-3 py-2 text-sm rounded-lg 
                   bg-(--card) text-(--text-primary) 
                   border border-(--border) 
                   placeholder:text-(--text-secondary)
                   focus:outline-none focus:ring-2 focus:ring-(--primary)
                   shadow-sm"
      />

      {/* Buttons */}
      <div className="flex gap-2">

        {/* Start / Resume */}
        <button
          onClick={startScan}
          className="flex-1 py-2 rounded-lg text-sm font-medium
               bg-(--primary) text-white
               hover:bg-(--primary-hover) 
               transition active:scale-95 shadow-sm"
        >
          {isScanning ? "Scanning..." : "Start"}
        </button>

        {/* Pause */}
        {/* <button
          onClick={pauseScan}
          className="flex-1 py-2 rounded-lg text-sm font-medium
               bg-yellow-500 text-white
               hover:bg-yellow-600
               transition active:scale-95 shadow-sm"
        >
          Pause
        </button> */}

        {/* Stop */}
        <button
          onClick={stopScan}
          className="flex-1 py-2 rounded-lg text-sm font-medium
               bg-red-500 text-white
               hover:bg-red-600
               transition active:scale-95 shadow-sm"
        >
          Stop
        </button>

        {/* Find Answers */}
        {/* <button
          onClick={findAnswers}
          className="flex-1 py-2 rounded-lg text-sm font-medium
               bg-(--accent) text-white 
               hover:bg-(--accent-hover) 
               transition active:scale-95 shadow-sm"
        >
          Find
        </button> */}

      </div>
    </div>
  );
};

export default SearchBar;