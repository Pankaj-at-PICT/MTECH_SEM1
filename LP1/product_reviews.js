// MongoDB Practical: Product Reviews Collection Operations
// Compatible with mongosh and online MongoDB compilers (e.g., OneCompiler)

// a. Create collection
db.createCollection("product_reviews");

// b. Insert multiple product review documents
db.product_reviews.insertMany([
  {
    product_id: "P01",
    product_name: "Canon EOS M50",
    product_type: "camera",
    price: 55000,
    rating: 4.5,
    review: "Great autofocus and compact build."
  },
  {
    product_id: "P02",
    product_name: "Budget Action Cam",
    product_type: "camera",
    price: 3500,
    rating: 1.5,
    review: "Poor battery life and blurry video."
  },
  {
    product_id: "P03",
    product_name: "Sony WH-1000XM5",
    product_type: "headphones",
    price: 29990,
    rating: 4.8,
    review: "Best-in-class noise cancellation."
  },
  {
    product_id: "P04",
    product_name: "Logitech MX Master 3S",
    product_type: "mouse",
    price: 9495,
    rating: 4.7,
    review: "Very comfortable for long work sessions."
  },
  {
    product_id: "P05",
    product_name: "Mechanical Keyboard K2",
    product_type: "keyboard",
    price: 7800,
    rating: 4.2,
    review: "Solid tactile keys and good backlighting."
  }
]);

// c. Sort by price (lowest to highest) and skip the first 2 documents
print("--- c. Sorted by Price (Ascending), Skipping First 2 ---");
printjson(db.product_reviews.find().sort({ price: 1 }).skip(2).toArray());

// d. Delete documents where rating < 2 and product_type is 'camera'
print("\n--- d. Delete Result (rating < 2 & camera) ---");
printjson(db.product_reviews.deleteMany({ rating: { $lt: 2 }, product_type: "camera" }));

print("\n--- Remaining Documents After Deletion ---");
printjson(db.product_reviews.find().toArray());
