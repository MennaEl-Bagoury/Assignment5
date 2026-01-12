const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",    
  database: "retail_store"
});

db.connect((err) => {
  if (err) {
    console.log("No database found......", err);
    return;
  }
  console.log("Database Connected .......");
});

module.exports = db;


//Create a user “store_manager” and give them SELECT, INSERT, and UPDATE permissions on all tables. (0.5 Grade)
// CREATE USER 'store_manager'@'localhost' IDENTIFIED BY 'password';

// GRANT SELECT, INSERT, UPDATE ON retail_store.* TO 'store_manager'@'localhost';

// FLUSH PRIVILEGES;





//15-Revoke UPDATE permission from “store_manager”. (0.5 Grade)

// REVOKE UPDATE ON retail_store.* FROM 'store_manager'@'localhost';
// FLUSH PRIVILEGES;



//16-Grant DELETE permission to “store_manager” only on the Sales table. (0.5 Grade)

// GRANT DELETE ON retail_store.Sales TO 'store_manager'@'localhost';
// FLUSH PRIVILEGES;

