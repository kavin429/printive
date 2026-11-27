import "server-only";

import { io } from "next/cache";
import mysql, { type ResultSetHeader } from "mysql2/promise";

type QueryParams =
  | Array<string | number | null | undefined | boolean | Date>
  | Record<string, string | number | null | undefined>;

const globalForDb = globalThis as typeof globalThis & { printivePool?: mysql.Pool };

const pool =
  globalForDb.printivePool ??
  mysql.createPool({
    host: process.env.DB_HOST ?? "127.0.0.1",
    port: Number(process.env.DB_PORT ?? 3306),
    user: process.env.DB_USER ?? "root",
    password: process.env.DB_PASSWORD ?? "",
    database: process.env.DB_NAME ?? "printive",
    waitForConnections: true,
    connectionLimit: 10,
    charset: "utf8mb4",
  });

if (process.env.NODE_ENV !== "production") globalForDb.printivePool = pool;

export async function query<T>(sql: string, params: QueryParams = []): Promise<T> {
  await io();
  const [rows] = await pool.execute(sql, params as never);
  return rows as T;
}

export async function execute(sql: string, params: QueryParams = []): Promise<ResultSetHeader> {
  await io();
  const [result] = await pool.execute(sql, params as never);
  return result as ResultSetHeader;
}

export async function transaction<T>(work: (connection: mysql.PoolConnection) => Promise<T>) {
  await io();
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    const result = await work(connection);
    await connection.commit();
    return result;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}
