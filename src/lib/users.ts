export interface UserData {
  name: string;
  email: string;
  password: string;
}

const globalForUsers = globalThis as typeof globalThis & {
  __manajemenSiswaUsers?: UserData[];
};

// Shared in-memory storage keeps register and login routes on the same user list.
export const users: UserData[] =
  globalForUsers.__manajemenSiswaUsers ??
  (globalForUsers.__manajemenSiswaUsers = [
    {
      name: "Zufar Sadiy",
      email: "zufarsadiy99@gmail.com",
      password: "guest123",
    },
  ]);
