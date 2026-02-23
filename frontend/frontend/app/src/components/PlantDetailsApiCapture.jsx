import { useState } from "react";

export const GetPlantDetails = () => {
  const [plants, setPlants] = useState([]);

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(
        "http://localhost:5175/api/plant-collection",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Error fetching from API");
      }

      const result = await response.json();
      console.log(typeof result);
      console.log(Array.isArray(result));
      console.log(result);
      setPlants(result);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <form onSubmit={onSubmit}>
        <input type="submit" value="Get Plants" />
      </form>

      <ul>
        {plants.map((plant) => (
          <li key={plant.id}>
            {plant.name} {plant.family}
          </li>
        ))}
      </ul>
    </div>
  );
};
