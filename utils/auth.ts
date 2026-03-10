import { db } from "./mockFirebase";
import type { AdminAccount, CurrentAdmin, Role } from "../types";

const OWNER_CREDENTIALS = {
  username: "veto",
  password: "01008583332y",
  role: "owner" as Role,
};

// Helper to generate random strings
function generateRandomString(length: number): string {
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

// Initialize System
export function initializeSystem() {
  const admins = db.collection("admins").get();
  
  if (admins.length === 0) {
    // Create Owner
    db.collection("admins").add({
      id: "owner_001",
      username: OWNER_CREDENTIALS.username,
      password: OWNER_CREDENTIALS.password,
      role: OWNER_CREDENTIALS.role,
      createdAt: Date.now(),
    });

    // Create 3 Random Admins
    for (let i = 0; i < 3; i++) {
      db.collection("admins").add({
        id: `admin_${Date.now()}_${i}`,
        username: `admin_${generateRandomString(6)}`,
        password: generateRandomString(10),
        role: "admin" as Role,
        createdAt: Date.now(),
      });
    }

    // Create 1 Reviewer
    db.collection("admins").add({
      id: `reviewer_${Date.now()}`,
      username: `reviewer_${generateRandomString(6)}`,
      password: generateRandomString(10),
      role: "reviewer" as Role,
      createdAt: Date.now(),
    });

    console.log("=== SYSTEM INITIALIZED ===");
    const allAdmins = db.collection("admins").get();
    console.table(allAdmins);
  }
}

export function login(username: string, password: string): Promise<CurrentAdmin> {
  return new Promise((resolve, reject) => {
    const admins = db.collection("admins").get();
    const admin = admins.find(
      (a: any) => a.username === username && a.password === password
    );

    if (admin) {
      const session: CurrentAdmin = {
        username: admin.username,
        role: admin.role,
      };
      localStorage.setItem("admin_session", JSON.stringify(session));
      resolve(session);
    } else {
      reject("Invalid username or password");
    }
  });
}

export function getSession(): CurrentAdmin | null {
  const session = localStorage.getItem("admin_session");
  return session ? JSON.parse(session) : null;
}

export function logout() {
  localStorage.removeItem("admin_session");
}

export function getAllAdmins() {
  return db.collection("admins").get();
}

export function createAdmin(username: string, password: string, role: Role) {
  return db.collection("admins").add({
    username,
    password,
    role,
    createdAt: Date.now(),
  });
}

export function deleteAdmin(id: string) {
  db.collection("admins").delete(id);
}