import React, { createContext, useState } from 'react';

export const AIContext = createContext();

export const AIContextProvider = ({ children }) => {
    const [aiState, setAiState] = useState({
        isProcessing: false,
        lastGenerated: null
    });

    return (
        <AIContext.Provider value={{ aiState, setAiState }}>
            {children}
        </AIContext.Provider>
    );
};