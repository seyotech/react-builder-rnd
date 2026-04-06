import React, { createContext } from 'react';

export const EditorContext = createContext();

export const EditorContextProvider = ({ children, value }) => {
    return (
        <EditorContext.Provider value={value}>
            {children}
        </EditorContext.Provider>
    );
};