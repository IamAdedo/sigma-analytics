"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const EMPTY = {
  title: "",
  slug: "",
  problem: "",
  summary: "",
  result: "",
  tags: "",
  bars: "38, 55, 47, 70, 82, 100",
  chart: "teal",
  order_index: 0,
  is_published: true,
  metrics: [{ value: "", label: "" }],
  body: "",
};

function slugify(text) {
  return text.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

export default function ProjectForm({ initial }) {
  const router = useRouter();
  const isNew = !initial?.id;
  const [fields, setFields] = useState(() =>
    initial
      ? {
          ...EMPTY,
          ...initial,
          tags: (initial.tags || []).join(", "),
          bars: (initial.bars || []).join(", "),
          metrics: initial.metrics?.length ? initial.metrics : [{ value: "", label: "" }],
          body: (initial.body || []).join("\n\n"),
        }
      : EMPTY
  );
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const set = (key) => (e) =>
    setFields((f) => ({ ...f, [key]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));

  function setMetric(i, key, value) {
    setFields((f) => {
      const metrics = f.metrics.map((m, idx) => (idx === i ? { ...m, [key]: value } : m));
      return { ...f, metrics };
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    const payload = { ...fields, slug: fields.slug || slugify(fields.title) };
    try {
      const res = await fetch(isNew ? "/api/admin/projects" : `/api/admin/projects/${initial.id}`, {
        method: isNew ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        throw new Error(json.message || `Save failed (${res.status}).`);
      }
      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <form className="contact-form admin-form" onSubmit={handleSubmit}>
      <label>
        Title <input value={fields.title} onChange={set("title")} required />
      </label>
      <div className="form-row">
        <label>
          Slug (URL){" "}
          <input
            value={fields.slug}
            onChange={set("slug")}
            placeholder={slugify(fields.title) || "auto-from-title"}
            pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
          />
        </label>
        <label>
          Order <input type="number" value={fields.order_index} onChange={set("order_index")} />
        </label>
      </div>
      <p className="form-note" style={{ marginTop: "-0.4rem" }}>
        Lower order shows first on the homepage. Slug becomes /work/&lt;slug&gt;.
      </p>

      <label>
        Problem (one line) <input value={fields.problem} onChange={set("problem")} />
      </label>
      <label>
        Summary <textarea rows="3" value={fields.summary} onChange={set("summary")} />
      </label>
      <label>
        Result <textarea rows="2" value={fields.result} onChange={set("result")} />
      </label>
      <label>
        Body paragraphs (separate paragraphs with a blank line)
        <textarea rows="8" value={fields.body} onChange={set("body")} />
      </label>

      <fieldset className="metrics-editor">
        <legend>Metrics</legend>
        {fields.metrics.map((m, i) => (
          <div className="form-row" key={i}>
            <input
              aria-label={`Metric ${i + 1} value`}
              placeholder="Value e.g. 6 → 1"
              value={m.value}
              onChange={(e) => setMetric(i, "value", e.target.value)}
            />
            <input
              aria-label={`Metric ${i + 1} label`}
              placeholder="Label"
              value={m.label}
              onChange={(e) => setMetric(i, "label", e.target.value)}
            />
            <button
              type="button"
              className="btn btn-ghost-dark btn-small"
              onClick={() => setFields((f) => ({ ...f, metrics: f.metrics.filter((_, idx) => idx !== i) }))}
            >
              Remove
            </button>
          </div>
        ))}
        <button
          type="button"
          className="btn btn-ghost-dark btn-small"
          onClick={() => setFields((f) => ({ ...f, metrics: [...f.metrics, { value: "", label: "" }] }))}
        >
          + Add metric
        </button>
      </fieldset>

      <div className="form-row">
        <label>
          Tags (comma separated) <input value={fields.tags} onChange={set("tags")} />
        </label>
        <label>
          Chart colour
          <select value={fields.chart} onChange={set("chart")}>
            <option value="teal">Teal</option>
            <option value="amber">Amber</option>
            <option value="violet">Violet</option>
          </select>
        </label>
      </div>
      <label>
        Chart bars (0–100, comma separated) <input value={fields.bars} onChange={set("bars")} />
      </label>
      <label className="checkbox-row">
        <input type="checkbox" checked={Boolean(fields.is_published)} onChange={set("is_published")} />
        Published (visible on the public site)
      </label>

      {error && (
        <p className="form-status error" role="alert">{error}</p>
      )}
      <div className="form-actions">
        <button className="btn btn-primary" type="submit" disabled={busy}>
          {busy ? "Saving…" : isNew ? "Create case study" : "Save changes"}
        </button>
      </div>
    </form>
  );
}
