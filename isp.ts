
//  Interface Segregation Principle (ISP)

// Don’t force a class to implement methods it does not need

// Many small interfaces are better than one big interface


// ❌ Classic Bad Example (violates ISP)


// STEP 1️⃣ The WRONG design (this causes pain)

interface ShapeBad {
  area(): number;
  setWidth(w: number): void;
  setHeight(h: number): void;
}



class RectangleBad implements ShapeBad {
  constructor(private width: number, private height: number) {}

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



// STEP 2️⃣ The problem appears (Square again 😄)

class SquareBad implements ShapeBad {
  constructor(private size: number) {}

  setWidth(w: number) {
    this.size = w;
  }

  setHeight(h: number) {
    this.size = h;
  }

  area() {
    return this.size * this.size;
  }
}





// ✅ The RIGHT design (ISP applied)


// 1️⃣ split interface

interface Shape {
  area(): number;
}

interface ResizableRectangle {
  setWidth(w: number): void;
  setHeight(h: number): void;
}

// STEP 2️⃣ Rectangle implements what it actually needs

class Rectangle implements Shape, ResizableRectangle {
  constructor(private width: number, private height: number) {}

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

// STEP 3️⃣ Square stays clean

class Square implements Shape {
  constructor(private size: number) {}

  setSize(size: number) {
    this.size = size;
  }

  area() {
    return this.size * this.size;
  }
}











export {}