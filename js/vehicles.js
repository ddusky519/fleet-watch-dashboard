export const VEHICLES = [
  { id: 'v1', name: 'Truck 101', vin: '1GCHK23E9B1000101', year: 2021, make: 'Ford', model: 'F-150', type: 'Pickup', status: 'Active' },
  { id: 'v2', name: 'Van 205', vin: '1GCHK23E9B1000205', year: 2019, make: 'Mercedes-Benz', model: 'Sprinter', type: 'Cargo Van', status: 'Active' },
  { id: 'v3', name: 'Sedan 04', vin: '1GCHK23E9B1000004', year: 2022, make: 'Toyota', model: 'Camry', type: 'Sedan', status: 'Active' },
  { id: 'v4', name: 'Truck 102', vin: '1GCHK23E9B1000102', year: 2018, make: 'Chevy', model: 'Silverado', type: 'Pickup', status: 'In Shop' },
  { id: 'v5', name: 'Van 206', vin: '1GCHK23E9B1000206', year: 2020, make: 'Ford', model: 'Transit', type: 'Cargo Van', status: 'Active' },
  { id: 'v6', name: 'Heavy 501', vin: '1GCHK23E9B1000501', year: 2017, make: 'Freightliner', model: 'Cascadia', type: 'Heavy Duty', status: 'Active' },
  { id: 'v7', name: 'Truck 103', vin: '1GCHK23E9B1000103', year: 2021, make: 'Ford', model: 'F-250', type: 'Pickup', status: 'Inactive' },
  { id: 'v8', name: 'Van 207', vin: '1GCHK23E9B1000207', year: 2023, make: 'Ram', model: 'ProMaster', type: 'Cargo Van', status: 'Active' },
  { id: 'v9', name: 'Sedan 05', vin: '1GCHK23E9B1000005', year: 2018, make: 'Honda', model: 'Accord', type: 'Sedan', status: 'Active' },
  { id: 'v10', name: 'Truck 104', vin: '1GCHK23E9B1000104', year: 2022, make: 'GMC', model: 'Sierra', type: 'Pickup', status: 'Active' },
  { id: 'v11', name: 'Heavy 502', vin: '1GCHK23E9B1000502', year: 2019, make: 'Peterbilt', model: '579', type: 'Heavy Duty', status: 'In Shop' },
  { id: 'v12', name: 'Van 208', vin: '1GCHK23E9B1000208', year: 2016, make: 'Ford', model: 'Transit', type: 'Cargo Van', status: 'Active' },
  { id: 'v13', name: 'Truck 105', vin: '1GCHK23E9B1000105', year: 2020, make: 'Ford', model: 'F-150', type: 'Pickup', status: 'Active' },
  { id: 'v14', name: 'Sedan 06', vin: '1GCHK23E9B1000006', year: 2021, make: 'Toyota', model: 'Prius', type: 'Sedan', status: 'Active' },
  { id: 'v15', name: 'Truck 106', vin: '1GCHK23E9B1000106', year: 2021, make: 'Ram', model: '1500', type: 'Pickup', status: 'Active' }
];

export function getVehicleById(id) {
  return VEHICLES.find(v => v.id === id);
}

export function searchVehicles(query) {
  if (!query) return VEHICLES;
  
  const lowerQuery = query.toLowerCase();
  return VEHICLES.filter(v => 
    v.name.toLowerCase().includes(lowerQuery) || 
    v.vin.toLowerCase().includes(lowerQuery) ||
    v.make.toLowerCase().includes(lowerQuery) ||
    v.model.toLowerCase().includes(lowerQuery)
  );
}
