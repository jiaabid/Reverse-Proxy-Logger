import { Router } from "express";
import { getUsers } from "../controllers/users";

export const users = Router();
users.get("/users", getUsers);
