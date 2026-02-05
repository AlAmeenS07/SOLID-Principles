
// 5️⃣ Dependency Inversion Principle (DIP)

// High-level code should not depend on low-level code
// Both should depend on abstractions



// ❌ WRONG design (tight coupling)


class MySQLDatabaseBad {
  save(data: string) {
    console.log("Saved to MySQL:", data);
  }
}

class UserServiceBad {
  private db = new MySQLDatabase();

  createUser(name: string) {
    this.db.save(name);
  }
}





// ✅ RIGHT design (DIP applied)


// Step 1 Create an abstraction

interface Database {
  save(data: string): void;
}

// Step 2 Low-level implementations

class MySQLDatabase implements Database {
  save(data: string) {
    console.log("Saved to MySQL:", data);
  }
}

class MongoDatabase implements Database {
  save(data: string) {
    console.log("Saved to MongoDB:", data);
  }
}

// Step 3 High-level code depends on abstraction

class UserService {
  constructor(private db: Database) {}

  createUser(name: string) {
    this.db.save(name);
  }
}

// Usage

const userServiceSql = new UserService(new MySQLDatabase());
userServiceSql.createUser("Ameen");


// Switch DB becomes easy

const userServicemongo = new UserService(new MongoDatabase());










export{}