interface Person {
  name: string;
  age: number;
}

interface Employee extends Person {
  employeeId: number;
  role: string;
}

const employee: Employee = {
  name: "Toufeeq",
  age: 23,
  employeeId: 101,
  role: "Software Developer"
};

function displayEmployeeDetails(emp: Employee): void {
  console.log(`Name: ${emp.name}`);
  console.log(`Age: ${emp.age}`);
  console.log(`Employee ID: ${emp.employeeId}`);
  console.log(`Role: ${emp.role}`);
}

displayEmployeeDetails(employee);