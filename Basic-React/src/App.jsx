import "./App.css";
import ProductTab from "./ProductTab.jsx";

function Title() {
  return <h1>I am the title</h1>;
}

function Description() {
  return <p>this is the description of the react application</p>;
}

function App() {
  return (
    <div className="app-shell">
      <Title />
      <Description />
      <ProductTab />
    </div>
  );
}

export default App;