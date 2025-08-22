import { createContext, useContext, useState, useCallback } from "react";

const FlashContext = createContext(null);

export function FlashProvider({ children }) {
  const [flash, setFlash] = useState(null);

  const show = useCallback((type, text, ms = 3500) => {
    setFlash({ type, text });
    if (ms > 0) {
      setTimeout(() => setFlash(null), ms);
    }
  }, []);

  const value = {
    success: (text, ms) => show("success", text, ms),
    error: (text, ms) => show("error", text, ms),
  };

  return (
    <FlashContext.Provider value={value}>
      {children}
      {flash && (
        <div className="fixed right-4 top-4 z-50">
          <div
            className={`px-4 py-2 rounded shadow-md text-sm ${
              flash.type === "success"
                ? "bg-green-50 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {flash.text}
          </div>
        </div>
      )}
    </FlashContext.Provider>
  );
}

export function useFlash() {
  const ctx = useContext(FlashContext);
  if (!ctx) throw new Error("useFlash must be used within FlashProvider");
  return ctx;
}

export default FlashContext;
