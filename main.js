const mysql = require("mysql2");
const express = require("express");
const app = express();
const PORT = 3000;
app.use(express.json());
// PRODUCTS CRUD OPERATIONS
app.get("/products", (req, res) => {
  const sql = "SELECT * FROM Products";

  db.execute(sql, (err, result) => {
    if (err) {
      res.status(500).json("error getting products");
      console.log(err);
    }
    res.status(200).json(result);
  });
});
// ==============================================
app.get("/products/:id", (req, res) => {
  const { id } = req.params;
  const sql = "SELECT * FROM Products WHERE ProductID=?";

  db.execute(sql, [id], (err, result) => {
    if (err) {
      res.status(500).json("error getting product");
      console.log(err);
    }
    res.status(200).json(result);
  });
});
// ==============================================

app.post("/products", (req, res) => {
  const { ProductName, Price, StockQuantity, SupplierID } = req.body;
  const sql =
    "INSERT INTO Products (ProductName,Price,StockQuantity,SupplierID) VALUES(?,?,?,?)";

  db.execute(
    sql,
    [ProductName, Price, StockQuantity, SupplierID],
    (err, result) => {
      if (err) {
        res.status(500).json("error adding product");
        console.log(err);
        return;
      }
      res
        .status(200)
        .json("product added successfully", { productID: result.insertId });
    },
  );
});
// ==============================================
app.put("/products/require-name", (req, res) => {
  const sql = "ALTER TABLE Products MODIFY ProductName VARCHAR(100) NOT NULL";

  db.execute(sql, (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }
    res.status(200).json("ProductName is now NOT NULL");
  });
});
// ==============================================

app.put("/products/:id", (req, res) => {
  const { id } = req.params;
  const { ProductName, Price, StockQuantity, SupplierID } = req.body;
  const sql =
    "UPDATE Products SET ProductName=?,Price=?,StockQuantity=?,SupplierID=? WHERE ProductID=?";
  db.execute(
    sql,
    [ProductName, Price, StockQuantity, SupplierID, id],
    (err, result) => {
      if (err) {
        res.status(500).json("error updating product");
      }
      res.status(200).json("product updated successfully");
    },
  );
});
// ==============================================
app.delete("/products/remove-category", (req, res) => {
  const sql = "ALTER TABLE Products DROP COLUMN Category";

  db.execute(sql, (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }
    res.status(200).json("Category column removed successfully");
  });
});
app.delete("/products/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM Products WHERE ProductID=?";

  db.execute(sql, [id], (err, result) => {
    if (err) {
      res.status(500).json("cannot delete");
    }
    res.status(200).json("Product deleted successfully");
  });
});
// ===========================================
// ===========================================
// ===========================================
// SUPLLIERS CRUD OPERATIONS
// ==============================================
// ==============================================
// ==============================================
app.get("/suppliers", (req, res) => {
  const sql = "SELECT * FROM Suppliers";

  db.execute(sql, (err, result) => {
    if (err) {
      res.status(500).json("error getting Suppliers");
      console.log(err);
    }
    res.status(200).json(result);
  });
});
// ==============================================
app.delete("/suppliers/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM Suppliers WHERE SupplierID=?";

  db.execute(sql, [id], (err, result) => {
    if (err) {
      res.status(500).json("cannot delete");
    }
    res.status(200).json("Supplier deleted successfully");
  });
});
// ==============================================

app.put("/suppliers/change-contact", (req, res) => {
  const sql = "ALTER TABLE Suppliers MODIFY ContactNumber VARCHAR(15)";

  db.execute(sql, (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }
    res.status(200).json("ContactNumber changed successfully");
  });
});

// ==============================================
app.put("/suppliers/:id", (req, res) => {
  const { id } = req.params;
  const { SupplierID, SupplierName, ContactNumber } = req.body;
  const sql =
    "UPDATE Suppliers SET SupplierID=?,SupplierName=?,ContactNumber=? WHERE SupplierID=?";
  db.execute(
    sql,
    [SupplierID, SupplierName, ContactNumber, id],
    (err, result) => {
      if (err) {
        res.status(500).json("error updating supplier");
        console.log(err);
        return;
      }
      res.status(200).json("supplier updated successfully");
    },
  );
});
// ==============================================
app.post("/suppliers", (req, res) => {
  const { SupplierName, ContactNumber } = req.body;
  const sql = "INSERT INTO Suppliers (SupplierName,ContactNumber) VALUES(?,?)";

  db.execute(sql, [SupplierName, ContactNumber], (err, result) => {
    if (err) {
      res.status(500).json("error adding supplier");
      console.log(err);
      return;
    }
    res.status(200).json("supplier added successfully");
  });
});

