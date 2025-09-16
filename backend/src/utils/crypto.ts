import bcrypt from "bcryptjs";
export const hash = (v: string) => bcrypt.hash(v, 10);
export const compare = (v: string, h: string) => bcrypt.compare(v, h);
