import { faker } from '@faker-js/faker';

export function generateEmployeeData() {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: faker.internet.email(),
  username: faker.internet.username(),
    password: faker.internet.password(),
    employeeId: faker.string.uuid(),
  };
}
