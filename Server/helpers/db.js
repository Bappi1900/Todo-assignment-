require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  user: process.env.DB_USER || "postgres",
  host: process.env.DB_HOST || "localhost",
  database: process.env.DB_NAME || "todo",
  password: process.env.DB_PASSWORD || "1234",
  port: process.env.DB_PORT || 5432
});

const query = (sql, values = []) => 
{
  return new Promise((resolve, reject) => 
  {
    pool.query(sql, values)

      .then(res => resolve(res))
      
      .catch(err => reject(err));
  });
};

// connect to the database 

//  Const.connect()
//    .then(() => console.log('connect to the database'))
//    .catch(err => console.error('connection error',err.stack));
   
  



module.exports = { query };
