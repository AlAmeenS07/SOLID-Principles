//  Single Responsibility Principle (SRP)



// ❌ Bad Example (multiple responsibilities)

class UserServiceBad {
  createUser(name: string) {
    console.log("User created:", name);
  }

  saveToDatabase(name: string) {
    console.log("Saved to DB:", name);
  }

  sendEmail(name: string) {
    console.log("Email sent to:", name);
  }
}



// ✅ Good Example (single responsibility)

class UserServiceGood {
  createUser(name: string) {
    console.log("User created:", name);
  }
}

class UserRepository {
  save(name: string) {
    console.log("Saved to DB:", name);
  }
}

class EmailService {
  send(name: string) {
    console.log("Email sent to:", name);
  }
}