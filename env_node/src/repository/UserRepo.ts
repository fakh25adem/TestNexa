// src/repository/UserRepo.ts
import { db } from "../config/database";
import { user } from "../models/User";
import { FindUser, IUser } from "../types/user";
import { eq } from "drizzle-orm";


export interface IUserRepo {
  save(newUser: IUser): Promise<void>;
}

export class UserRepo implements IUserRepo {
  async save(newUser: IUser): Promise<void> {
    try {
      await db.insert(user).values({
        name: newUser.name,
        surname: newUser.surname,
        username: newUser.username,
        email: newUser.email,
        password: newUser.password,
        phone: newUser.phone,
      });
      console.log("✅ User successfully inserted!");
    } catch (err) {
      throw new Error("❌ Failed to create user: " + err);
    }
  }

    async findByEmail(email: string): Promise<FindUser | null> {
    try {
      const result = await db
        .select({
          userId: user.userId,
          email: user.email,
          password: user.password,
        })
        .from(user)
        .where(eq(user.email, email));

      if (result.length === 0) {
        return null;
      }

      return result[0];
    } catch (err) {
      throw new Error("❌ Error fetching user by email: " + err);
    }
  }
}
