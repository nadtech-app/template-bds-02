"use client";

import { site } from "@/lib/data";

// No backend in this clone: the form opens the visitor's mail client addressed to the site email.
export function ContactForm() {
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `Họ tên: ${f.get("name")}\nEmail: ${f.get("email")}\nĐiện thoại: ${f.get("phone")}\n\n${f.get("message")}`;
    window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent("Liên hệ từ website")}&body=${encodeURIComponent(body)}`;
  }
  const field = "w-full rounded border border-black/15 px-3 py-2.5";
  return (
    <form onSubmit={submit} className="grid gap-3 sm:grid-cols-2">
      <input name="name" required placeholder="Họ và tên*" className={field} />
      <input name="email" type="email" required placeholder="Email*" className={field} />
      <input name="phone" required placeholder="Điện thoại*" className={`${field} sm:col-span-2`} />
      <textarea name="message" required rows={5} placeholder="Nội dung*" className={`${field} sm:col-span-2`} />
      <button className="rounded bg-gold py-3 font-semibold text-white uppercase sm:col-span-2">Gửi tin nhắn</button>
    </form>
  );
}
