import React, { useEffect, useState } from "react";
import { api } from "../api";

export default function CybersourcePay({ amount }) {
  const [paymentData, setPaymentData] = useState(null);

  async function initPayment() {
    try {
      const res = await api.post("/payments/init/", {
        amount: amount,
        method: "card",
      });

      setPaymentData(res.data);
    } catch (err) {
      console.error("Erreur init payment:", err);
      alert("Erreur lors de l'initialisation du paiement.");
    }
  }

  // Auto soumission Cybersource
  useEffect(() => {
    if (!paymentData) return;

    const { payment_url, fields } = paymentData;

    const form = document.createElement("form");
    form.method = "POST";
    form.action = payment_url;

    Object.entries(fields).forEach(([name, value]) => {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = name;
      input.value = value;
      form.appendChild(input);
    });

    document.body.appendChild(form);
    form.submit();
  }, [paymentData]);


  // Polling du statut
  useEffect(() => {
    if (!paymentData?.payment_id) return;

    const interval = setInterval(async () => {
      try {
        const res = await api.get(`/payments/status/${paymentData.payment_id}/`);

        if (res.data.status === "success") {
          window.location.href = "/success";
        }

        if (res.data.status === "failed") {
          window.location.href = "/fail";
        }
      } catch {}
    }, 4000);

    return () => clearInterval(interval);
  }, [paymentData]);

  return (
    <button className="pay-btn" onClick={initPayment}>
      🔐 Payer {amount} XAF par carte
    </button>
  );
}
