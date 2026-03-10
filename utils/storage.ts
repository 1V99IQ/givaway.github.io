import { db } from "./mockFirebase";
import type { User, DeletedUserRecord } from "../types";

export function registerUser(data: any): User {
  // Check duplicates
  const users = db.collection("users").get();
  const duplicate = users.find(
    (u: any) => u.email === data.email || u.phone === data.phone
  );
  
  if (duplicate) {
    throw new Error("User with this email or phone already exists.");
  }

  return db.collection("users").add({
    ...data,
    timestamp: Date.now(),
  });
}

export function getAllUsers(): User[] {
  return db.collection("users").get();
}

export function deleteUser(userId: string, reason: string, deletedBy: string) {
  const users = db.collection("users").get();
  const userToDelete = users.find((u: any) => u.id === userId);
  
  if (userToDelete) {
    // Log to suspicious activity
    db.collection("deleted_users").add({
      id: `del_${Date.now()}`,
      user: userToDelete,
      reason,
      deletedBy,
      deletedAt: Date.now(),
    });
    
    // Remove from active users
    db.collection("users").delete(userId);
  }
}

export function getSuspiciousActivity(): DeletedUserRecord[] {
  return db.collection("deleted_users").get();
}