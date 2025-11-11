import { Request, Response } from "express";
import { UserRepo } from "../repository/UserRepo";
import Authentication from "../utils/Authentication";
import { AuthenticationService } from "../service/Authentication";
import { IUser } from "../types/user";
class UserController {
  async register(req: Request, res: Response) {
    try {
      const { name, surname, username, email, password, phone } = req.body;
      const hashedPassword: string = await Authentication.passwordHash(password);
      const user: IUser = {
        name,
        surname,
        username,
        email,
        password: hashedPassword,
        phone,
      };

      await new UserRepo().save(user);

      res.status(201).json({
        status: "Created",
        message: "✅ User successfully created!",
      });
    } catch (err) {
      console.error("❌ Error creating user:", err);
      res.status(500).json({
        status: "Internal Server Error",
        message: "Failed to create user: " + err,
      });
    }
  }

  async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;

      const token = await new AuthenticationService().login(email, password);

      if (!token) {
          res.status(400).json({
          status: "Bad Request",
          message: "Wrong email or password",
        });
      }

      res.status(200).json({
        status: "OK",
        message: "✅ Successfully logged in",
        token,
      });
    } catch (error) {
      console.error("❌ Error during login:", error);
      res.status(500).json({
        status: "Internal Server Error",
        message: "Internal Server Error: " + error,
      });
    }
  }
}

export default new UserController();
