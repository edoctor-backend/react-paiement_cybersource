import React from "react";
import CybersourcePay from "../components/CybersourcePay";

export default function Home() {
  return (
    <div className="container">
      <h1>Paiement par Carte</h1>
      <p>Cliquez pour tester un paiement sécurisé Cybersource.</p>

      <CybersourcePay amount={5000} />
    </div>
  );
}
