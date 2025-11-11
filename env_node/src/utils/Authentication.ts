import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import {Payload}  from "../types/payload";
class Authentication {
  public static passwordHash(password: string): Promise<string> {
    return bcrypt.hash(password, 10);
  }
  public static async passwordCompare(
    text: string,
    encryptedText: string
  ): Promise<boolean> {
    return await bcrypt.compare(text, encryptedText);
  }
  public static generateToken(
    email: string,
    userId: any,
   
  ): string {
    let secretKey =''
      if(process.env.JWT_SECRET_KEY){
       secretKey =process.env.JWT_SECRET_KEY ;
      }
    const payload: Payload = {
      email: email,
      userId: userId,
    };
    const option = { expiresIn:1800};
    return jwt.sign(payload, secretKey, option);
  }
  public static validateToken(token: string): Payload | null {
    try {
      let secretKey =''
      if(process.env.JWT_SECRET_KEY){
       secretKey =process.env.JWT_SECRET_KEY ;
       return jwt.verify(token, secretKey) as Payload;
      }

      return null;
    } catch (err) {
      return null;
    }
  }
}
export default Authentication;
