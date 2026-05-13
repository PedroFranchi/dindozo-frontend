import React, { createContext, useState, useContext } from 'react';

interface TopbarContextElements {
    title: string;
    setTitle: (title: string) => void;
    actions?: React.ReactNode;
    setActions: (actions?: React.ReactNode) => void;
    
}

const TopbarContext = createContext<TopbarContextElements | undefined>(undefined);

interface TopbarProviderProps {
    children: React.ReactNode;


}

export const TopbarProvider = ({ children }: TopbarProviderProps) => {
    const [title, setTitle] = useState<string>('')
    const [actions, setActions] = useState<React.ReactNode>(null)

    return (
        <TopbarContext.Provider value={{ title, setTitle, actions, setActions }}>
            {children}
        </TopbarContext.Provider>
    );
};

export const useTopbar = () => {
    const context = useContext(TopbarContext);
    if (context === undefined) {
        throw new Error('useTopbar must be used within a TopbarProvider');
    }
    return context;
};