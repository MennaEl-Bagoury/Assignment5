const express = require("express");
const db = require("./db");

const app = express();
app.use(express.json());

app.get("/createTables", (req, res) => {

  const suppliers = `
  CREATE TABLE IF NOT EXISTS Suppliers (
    SupplierID INT AUTO_INCREMENT PRIMARY KEY,
    SupplierName VARCHAR(100),
    ContactNumber VARCHAR(15)
  )`;

  const products = `
  CREATE TABLE IF NOT EXISTS Products (
    ProductID INT AUTO_INCREMENT PRIMARY KEY,
    ProductName VARCHAR(100) NOT NULL,
    Price DECIMAL(10,2),
    StockQuantity INT,
    SupplierID INT,
    FOREIGN KEY (SupplierID) REFERENCES Suppliers(SupplierID)
  )`;

  const sales = `
  CREATE TABLE IF NOT EXISTS Sales (
    SaleID INT AUTO_INCREMENT PRIMARY KEY,
    ProductID INT,
    QuantitySold INT,
    SaleDate DATE,
    FOREIGN KEY (ProductID) REFERENCES Products(ProductID)
  )`;

  db.query(suppliers);
  db.query(products);
  db.query(sales);

  res.send("Tables Created Successfully ");
});

app.post("/addSupplier", (req, res) => {
  const { name, contact } = req.body;

  db.query(
    "INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES (?,?)",
    [name, contact],
    (err) => {
      if (err) return res.status(500).send(err);
      res.send("Supplier Inserted ");
    }
  );
});

app.post("/addProduct", (req, res) => {
  const { name, price, stock, supplierId } = req.body;

  db.query(
    "INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?,?,?,?)",
    [name, price, stock, supplierId],
    (err) => {
      if (err) return res.status(500).send(err);
      res.send("Product Inserted ");
    }
  );
});

app.post("/addSale", (req, res) => {
  const { productId, quantity, date } = req.body;

  db.query(
    "INSERT INTO Sales (ProductID, QuantitySold, SaleDate) VALUES (?,?,?)",
    [productId, quantity, date],
    (err) => {
      if (err) return res.status(500).send(err);
      res.send("Sale Added ");
    }
  );
});

app.patch("/updatePrice", (req, res) => {
  const { name, price } = req.body;

  db.query(
    "UPDATE Products SET Price=? WHERE ProductName=?",
    [price, name],
    (err) => {
      if (err) return res.status(500).send(err);
      res.send("Price Updated ");
    }
  );
});

app.delete("/deleteProduct/:name", (req, res) => {
  const productName = req.params.name;

  db.query(
    "DELETE FROM Products WHERE ProductName=?",
    [productName],
    (err) => {
      if (err) return res.status(500).send(err);
      res.send("Product Deleted ");
    }
  );
});

app.get("/totalSold", (req, res) => {
  db.query(`
    SELECT p.ProductName, SUM(s.QuantitySold) AS TotalSold
    FROM Products p
    JOIN Sales s ON p.ProductID = s.ProductID
    GROUP BY p.ProductName
  `, (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});


app.get("/highestStock", (req, res) => {
  db.query(`
    SELECT * FROM Products
    ORDER BY StockQuantity DESC
    LIMIT 1
  `, (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});

app.get("/suppliers-f", (req, res) => {
  db.query(`
    SELECT * FROM Suppliers
    WHERE SupplierName LIKE 'F%'
  `, (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});

app.get("/neverSold", (req, res) => {
  db.query(`
    SELECT p.*
    FROM Products p
    LEFT JOIN Sales s ON p.ProductID = s.ProductID
    WHERE s.ProductID IS NULL
  `, (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});

app.get("/sales-info", (req, res) => {
  db.query(`
    SELECT p.ProductName, s.SaleDate
    FROM Sales s
    JOIN Products p ON s.ProductID = p.ProductID
  `, (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});




app.listen(3000, () => {
  console.log("Server running on port 3000 ");
});
