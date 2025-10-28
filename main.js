import { Sequelize } from "sequelize";

const sequelize = new Sequelize("sequelize_assignment", "root", "Ayomide20?", {
  dialect: "mysql",
  host: "localhost",
  port: 3306,
  define: { freezeTableName: true, timestamps: false },
});

const Student = sequelize.define("student", {
  student_id: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: Sequelize.STRING,
    allowNull: false,
    validate: { len: [4, 20] },
  },
  favorite_class: {
    type: Sequelize.STRING(25),
    defaultValue: "Computer Science",
  },
  school_year: {
    type: Sequelize.INTEGER,
    allowNull: false,
  },
  subscribed_to_wittcode: {
    type: Sequelize.BOOLEAN,
    defaultValue: true,
  },
});

Student.sync({ alter: true })
  .then((data) => {
    return Student.bulkCreate([
      {
        name: "Alias",
        favorite_class: "PHE",
        school_year: 2021,
        subscribed_to_wittcode: true,
      },
      {
        name: "Joshua",
        favorite_class: "Chemistry",
        school_year: 2016,
        subscribed_to_wittcode: true,
      },
      {
        name: "Dabira",
        favorite_class: "Social studies",
        school_year: 2005,
        subscribed_to_wittcode: true,
      },
      {
        name: "Alias",
        favorite_class: "Computer science",
        school_year: 2012,
      },
    ]);
  })
  .then((data) => {
    console.log(data);
  })
  .catch((err) => {
    console.log(err);
  });
