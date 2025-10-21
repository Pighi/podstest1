import { DataTypes } from "sequelize";

export default (sequelize) => {
  return sequelize.define("Plant", {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    commonName: { type: DataTypes.STRING, allowNull: false },
    species: { type: DataTypes.STRING },
    notes: { type: DataTypes.TEXT },
    assignedToId: { type: DataTypes.INTEGER, allowNull: true } // student id
  });
};
