import { UserRepo } from "../repository/UserRepo";
import Authentication from "../utils/Authentication";

interface IAuthentificationService {
  login(email: string, password: string): Promise<string>;
}
export class AuthenticationService implements IAuthentificationService {
  async login(email: string, password: string): Promise<string> {
    const users = await new UserRepo().findByEmail(email);
    if (!users) {
      throw new Error("Bad Request");
    }
    let compare = await Authentication.passwordCompare(
      password,
      users.password
    );
    if (compare) {
      return Authentication.generateToken(
        users.email,
        users.userId,
      );
    }
    return "";
  }
 
}