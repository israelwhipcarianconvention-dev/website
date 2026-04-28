import { useState } from 'react';
import { paymentMethods } from '../data/paymentMethods';

export default function ClearingPayments() {
  const [selectedMethod, setSelectedMethod] = useState(paymentMethods[0].id);
  const [amount, setAmount] = useState('450');
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const method = paymentMethods.find((item) => item.id === selectedMethod);
    setStatus(`Simulated payment of ₪${amount} via ${method.name}. Please follow the local ${method.name} clearing flow.`);
  };

  return (
    <>
      <section className="section">
        <h2>Clearing Payments</h2>
        <p>
          Track payment status and choose from local Israeli payment methods such as Paybox, Bit, Bank Transfer,
          and local card networks.
        </p>
      </section>

      <section className="section grid">
        {paymentMethods.map((method) => (
          <article key={method.id} className="card">
            <h3>{method.name}</h3>
            <p>{method.description}</p>
            <p className="help-text">Status: {method.status}</p>
          </article>
        ))}
      </section>

      <section className="section">
        <h2>Submit a Payment</h2>
        <form onSubmit={handleSubmit}>
          <label>
            Choose payment method
            <select value={selectedMethod} onChange={(event) => setSelectedMethod(event.target.value)}>
              {paymentMethods.map((method) => (
                <option key={method.id} value={method.id}>
                  {method.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            Amount (ILS)
            <input
              type="number"
              placeholder="Amount in shekels"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
            />
          </label>

          <label>
            Notes for clearing team
            <textarea
              rows="4"
              placeholder="Add payment details or team instructions"
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
            />
          </label>

          <button type="submit" className="primary button">
            Simulate Payment
          </button>
        </form>

        {status && <p className="status">{status}</p>}
      </section>

      <section className="section">
        <h2>Recommended Israeli Clearing Flow</h2>
        <ol>
          <li>Confirm the fee and team registration details.</li>
          <li>Choose the appropriate local payment method.</li>
          <li>Complete the payment and save the transaction reference.</li>
          <li>Mark the payment as cleared once the funds are confirmed.</li>
        </ol>
      </section>
    </>
  );
}
