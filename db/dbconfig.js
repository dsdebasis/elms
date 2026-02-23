import { Sequelize } from 'sequelize';

console.log(process.env.DB_NAME)
const sequelize = new Sequelize(
    process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: "mysql",   // TiDB speaks MySQL
    logging: false,

    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: true
      }
    }
  }
);
export default sequelize;