// ===========================================
// SALES CRUD OPERATIONS
// ==============================================
app.get("/sales", (req, res) => {
  const sql = "SELECT * FROM Sales";

  db.execute(sql, (err, result) => {
    if (err) {
      res.status(500).json("error getting Sales");
      console.log(err);
    }
    res.status(200).json(result);
  });
});
// ==============================================
app.delete("/sales/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM Sales WHERE SaleID=?";

  db.execute(sql, [id], (err, result) => {
    if (err) {
      res.status(500).json("cannot delete");
    }
    res.status(200).json("Sale deleted successfully");
  });
});
// ==============================================
app.put("/sales/:id", (req, res) => {
  const { id } = req.params;
  const { SaleID, QuantitySold, SaleDate } = req.body;
  const sql =
    "UPDATE Sales SET SaleID=?,QuantitySold=?,SaleDate=? WHERE SaleID=?";
  db.execute(sql, [SaleID, QuantitySold, SaleDate, id], (err, result) => {
    if (err) {
      res.status(500).json("error updating sale");
      console.log(err);
      return;
    }
    res.status(200).json("Sale updated successfully");
  });
});
// ==============================================
app.post("/sales", (req, res) => {
  const { SaleID, QuantitySold, SaleDate } = req.body;
  const sql = "INSERT INTO Sales (SaleID,QuantitySold,SaleDate) VALUES(?,?,?)";

  db.execute(sql, [SaleID, QuantitySold, SaleDate], (err, result) => {
    if (err) {
      res.status(500).json("error adding sale");
      console.log(err);
      return;
    }
    res.status(200).json("sale added successfully");
  });
});

// ==============================================
// ==============================================
// ==============================================
// DB MODIFICATIONS
// ==============================================
// ==============================================
// ==============================================
app.post("/products/add-category", (req, res) => {
  const sql = "ALTER TABLE Products ADD Category VARCHAR(100)";

  db.execute(sql, (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }
    res.status(200).json("Category column added successfully");
  });
});
// ==============================================
app.put("/suppliers/change-contact", (req, res) => {
  const sql = "ALTER TABLE Suppliers MODIFY ContactNumber VARCHAR(15)";

  db.execute(sql, (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }
    res.status(200).json("ContactNumber changed successfully");
  });
});
// ==============================================

