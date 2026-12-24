"use client";

import { useEffect, useState } from "react";
import { destinations, type Announcement } from "@/lib/announcement";

export default function AnnouncementEditor() {
  const [content, setContent] = useState<Announcement>();
  const [notice, setNotice] = useState("");
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    fetch("/api/announcement").then(async res => {
      if (!res.ok) throw new Error();
      setContent(await res.json());
    }).catch(() => setNotice("Could not load the current announcement. Please reload."));
  }, []);

  return (
    <section className="studio-area">
      <h2 className="font-editorial text-5xl">Announcement</h2>
      <p className="mt-3 text-sm text-muted">Visitors see this update in a welcome window each time they open the site.</p>
      {content && <form className="studio-form mt-6 max-w-xl" onChange={() => setNotice("")} onSubmit={async event => {
        event.preventDefault();
        setSaving(true);
        try {
          const res = await fetch("/api/announcement", {
            method: "PUT", headers: { "Content-Type": "application/json" },
            body: JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))),
          });
          const result = await res.json();
          setNotice(res.ok ? "Published on your portfolio." : result.error);
        } catch { setNotice("Publishing failed. Please try again."); }
        finally { setSaving(false); }
      }}>
        <label>Title<input required name="title" maxLength={60} defaultValue={content.title} /></label>
        <label>Message<textarea required rows={4} name="message" maxLength={200} defaultValue={content.message} /></label>
        <label>Media URL<input required name="mediaUrl" maxLength={500} defaultValue={content.mediaUrl} placeholder="/media/announcement.png" /></label>
        <label>Media type<select name="mediaType" defaultValue={content.mediaType}>
          <option value="image">Image</option>
          <option value="video">Video</option>
        </select></label>
        <label>Link to<select name="target" defaultValue={content.target}>
          {Object.entries(destinations).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select></label>
        <button className="studio-button" disabled={saving}>{saving ? "Publishing…" : "Publish announcement"}</button>
      </form>}
      <p className="mt-4" role="status">{notice}</p>
    </section>
  );
}
