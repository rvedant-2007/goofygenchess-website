import { Hero } from "./comps/Hero";
import { About } from "./comps/About";
import { Load } from "./comps/Load";
import { Archive } from "./comps/Archive";

import { useState } from "react";

function App() {
    const [load, setLoad] = useState(false);

    return (
        <main className="min-h-screen w-full p-0 m-0 relative bg-hero-bg-second">
            {!load && <Load onComplete={() => setLoad(true)} />}
            <Hero />
            <About />
            <Archive />
        </main>
    );
}

export default App;
