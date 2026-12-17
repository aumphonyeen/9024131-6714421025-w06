"use client";

import { FormEvent, useEffect, useState } from "react";

type RequestRow = {
  id: number;
  requesterName: string;
  requesterId: string;
  requesterType: string;
  faculty: string;
  department?: string;
  serviceType: string;
  subject: string;
  description: string;
  preferredDate?: string;
  email: string;
  phone?: string;
  status: string;
  createdAt: string;
};

const initialForm = {
  requesterName: "",
  requesterId: "",
  requesterType: "student",
  faculty: "",
  department: "",
  serviceType: "document",
  subject: "",
  description: "",
  preferredDate: "",
  email: "",
  phone: "",
};

export default function Home() {
  const [form, setForm] = useState(initialForm);
  const [rows, setRows] = useState<RequestRow[]>([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadRows() {
    const response = await fetch("/api/service-requests");
    const body = await response.json();
    if (response.ok) setRows(body.data);
  }

  useEffect(() => {
    loadRows();
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const response = await fetch("/api/service-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const body = await response.json();
      if (!response.ok) {
        setMessage(body.error?.message ?? "ไม่สามารถบันทึกข้อมูลได้");
        return;
      }
      setMessage(`บันทึกสำเร็จ (หมายเลข ${body.data.id})`);
      setForm(initialForm);
      await loadRows();
    } catch {
      setMessage("เชื่อมต่อระบบไม่สำเร็จ");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="container">
      <h1>ระบบคำขอบริการมหาวิทยาลัย</h1>
      <p className="subtitle">บันทึกคำขอภายในมหาวิทยาลัยและติดตามรายการที่ส่งแล้ว</p>

      <section className="panel">
        <h2>แบบฟอร์มคำขอ</h2>
        <form onSubmit={submit} className="form-grid">
          <label>ชื่อผู้ยื่นคำขอ *<input required value={form.requesterName} onChange={(e) => setForm({ ...form, requesterName: e.target.value })} /></label>
          <label>รหัสนักศึกษา/บุคลากร *<input required value={form.requesterId} onChange={(e) => setForm({ ...form, requesterId: e.target.value })} /></label>
          <label>ประเภทผู้ยื่น *<select value={form.requesterType} onChange={(e) => setForm({ ...form, requesterType: e.target.value })}><option value="student">นักศึกษา</option><option value="staff">บุคลากร</option><option value="lecturer">อาจารย์</option><option value="external">บุคคลภายนอก</option></select></label>
          <label>คณะ/หน่วยงาน *<input required value={form.faculty} onChange={(e) => setForm({ ...form, faculty: e.target.value })} /></label>
          <label>ภาควิชา/ฝ่ายงาน<input value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} /></label>
          <label>ประเภทบริการ *<select value={form.serviceType} onChange={(e) => setForm({ ...form, serviceType: e.target.value })}><option value="document">เอกสาร</option><option value="facility">สถานที่/อาคาร</option><option value="it">เทคโนโลยีสารสนเทศ</option><option value="academic">การศึกษา</option><option value="other">อื่น ๆ</option></select></label>
          <label className="span-2">เรื่อง *<input required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} /></label>
          <label className="span-2">รายละเอียด *<textarea required rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></label>
          <label>วันที่ต้องการใช้บริการ<input type="date" value={form.preferredDate} onChange={(e) => setForm({ ...form, preferredDate: e.target.value })} /></label>
          <label>อีเมล *<input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
          <label>โทรศัพท์<input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></label>
          <div className="actions"><button disabled={loading} type="submit">{loading ? "กำลังบันทึก..." : "บันทึกคำขอ"}</button>{message && <span role="status">{message}</span>}</div>
        </form>
      </section>

      <section className="panel">
        <h2>ตารางคำขอทั้งหมด</h2>
        <div className="table-wrap">
          <table>
            <thead><tr><th>ID</th><th>วันที่</th><th>ผู้ยื่นคำขอ</th><th>หน่วยงาน</th><th>ประเภทบริการ</th><th>เรื่อง</th><th>สถานะ</th></tr></thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id}><td>{row.id}</td><td>{new Date(row.createdAt).toLocaleDateString("th-TH")}</td><td>{row.requesterName}<br /><small>{row.requesterId}</small></td><td>{row.faculty}</td><td>{row.serviceType}</td><td>{row.subject}</td><td>{row.status}</td></tr>
              ))}
              {rows.length === 0 && <tr><td colSpan={7} className="empty">ยังไม่มีข้อมูลคำขอ</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
