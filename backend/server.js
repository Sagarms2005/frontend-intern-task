require('dotenv').config({ path: __dirname + '/.env' });

const app = require('./app');

console.log('DB CONFIG:', 
  process.env.DB_HOST,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  process.env.DB_NAME
);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
