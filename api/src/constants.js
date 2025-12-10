const USERS = [
  {
    id: 1,
    username: "Alice",
    email: "alice@example.com",
    password_hash: "hashed_password_1",
    created_at: "2024-06-01T10:00:00Z",
  },
  {
    id: 2,
    username: "Bob",
    email: "bob@example.com",
    password_hash: "hashed_password_2",
    created_at: "2024-06-02T11:30:00Z",
  },
];

const CATEGORIES = [
  { id: 1, name: "Groceries" },
  { id: 2, name: "Leisure" },
  { id: 3, name: "Electronics" },
  { id: 4, name: "Utilities" },
  { id: 5, name: "Clothing" },
  { id: 6, name: "Health" },
  { id: 7, name: "Others" },
];

const EXPANSES = [
  {
    id: 1,
    user_id: 1,
    description: "Grocery shopping",
    amount: 50.0,
    date: "2024-06-15",
    category_id: 1,
  },
  {
    id: 2,
    user_id: 1,
    description: "Movie night",
    amount: 15.0,
    date: "2024-06-14",
    category_id: 2,
  },
  {
    id: 3,
    user_id: 1,
    description: "New headphones",
    amount: 80.0,
    date: "2024-06-13",
    category_id: 3,
  },
];

const JWT_TOKENS = [
  {
    id: 1,
    token: "sample_jwt_token_1",
    user_id: 1,
    created_at: "2024-06-10T09:00:00Z",
    expires_at: "2024-07-10T09:00:00Z",
  },
  {
    id: 2,
    token: "sample_jwt_token_2",
    user_id: 2,
    created_at: "2024-06-11T10:30:00Z",
    expires_at: "2024-07-11T10:30:00Z",
  },
];

export { CATEGORIES, USERS, EXPANSES, JWT_TOKENS };
