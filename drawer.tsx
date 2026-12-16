import { createContext, useContext } from 'react';
export const DrawerContext = createContext(() => {});
export const useOpenDrawer = () => useContext(DrawerContext);
