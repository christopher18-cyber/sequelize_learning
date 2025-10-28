import { or, Op, Sequelize } from "sequelize";
const sequelize = new Sequelize("sequelize_video", "root", "Ayomide20?", {
  dialect: "mysql",
  host: "localhost",
  port: 3306,
  define: {
    freezeTableName: true,
  },
});

sequelize.drop({ match: /_test$/ });

const User = sequelize.define(
  "user",
  {
    user_id: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      validate: {
        len: [4, 6],
      },
    },
    username: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    password: {
      type: Sequelize.STRING,
    },
    age: {
      type: Sequelize.INTEGER,
      defaultValue: 21,
    },
    WithCodeRocks: {
      type: Sequelize.BOOLEAN,
      defaultValue: true,
    },
  },
  { freezeTableName: true, timestamps: false }
);

User.sync({ alter: true })
  .then(() => {
    //working with updated products
    return User.sum("age");
  })
  .then((data) => {
    console.log(data);
  })
  .catch((err) => {
    console.log(err);
  });
