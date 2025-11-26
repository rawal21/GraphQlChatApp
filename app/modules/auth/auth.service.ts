// src/app/modules/auth/auth.service.ts

import User from "./auth.model"
import bcrypt from "bcryptjs";
import { signToken } from "../../utils/jwt";

class AuthService {
  async register(username: string, password: string) {
    const existing = await User.findOne({ username });
    if (existing) throw new Error("User already exists");

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      username,
      password: hashed,
    });

    const token = signToken({ id: user._id, username });

    return {
      token,
      user: { id: user._id, username: user.username },
    };
  }

  async login(username: string, password: string) {
    const user = await User.findOne({ username });
    if (!user) throw new Error("User not found");

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) throw new Error("Invalid password");

    const token = signToken({ id: user._id, username });

    return {
      token,
      user: { id: user._id, username: user.username },
    };
  }

  async  fetchAllUser(){

    const res = await User.find();
    console.log("the res is in fetchAllUser" , res);
    return res ;
  }
}

export default new AuthService();
