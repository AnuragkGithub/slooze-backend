# Role-Based Food Ordering Backend

This project is a backend system for a **role-based food ordering application** built as part of the Slooze take-home challenge.

---

## Tech Stack

* **Backend:** NestJS
* **API:** GraphQL
* **Database:** Prisma + SQLite
* **Authorization:** Role-Based Access Control (RBAC) + Country Restriction (ReBAC)

---

## Features Implemented

### Core Features

* View restaurants & menu items
* Create order (add food items)
* Checkout & payment
* Cancel order
* Add / modify payment methods

---

## Role-Based Access Control (RBAC)

| Feature          | Admin | Manager | Member |
| ---------------- | ----- | ------- | ------ |
| View restaurants | ✅     | ✅       | ✅      |
| Create order     | ✅     | ✅       | ✅      |
| Checkout         | ✅     | ✅       | ❌      |
| Cancel order     | ✅     | ✅       | ❌      |
| Payment method   | ✅     | ❌       | ❌      |

---

## Country-Based Access (ReBAC)

Users can only access data belonging to their assigned country.

Example:

* India users → only see India restaurants
* USA users → only see USA restaurants

Implemented using Prisma filtering:

where: { country: user.country }


---

## GraphQL APIs

### Queries

query {
  restaurants
}
---
### Mutations

mutation {
  createOrder
}

mutation {
  checkout
}

mutation {
  cancelOrder
}

mutation {
  addPaymentMethod
}
---

### Setup Instructions

bash
# Install dependencies
npm install

# Setup database
npx prisma migrate dev

# Run project
npm run start:dev

---

## Run Application

Open:

http://localhost:3000/graphql

npx prisma studio (UI)

---

## Testing

* Use GraphQL Playground to test queries & mutations
* Modify user roles inside resolver to simulate different users

---

### Screenshots
* GraphQL queries working
* RBAC restrictions
* Prisma database data
<img width="1470" height="956" alt="Screenshot 2026-03-22 at 6 43 56 PM" src="https://github.com/user-attachments/assets/0fe11cb0-4efb-4da4-942d-31a8ef03751c" />
<img width="1470" height="956" alt="Screenshot 2026-03-22 at 6 44 07 PM" src="https://github.com/user-attachments/assets/4b617638-94dc-4a4f-bded-29313f98691c" />
<img width="1470" height="956" alt="Screenshot 2026-03-22 at 6 44 28 PM" src="https://github.com/user-attachments/assets/7f3b8692-889d-4399-94f0-87b9033479bb" />

---

##  Design Approach

* RBAC implemented at resolver level
* ReBAC (country restriction) enforced at database query level
* Clean separation of:

  * Resolver → access control
  * Service → database logic

---

## Status

✔ Fully functional backend
✔ RBAC implemented
✔ Country restriction implemented
✔ Ready for demo & deployment

---

## Submission

Developed as part of Slooze backend challenge.
