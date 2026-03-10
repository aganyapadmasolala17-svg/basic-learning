import React from "react";
import UserCard from "./components/UserCard";

function App() {

  const users = [
    { name: "Rahul", age: 24, city: "Hyderabad" },
    { name: "Anita", age: 22, city: "Bangalore" },
    { name: "Ravi", age: 25, city: "Chennai" },
    { name: "Pooja", age: 23, city: "Mumbai" },
    { name: "Arjun", age: 26, city: "Delhi" }
  ];

  return (
    <div>
      <h1>User List</h1>

      {users.map((user, index) => (
        <UserCard
          name={user.name}
          age={user.age}
          city={user.city}
        />
      ))}

    </div>
  );
}

export default App;