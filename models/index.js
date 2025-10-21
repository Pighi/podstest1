import { sequelize } from "../config/database.js";
import UserModel from "./user.js";
import PlantModel from "./plant.js";
import ObservationModel from "./observation.js";

const User = UserModel(sequelize);
const Plant = PlantModel(sequelize);
const Observation = ObservationModel(sequelize);

// relations
User.hasMany(Plant, { as: "assignedPlants", foreignKey: "assignedToId" }); // teacher assigns plants to students -> assignedToId references User.id (student)
Plant.belongsTo(User, { as: "assignedTo", foreignKey: "assignedToId" });

Plant.hasMany(Observation, { foreignKey: "plantId" });
Observation.belongsTo(Plant, { foreignKey: "plantId" });

User.hasMany(Observation, { foreignKey: "observerId" });
Observation.belongsTo(User, { foreignKey: "observerId" });

export { sequelize, User, Plant, Observation };
