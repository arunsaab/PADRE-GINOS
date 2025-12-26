
import { createRoot } from "react-dom/client";
import Pizza from "./Pizza";

const App = () => {
  return (
    <div>
      <h1>Padre Ginos - Order Now</h1>
      <Pizza name="Peporoni" description = "pep, cheese, n stuff"/>
      <Pizza name="Hawaiian" description = "pep, cheese, n stuff"/>
      <Pizza name="Americano" description = "pep, cheese, n stuff"/>
      <Pizza name="Margritha" description = "pep, cheese, n stuff"/>
    </div>
  )
};

const container = document.getElementById("root");
const root = createRoot(container);
root.render(<App/>);
