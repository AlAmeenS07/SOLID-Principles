
//  Open / Closed Principle (OCP)

// Software entities should be OPEN for extension but CLOSED for modification


// ❌ Bad Example (breaks OCP)


class PaymentServiceBad {
  pay(type: "card" | "upi", amount: number) {
    if (type === "card") {
      console.log("Paid with card:", amount);
    } else if (type === "upi") {
      console.log("Paid with UPI:", amount);
    }
  }
}




// ✅ OCP Solution (TypeScript + Interface)


// Step 1: Create an abstraction

interface PaymentMethod {
  pay(amount: number): void;
}

// Step 2: Implement different behaviors

class CardPayment implements PaymentMethod {
  pay(amount: number) {
    console.log("Paid with card:", amount);
  }
}

class UpiPayment implements PaymentMethod {
  pay(amount: number) {
    console.log("Paid with UPI:", amount);
  }
}

// Step 3: Use abstraction, not conditions

class PaymentServiceGood {
  constructor(private paymentMethod: PaymentMethod) {}

  makePayment(amount: number) {
    this.paymentMethod.pay(amount);
  }
}

// Usage

const payment = new PaymentServiceGood(new CardPayment());
payment.makePayment(500);


// Want to add PayPal tomorrow?  - its easy

class PaypalPayment implements PaymentMethod {
  pay(amount: number) {
    console.log("Paid with PayPal:", amount);
  }
}