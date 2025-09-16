import 'dotenv/config';

export const config = {
  port: parseInt(process.env.PORT || "4000"),
  mongoUri: process.env.MONGO_URI,
  jwtSecret: process.env.JWT_SECRET || "change-me",
  cookieName: process.env.COOKIE_NAME || "rpl_auth",
  proxyTarget: process.env.PROXY_TARGET || "https://jsonplaceholder.typicode.com",
  corsOrigin: process.env.CORS_ORIGIN || "http://localhost:5173",
};
