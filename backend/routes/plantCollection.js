import express from "express";
import "dotenv/config";
import { getPlantDetails } from "./apiCalls/plantDetails.js";
import { getPlants } from "./apiCalls/plantList.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

const apiKeyArray = [
  process.env.API1,
  //   process.env.API2,
  //   process.env.API3,
  //   process.env.API4,
  //   process.env.API5,
  //   process.env.API6,
];

router.get("/plant-collection", authMiddleware, async (req, res) => {
  try {
    let plants = [];
    for (let i = 0; i < apiKeyArray.length; i++) {
      console.log(apiKeyArray[i]);
      plants[i] = getPlants(apiKeyArray[i].trim());
    }

    plants = await Promise.all(plants);

    const validPlantArrays = plants.filter((arr) => arr.length > 0);

    const allPlants = validPlantArrays.flat();
    const plantsFields = allPlants.map((plant) => ({
      id: plant.id || "Unknown",
      name: plant.common_name || "Unknown",
      family: plant.family || "Unknown",
      image: plant.default_image?.thumbnail || "Unknown",
    }));

    console.log(plantsFields);
    res.json(plantsFields);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch plants" });
  }
});

router.get("/plant-details", authMiddleware,  (req, res) => {
  const plantId = req.body;
  if (plantId < 1)
    return res.status(400).json({ error: "Plant ID must be greater than 0" });

  const plant = getPlantDetails(plantId);

  const plantFields = {
    id: plant.id,
    name: plant.common_name,
    origin: plant.origin,
    type: plant.type,
    dimensions: plant.dimensions,
    watering: plant.watering,
    wateringFrequency: plant.watering_general_benchmark,
    sunlight: plant.sunlight,
    pruningMonth: plant.pruning_month,
    growthRate: plant.growth_rate,
    description: plant.description,
  };

  console.log(plantFields);
  return plantFields;
});

export default router;
