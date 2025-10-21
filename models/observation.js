import { DataTypes } from "sequelize";

export default (sequelize) => {
  return sequelize.define("Observation", {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    plantId: { type: DataTypes.INTEGER, allowNull: false },
    observerId: { type: DataTypes.INTEGER, allowNull: false },
    date: { type: DataTypes.DATEONLY, allowNull: false },
    notes: { type: DataTypes.TEXT },
    photoPath: { type: DataTypes.STRING },
    numericValue: { type: DataTypes.FLOAT } // e.g. height, ph, etc. optional numeric measurement for trends
  });
};
