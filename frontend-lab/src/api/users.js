const BASE_URL = "https://jsonplaceholder.typicode.com";

async function request(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, options);

  if (!response.ok) {
    throw new Error(`HTTP Error: ${response.status}`);
  }

  return response.json();
}

export const fetchUsers = () => request("/users");

export const fetchUser = (id) => request(`/users/${id}`);

export const createUser = (user) =>
  request("/users", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  });