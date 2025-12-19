import { createContext, useContext, useState } from "react";

const SearchContext = createContext(null);

export const SearchContextProvider = ({ children }) => {
  const [searchRecord, setSearchRecord] = useState("");

  return (
    <SearchContext.Provider value={{ searchRecord, setSearchRecord }}>
      {children}
    </SearchContext.Provider>
  );
};

export const useSearch = () => {
  return useContext(SearchContext);
};
