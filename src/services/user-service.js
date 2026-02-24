export const registUserService = async (requeast) => {
  const { username, password, name } = requeast;

  if (!username || !password || !name) {
    throw new Error("All fields are required");
  }

  return {
    username,
    name,
  };
};
