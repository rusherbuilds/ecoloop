import React from "react";
import { createRoot } from "react-dom/client";
import Demo from "./Demo";
document.documentElement.lang = "ar";
document.documentElement.dir = "rtl";
createRoot(document.getElementById("root")!).render(<React.StrictMode><Demo/></React.StrictMode>);
