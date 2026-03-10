/**
 * Mock Firebase Implementation
 * Simulates Firestore and Auth using localStorage for a runnable, serverless demo.
 */

const DB_PREFIX = "firebase_mock_";

// Collections
export const db = {
  collection: (name: string) => ({
    add: (data: any) => {
      const key = `${DB_PREFIX}${name}`;
      const items = JSON.parse(localStorage.getItem(key) || "[]");
      const newItem = { id: `doc_${Date.now()}_${Math.random()}`, ...data };
      items.push(newItem);
      localStorage.setItem(key, JSON.stringify(items));
      return newItem;
    },
    get: () => {
      const key = `${DB_PREFIX}${name}`;
      return JSON.parse(localStorage.getItem(key) || "[]");
    },
    delete: (id: string) => {
      const key = `${DB_PREFIX}${name}`;
      const items = JSON.parse(localStorage.getItem(key) || "[]");
      const filtered = items.filter((item: any) => item.id !== id);
      localStorage.setItem(key, JSON.stringify(filtered));
    },
    update: (id: string, updates: any) => {
      const key = `${DB_PREFIX}${name}`;
      const items = JSON.parse(localStorage.getItem(key) || "[]");
      const index = items.findIndex((item: any) => item.id === id);
      if (index !== -1) {
        items[index] = { ...items[index], ...updates };
        localStorage.setItem(key, JSON.stringify(items));
      }
    },
    clear: () => {
      localStorage.removeItem(`${DB_PREFIX}${name}`);
    }
  })
};

export const auth = {
  signIn: (username: string, password: string) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const admins = db.collection("admins").get();
        const admin = admins.find((a: any) => a.username === username && a.password === password);
        if (admin) resolve(admin);
        else reject("Invalid credentials");
      }, 500); // Simulate network delay
    });
  }
};