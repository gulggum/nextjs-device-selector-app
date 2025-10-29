export const fetchUser = () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ name: "이희연" }), 2000);
  });
};
