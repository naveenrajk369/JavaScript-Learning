const routes = [
  { start: "Tirunelveli", end: "Madurai", days: 2 },
  { start: "Madurai", end: "Tirunelveli", days: 2 },
  { start: "Madurai", end: "Trichy", days: 2 },
  { start: "Trichy", end: "Chennai", days: 3 },
  { start: "Madurai", end: "Coimbatore", days: 3 },
  { start: "Coimbatore", end: "Chennai", days: 3 },
  { start: "Madurai", end: "Salem", days: 3 },
  { start: "Salem", end: "Bangalore", days: 2 },
  { start: "Chennai", end: "Bangalore", days: 2 },
  { start: "Bangalore", end: "Mumbai", days: 3 },
  { start: "Chennai", end: "Mumbai", days: 5 },
  { start: "Coimbatore", end: "Bangalore", days: 3 },
];

const graph = new Map();
const allCities = new Set();

routes.forEach((route) => {
  allCities.add(route.start);
  allCities.add(route.end);

  if (!graph.has(route.start)) {
    graph.set(route.start, []);
  }
  graph.get(route.start).push({ destination: route.end, days: route.days });
});

function getShortestPath(startCity, endCity) {
  const distances = new Map();
  const cameFrom = new Map();
  const nodesToVisit = new Set();

  for (const city of allCities) {
    distances.set(city, Infinity);
    cameFrom.set(city, null);
  }
  distances.set(startCity, 0);
  nodesToVisit.add(startCity);

  while (nodesToVisit.size > 0) {
    let closestCity = null;
    for (const node of nodesToVisit) {
      if (
        closestCity === null ||
        distances.get(node) < distances.get(closestCity)
      ) {
        closestCity = node;
      }
    }

    if (closestCity === endCity) {
      const path = [];
      let current = endCity;
      while (current !== null) {
        path.unshift(current);
        current = cameFrom.get(current);
      }
      return { distance: distances.get(endCity), path: path };
    }

    nodesToVisit.delete(closestCity);
    const neighbors = graph.get(closestCity) || [];

    for (const neighbor of neighbors) {
      const newDistance = distances.get(closestCity) + neighbor.days;
      if (newDistance < distances.get(neighbor.destination)) {
        distances.set(neighbor.destination, newDistance);
        cameFrom.set(neighbor.destination, closestCity);
        nodesToVisit.add(neighbor.destination);
      }
    }
  }

  return { distance: Infinity, path: null };
}

function getArrivalDate(startDate, travelDuration) {
  const arrival = new Date(startDate);
  let businessDaysToAdd = travelDuration - 1;

  if (businessDaysToAdd < 0) {
    return arrival;
  }

  let daysAdded = 0;
  while (daysAdded < businessDaysToAdd) {
    arrival.setDate(arrival.getDate() + 1);
    const day = arrival.getDay();
    if (day !== 0 && day !== 6) {
      daysAdded++;
    }
  }
  return arrival;
}

function startCalculator() {
  const locationList = [...allCities].sort().join(", ");
  const startPromptMsg = `Available locations:\n${locationList}\n\nEnter Start Destination:`;

  const startInput = prompt(startPromptMsg);
  if (startInput === null) {
    alert("Calculation cancelled.");
    return;
  }

  let cleanStartInput = startInput.trim().toLowerCase();
  const startLocation =
    cleanStartInput.charAt(0).toUpperCase() + cleanStartInput.slice(1);

  const endPromptMsg = `Selected Start: ${startLocation}\nEnter End Destination:`;
  const endInput = prompt(endPromptMsg);
  if (endInput === null) {
    alert("Calculation cancelled.");
    return;
  }

  let cleanEndInput = endInput.trim().toLowerCase();
  const endLocation =
    cleanEndInput.charAt(0).toUpperCase() + cleanEndInput.slice(1);

  if (!allCities.has(startLocation) || !allCities.has(endLocation)) {
    alert(
      "Error: Invalid location entered. Please check spelling and choose from the list."
    );
    return;
  }

  if (startLocation === endLocation) {
    alert("Error: Start and End destinations cannot be the same.");
    return;
  }

  const result = getShortestPath(startLocation, endLocation);

  if (!result.path) {
    alert(`Route not found from ${startLocation} to ${endLocation}.`);
  } else {
    const today = new Date();
    const arrivalDate = getArrivalDate(today, result.distance);
    const formatDate = (date) =>
      date.toLocaleDateString("en-GB", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      });

    const resultText =
      "--- Calculation Complete ---\n\n" +
      `Shortest Route: ${result.path.join(" -> ")}\n` +
      `Total Time: ${result.distance} days\n` +
      `Start Date: ${formatDate(today)}\n\n` +
      `Estimated Arrival Date: ${formatDate(arrivalDate)}`;

    alert(resultText);
  }
}

startCalculator();
