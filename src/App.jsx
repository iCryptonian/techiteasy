import './App.css';
import { inventory } from "./constants/inventory";
import {jetToBeSold, itemsSold, itemsSoldd, amountBought, amountBoughtt} from "./constants/helpers";



function App() {
  console.log("Totaal verkocht:", itemsSold(inventory));
  console.log("Totaal verkocht:", itemsSoldd(inventory));
  console.log("Totaal ingekocht:", amountBought(inventory));
  console.log("Totaal ingekocht:", amountBoughtt(inventory));

  const total = itemsSold(inventory);
  console.log("Nog te worden verkocht", jetToBeSold(amountBoughtt(inventory), itemsSold(inventory)));
  return (
 <main>
      <h1>Begin hier met met maken van de applicatie!</h1>
  <p>Totaal verkocht: <strong className="green">{total}</strong>  </p>
 </main>
  )
}

export default App
