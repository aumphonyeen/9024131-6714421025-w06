import mysql from "mysql2/promise";
import { ServiceRequest } from "./types";

const pool = mysql.createPool({
  host: process.env.DB_HOST ?? "localhost",
  port: Number(process.env.DB_PORT ?? "3306"),
  user: process.env.DB_USER ?? "root",
  password: process.env.DB_PASSWORD ?? "",
  database: process.env.DB_NAME ?? "Form_Uni",
  waitForConnections: true,
  connectionLimit: 10,
});

type RequestRow = mysql.RowDataPacket & {
  id: number;
  requester_name: string;
  requester_id: string;
  requester_type: ServiceRequest["requesterType"];
  faculty: string;
  department: string | null;
  service_type: ServiceRequest["serviceType"];
  subject: string;
  description: string;
  preferred_date: string | Date | null;
  email: string;
  phone: string | null;
  status: ServiceRequest["status"];
  created_at: Date;
  updated_at: Date;
};

function toServiceRequest(row: RequestRow): ServiceRequest {
  const preferredDate =
    row.preferred_date instanceof Date
      ? `${row.preferred_date.getFullYear()}-${String(row.preferred_date.getMonth() + 1).padStart(2, "0")}-${String(row.preferred_date.getDate()).padStart(2, "0")}`
      : row.preferred_date ?? undefined;

  return {
    id: row.id,
    requesterName: row.requester_name,
    requesterId: row.requester_id,
    requesterType: row.requester_type,
    faculty: row.faculty,
    department: row.department ?? undefined,
    serviceType: row.service_type,
    subject: row.subject,
    description: row.description,
    preferredDate,
    email: row.email,
    phone: row.phone ?? undefined,
    status: row.status,
    createdAt: row.created_at.toISOString(),
    updatedAt: row.updated_at.toISOString(),
  };
}

export async function readRequests(): Promise<ServiceRequest[]> {
  const [rows] = await pool.query<RequestRow[]>(
    "SELECT * FROM service_requests ORDER BY id DESC"
  );
  return rows.map(toServiceRequest);
}

export async function readRequest(id: number): Promise<ServiceRequest | undefined> {
  const [rows] = await pool.query<RequestRow[]>(
    "SELECT * FROM service_requests WHERE id = ?",
    [id]
  );
  return rows[0] ? toServiceRequest(rows[0]) : undefined;
}

export async function createRequest(
  input: Omit<ServiceRequest, "id" | "status" | "createdAt" | "updatedAt">
): Promise<ServiceRequest> {
  const [result] = await pool.execute(
    `INSERT INTO service_requests
      (requester_name, requester_id, requester_type, faculty, department,
       service_type, subject, description, preferred_date, email, phone)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      input.requesterName,
      input.requesterId,
      input.requesterType,
      input.faculty,
      input.department ?? null,
      input.serviceType,
      input.subject,
      input.description,
      input.preferredDate ?? null,
      input.email,
      input.phone ?? null,
    ]
  );

  const insertResult = result as mysql.ResultSetHeader;
  const created = await readRequest(insertResult.insertId);
  if (!created) throw new Error("Created request could not be read.");
  return created;
}
