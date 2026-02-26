interface Vehicle {
  brand: string;
  year: number;
  start(): void;
}

interface ElectricVehicle extends Vehicle {
  batteryLevel: number; 
  charge(): void;
}

const tesla: ElectricVehicle = {
  brand: "Tesla",
  year: 2024,
  batteryLevel: 80,

  start() {
    console.log("The vehicle has started.");
  },

  charge() {
    console.log("Charging the battery...");
    this.batteryLevel = 100;
  }
};

tesla.start();
console.log(`Battery Level: ${tesla.batteryLevel}%`);
tesla.charge();
console.log(`Battery Level after charging: ${tesla.batteryLevel}%`);