app.post("/initialize-data", (req, res) => {
  db.beginTransaction((err) => {
    if (err) {
      return res.status(500).json(err);
    }

    const rollback = (error) => {
      return db.rollback(() => {
        res.status(500).json(error);
      });
    };

    const supplierSQL = `
            INSERT INTO Suppliers (SupplierName, ContactNumber)
            VALUES (?, ?)
        `;

    db.execute(supplierSQL, ["FreshFoods", "01001234567"], (err, result) => {
      if (err) return rollback(err);

      const supplierID = result.insertId;

      const productsSQL = `
                INSERT INTO Products
                (ProductName, Price, StockQuantity, SupplierID)
                VALUES
                (?, ?, ?, ?),
                (?, ?, ?, ?),
                (?, ?, ?, ?)
            `;

      const productsValues = [
        "Milk",
        15.0,
        50,
        supplierID,
        "Bread",
        10.0,
        30,
        supplierID,
        "Eggs",
        20.0,
        40,
        supplierID,
      ];

      db.execute(productsSQL, productsValues, (err, result) => {
        if (err) return rollback(err);

        
        const milkSQL = `
                    SELECT ProductID FROM Products
                    WHERE ProductName = ? AND SupplierID = ?
                    ORDER BY ProductID DESC LIMIT 1
                `;

        db.execute(milkSQL, ["Milk", supplierID], (err, result) => {
          if (err) return rollback(err);

          const milkID = result[0].ProductID;

          
          const saleSQL = `
                        INSERT INTO Sales
                        (ProductID, QuantitySold, SaleDate)
                        VALUES (?, ?, ?)
                    `;

          db.execute(saleSQL, [milkID, 2, "2025-05-20"], (err, result) => {
            if (err) return rollback(err);

            db.commit((err) => {
              if (err) return rollback(err);

              res.status(201).json({
                message: "All data inserted successfully",
                supplierID: supplierID,
                milkID: milkID,
                saleID: result.insertId,
              });
            });
          });
        });
      });
    });
  });
});
//==============================================
app.put("/products/update-price/:id", (req, res) => {
  const { id } = req.params;
  const { Price } = req.body;
  const sql = "UPDATE Products SET Price = ? WHERE ProductID = ?";

  db.execute(sql, [Price, id], (err, result) => {
    if (err) {
      return res.status(500).json("error updating price");
    }
    res.status(200).json("Price updated successfully");
  });
});
//==============================================
app.delete("/product/delete-eggs", (req, res) => {
  const sql = "DELETE FROM Products WHERE ProductName = 'Eggs'";
  db.execute(sql, (err, result) => {
    if (err) {
      return res.status(500).json("error deleting Eggs");
    }
    res.status(200).json("Eggs deleted successfully");
  });
});
//==============================================
app.get("/reports/total-sales", (req, res) => {
  const sql = `
        SELECT 
            Products.ProductName,
            COALESCE(SUM(Sales.QuantitySold), 0) AS TotalSold
        FROM Products
        LEFT JOIN Sales
        ON Products.ProductID = Sales.ProductID
        GROUP BY Products.ProductID, Products.ProductName
    `;

  db.execute(sql, (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.status(200).json(result);
  });
});
//==============================================
app.get("/reports/highest-stock", (req, res) => {
  const sql = `
        SELECT * FROM Products
        ORDER BY StockQuantity DESC
        LIMIT 1
    `;

  db.execute(sql, (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.status(200).json(result);
  });
});
//==============================================
app.get("/reports/suppliers-start-f", (req, res) => {
  const sql = `
        SELECT * FROM Suppliers
        WHERE SupplierName LIKE 'F%'
    `;

  db.execute(sql, (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.status(200).json(result);
  });
});
//==============================================
app.get("/reports/never-sold", (req, res) => {
  const sql = `
        SELECT Products.*
        FROM Products
        LEFT JOIN Sales
        ON Products.ProductID = Sales.ProductID
        WHERE Sales.ProductID IS NULL
    `;

  db.execute(sql, (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.status(200).json(result);
  });
});
//==============================================
app.get("/reports/all-sales", (req, res) => {
  const sql = `SELECT
    Products.ProductName,
    Sales.QuantitySold,
    Sales.SaleDate
FROM Sales
INNER JOIN Products
ON Sales.ProductID = Products.ProductID;`;
  db.execute(sql, (err, result) => {
    if (err) {
      return res.status(500).json("error getting data");
    }
    res.status(200).json(result);
  });
});
//==============================================
//==============================================
//==============================================
// STORE MANAGER MODIFICATIONS
//==============================================
//==============================================
//==============================================

app.post("/admin/create-manager", (req, res) => {
  const sql = `
        CREATE USER 'store_manager'@'localhost'
        IDENTIFIED BY 'Mohsin@root'
    `;

  db.execute(sql, (err, result) => {
    if (err) return res.status(500).json(err);

    const grantSQL = `
            GRANT SELECT, INSERT, UPDATE
            ON onlineDB.*
            TO 'store_manager'@'localhost'
        `;

    db.execute(grantSQL, (err, result) => {
      if (err) return res.status(500).json(err);

      res.status(201).json("User created and permissions granted");
    });
  });
});

//==============================================
app.delete("/admin/revoke-update", (req, res) => {
  const sql = `
        REVOKE UPDATE
        ON onlineDB.*
        FROM 'store_manager'@'localhost'
    `;

  db.execute(sql, (err, result) => {
    if (err) return res.status(500).json(err);

    res.status(200).json("UPDATE permission revoked successfully");
  });
});
//==============================================
app.post("/admin/grant-sales-delete", (req, res) => {
  const sql = `
        GRANT DELETE
        ON onlineDB.Sales
        TO 'store_manager'@'localhost'
    `;

  db.execute(sql, (err, result) => {
    if (err) return res.status(500).json(err);

    res.status(200).json("DELETE permission granted on Sales");
  });
});
//==============================================

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "onlineDB",
});

db.connect((err) => {
  if (err) {
    console.log(err, "couldn't connect to DB");
    return;
  }
  console.log("connected to DB");
});

app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});
