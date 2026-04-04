import Hero from "./dashboard/Hero";
import Sidebar from "./dashboard/Sidebar";

export default function Home() {
  return (
    <div className="flex">
    <Sidebar/>
    <Hero />
    </div>
  );
}
