
//  Liskov Substitution Principle (LSP)

// Objects of a subclass should be replaceable with objects of the parent class without breaking the program.




// ❌ Classic Bad Example (violates LSP)


class BirdBad {
  fly() {
    console.log("Flying...");
  }
}

class PenguinBad extends BirdBad {
  fly() {
    throw new Error("Penguins can't fly!");
  }
}


function makeBirdFly(bird: BirdBad) {
  bird.fly();
}


makeBirdFly(new PenguinBad()); // 💥 runtime error




// ✅ LSP-Correct Design (fixed)


// Step 1: Split behavior properly

interface Bird {
  eat(): void;
}

interface FlyingBird extends Bird {
  fly(): void;
}

// Step 2: Implement correctly 

class Sparrow implements FlyingBird {
  eat() {
    console.log("Eating...");
  }

  fly() {
    console.log("Flying...");
  }
}

class Penguin implements Bird {
  eat() {
    console.log("Eating...");
  }
}





// ❌ WRONG DESIGN (LSP VIOLATION)

// Step 1️⃣ The parent class

class RectangleBad {
  constructor(
    protected width: number,
    protected height: number
  ) {}

  setWidth(w: number) {
    this.width = w;
  }

  setHeight(h: number) {
    this.height = h;
  }

  area() {
    return this.width * this.height;
  }
}

// What Rectangle promises

// Width and height are independent

// Changing one does NOT change the other

// Step 2️⃣ The child class (WRONG inheritance)

class SquareBad extends RectangleBad {
  constructor(size: number) {
    super(size, size);
  }

  setWidth(w: number) {
    this.width = w;
    this.height = w;
  }

  setHeight(h: number) {
    this.height = h;
    this.width = h;
  }
}


// Square is trying to fix geometry, but breaks behavior.

// Step 3️⃣ Client code (this is the killer)

function resizeRectangle(rect: RectangleBad) {
  rect.setWidth(10);
  rect.setHeight(5);

  console.log(rect.area());
}

// Case 1: Rectangle
resizeRectangle(new RectangleBad(2, 3));


// Result:

// width = 10

// height = 5

// area = 50 ✅

// Case 2: Square (problem)
resizeRectangle(new SquareBad(4));


// What happens:

// setWidth(10) → width = 10, height = 10

// setHeight(5) → height = 5, width = 5

// Final:

// area = 25 ❌




// ✅ RIGHT DESIGN (LSP SAFE)


// Step 1️⃣ Common abstraction (safe)

interface Shape {
  area(): number;
}

// Step 2️⃣ Rectangle with its own behavior

class Rectangle implements Shape {
  constructor(
    private width: number,
    private height: number
  ) {}

  setWidth(w: number) {
    this.width = w;
  }

  setHeight(h: number) {
    this.height = h;
  }

  area() {
    return this.width * this.height;
  }
}

// Step 3️⃣ Square with its own behavior

class Square implements Shape {
  constructor(private size: number) {}

  setSize(size: number) {
    this.size = size;
  }

  area() {
    return this.size * this.size;
  }
}

// Step 4️⃣ Client code (now SAFE)

function printArea(shape: Shape) {
  console.log(shape.area());
}

printArea(new Rectangle(10, 5)); // 50
printArea(new Square(5));        // 25