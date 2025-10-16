export const getCurrentUser = () => {
  try {
    const user = localStorage.getItem("loggedInUser");
    return user ? JSON.parse(user) : null;
  } catch (error) {
    console.error("Error reading user from storage", error);
    return null;
  }
};

export const loginUser = (email, password) => {
  const users = [
    {
      id: 1,
      email: "user1@example.com",
      password: "password1",
      name: "User One",
    },
    {
      id: 2,
      email: "user2@example.com",
      password: "password2",
      name: "User Two",
    },
  ];

  const foundUser = users.find(
    (u) => u.email === email && u.password === password
  );

  if (foundUser) {
    localStorage.setItem("loggedInUser", JSON.stringify(foundUser));
    return { success: true, user: foundUser };
  } else {
    return { success: false, message: "Invalid email or password" };
  }
};

export const logoutUser = () => {
  localStorage.removeItem("loggedInUser");
};

export const isLoggedIn = () => {
  return !!getCurrentUser();
};
