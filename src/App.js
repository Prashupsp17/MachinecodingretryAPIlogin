import "./styles.css";
import { useEffect, useState } from "react";

export default function App() {
  // const [retries, setRetries] = useState(3);
  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const apiCall = async (retries = 4) => {
    try {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/invalid-endpoint`
      );
      if (!res.ok) {
        throw new Error("Request failed with status " + res.status);
      }
      const data = res.json();
    } catch (err) {
      console.log(err.message);
      if (retries > 0) {
        console.log(`Retrying... attempts left: ${retries}`);
        await delay(5000);
        return apiCall(retries - 1);
      }
      console.log("Failed after all retries.");
    }
  };
  useEffect(() => {
    apiCall();
  }, []);

  return (
    <div className="App">
      <h1>Hello CodeSandbox</h1>
      <h2>Start editing to see some magic happen!</h2>
    </div>
  );
}
