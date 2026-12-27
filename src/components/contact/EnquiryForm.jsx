"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { office } from "@/components/shared/office";
import { getEnquiryDefaults } from "../../../public/navigation.js";

function createDraft(form) {
  const fields = new FormData(form);
  const read = key => fields.get(key).trim();
  const topic = read("interest");
  const body = [
    "Name: " + read("name"),
    "Email: " + read("email"),
    "Mobile: " + (read("phone") || "Not provided"),
    "Company: " + (read("company") || "Not provided"),
    "Enquiry: " + topic,
    "",
    read("requirements"),
  ].join("\r\n");

  return "mailto:" + office.email + "?subject=" + encodeURIComponent("Bronex enquiry: " + topic)
    + "&body=" + encodeURIComponent(body);
}

function DraftForm({ interest = "", requirements = "", disabled = false }) {
  const [draft, setDraft] = useState("");
  const draftLink = useRef(null);

  useEffect(() => {
    if (draft) draftLink.current.focus();
  }, [draft]);

  function prepare(event) {
    event.preventDefault();
    setDraft(createDraft(event.currentTarget));
  }

  return (
    <form id="quote-form" method="post" onSubmit={prepare} onChange={() => setDraft("")}>
      <div className="quote-fields">
        <label className="quote-field">Name
          <input name="name" autoComplete="name" maxLength={100} required />
        </label>
        <label className="quote-field">Email
          <input name="email" type="email" autoComplete="email" maxLength={180} required />
        </label>
        <label className="quote-field">
          <span>Mobile number <small>(optional)</small></span>
          <input name="phone" type="tel" autoComplete="tel" maxLength={40} />
        </label>
        <label className="quote-field">
          <span>Company <small>(optional)</small></span>
          <input name="company" autoComplete="organization" maxLength={120} />
        </label>
        <label className="quote-field">I’m interested in
          <select name="interest" defaultValue={interest} required>
            <option value="" disabled>Choose an option</option>
            <option>Submersible pumps</option>
            <option>Motors</option>
            <option>Investment castings</option>
            <option>General enquiry</option>
          </select>
        </label>
        <label className="quote-field">Requirements
          <small>Include the application, model or part details, and quantity if you know them.</small>
          <textarea name="requirements" defaultValue={requirements} maxLength={1000} required />
        </label>
      </div>
      <button className="quote-submit" type="submit" disabled={disabled}>Prepare email</button>
      <p className="quote-note">Review the draft and send it from your email app.</p>
      {draft && (
        <div className="quote-draft" id="quote-draft">
          <p role="status">Your enquiry draft is ready.</p>
          <a ref={draftLink} id="quote-draft-link" href={draft}>Open email draft</a>
        </div>
      )}
    </form>
  );
}

function PrefilledForm() {
  const params = useSearchParams();
  const defaults = getEnquiryDefaults(params);
  return <DraftForm key={params.toString()} {...defaults} />;
}

export default function EnquiryForm() {
  return (
    <Suspense fallback={<DraftForm disabled />}>
      <PrefilledForm />
    </Suspense>
  );
}
