import React, { useEffect, useState } from "react";

function TestApi() {
  const [message, setMessage] = useState("Ładowanie...");

  useEffect(() => {
    fetch("/api/hello")
      .then(res => res.json())
      .then(data => setMessage(data.message))
      .catch(err => setMessage("Błąd połączenia z backendem"));
  }, []);

  return (
    <div>
      <h2>Test połączenia z backendem</h2>
      <p>{message}</p>
    </div>
  );
}

export default TestApi;
