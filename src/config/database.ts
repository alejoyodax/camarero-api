import { Sequelize } from "sequelize";

let database

switch (process.env['NODE_ENV']) {
  case "development":
    database = './src/database/dev.sqlite'
    break;

  case "test":
    database = './src/database/test.sqlite'
    break;
  
  default:
    database = './src/database/dev.sqlite'
    break;
}


const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: database,
  logging: true
});

export { sequelize }