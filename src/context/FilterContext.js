import { createContext, useContext } from "react";

// Step 1: Create a context
const filterInitialState = {
    productList: [],
    onlyInStock: false,
    bestSellerOnly: false,
    sortBy: null,
    ratings: null,
}

// Step 2: Create a provider
const FilterContext = createContext(filterInitialState);

export const FilterProvider = ({children}) => {
    const value = {
        productList: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    }
    return (
        <FilterContext.Provider value={value}>
            {children}
        </FilterContext.Provider>
    )
}

export const useFilter = () => {
    const conext =  useContext(FilterContext);
    return conext;
}