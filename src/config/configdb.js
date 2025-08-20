import { Sequelize } from "sequelize";

const sequelize = new Sequelize('node_fullstack', 'root', '2122004', {
    host: 'localhost',
    dialect: 'mysql',
    logging: false // Disable logging; default: console.log
});
let connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
}
module.exports = connectDB;