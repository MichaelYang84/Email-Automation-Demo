import React, { useState } from "react";
import Header from "./components/Header";
import Body from "./components/Body";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

function App() {
  const [template, setTemplate] = useState([]);

  const addModule = (module) => setTemplate([...template, module]);

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Email Template Builder</h1>
      <button onClick={() => addModule("<Header/>")}>Add Header</button>
      <button onClick={() => addModule("<Body/>")}>Add Body</button>
      <button onClick={() => addModule("<CTA/>")}>Add CTA</button>
      <button onClick={() => addModule("<Footer/>")}>Add Footer</button>
      <div className="mt-4 border p-2">
        <pre>{template.join("\n")}</pre>
      </div>
    </div>
  );
}

export default App;
