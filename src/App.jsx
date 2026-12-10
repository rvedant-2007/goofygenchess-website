import { Hero } from "./comps/Hero";
import { About } from "./comps/About";

function App() {
    return (
        <main className="min-h-screen w-full p-0 m-0 relative bg-hero-bg-second">
            <Hero />
            <About />
        </main>
    );
}

export default App;
