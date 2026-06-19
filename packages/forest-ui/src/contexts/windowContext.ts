import { createContext } from "react";

const windowContext = createContext<Window | undefined>(undefined);

export default windowContext;
