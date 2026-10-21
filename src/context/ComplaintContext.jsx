import { createContext , useState } from "react";

const ComplaintContext = createContext();

export function ComplaintProvider({children}){

    const [complaints, setComplaints] = useState(() => {
            return JSON.parse(localStorage.getItem("complaints")) || [];

            });

    return(
        <ComplaintContext.Provider value = {{complaints, setComplaints}}>
            {children}
        </ComplaintContext.Provider>
    );
}

export default ComplaintContext;