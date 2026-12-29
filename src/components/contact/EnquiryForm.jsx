"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { office } from "@/components/shared/office";
import { getEnquiryDefaults } from "../../../public/navigation.js";

const quoteFieldClasses = `
  grid gap-[7px] min-w-0 text-[#213b55] text-[length:.9375rem] font-bold [&_small]:text-[#435d76]
  [&_small]:text-[length:.835rem] [&_small]:font-medium [&_small]:leading-[1.35] [&_input]:min-h-[46px]
  [&_select]:min-h-[46px] [&_textarea]:min-h-[114px] [&_textarea]:[resize:vertical]
  [&_:is(input,select,textarea)]:block [&_:is(input,select,textarea)]:w-full
  [&_:is(input,select,textarea)]:min-w-0 [&_:is(input,select,textarea)]:py-2.5
  [&_:is(input,select,textarea)]:px-3 [&_:is(input,select,textarea)]:[border:1px_solid_#a5b7d0]
  [&_:is(input,select,textarea)]:rounded-[6px] [&_:is(input,select,textarea)]:bg-white
  [&_:is(input,select,textarea)]:text-ink [&_:is(input,select,textarea)]:[font-family:inherit]
  [&_:is(input,select,textarea)]:font-medium [&_:is(input,select,textarea)]:text-[length:1rem]
`;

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
      <div className="quote-fields grid gap-[15px]">
        <label className={`quote-field ${quoteFieldClasses}`}>Name
          <input name="name" autoComplete="name" maxLength={100} required />
        </label>
        <label className={`quote-field ${quoteFieldClasses}`}>Email
          <input name="email" type="email" autoComplete="email" maxLength={180} required />
        </label>
        <label className={`quote-field ${quoteFieldClasses}`}>
          <span>Mobile number <small>(optional)</small></span>
          <input name="phone" type="tel" autoComplete="tel" maxLength={40} />
        </label>
        <label className={`quote-field ${quoteFieldClasses}`}>
          <span>Company <small>(optional)</small></span>
          <input name="company" autoComplete="organization" maxLength={120} />
        </label>
        <label className={`quote-field ${quoteFieldClasses}`}>I’m interested in
          <select name="interest" defaultValue={interest} required>
            <option value="" disabled>Choose an option</option>
            <option>Submersible pumps</option>
            <option>Motors</option>
            <option>Investment castings</option>
            <option>General enquiry</option>
          </select>
        </label>
        <label className={`quote-field ${quoteFieldClasses}`}>Requirements
          <small>Include the application, model or part details, and quantity if you know them.</small>
          <textarea name="requirements" defaultValue={requirements} maxLength={1000} required />
        </label>
      </div>
      <button className="
        quote-submit min-h-[48px] mt-4.5 py-3 px-5 [border:1px_solid_transparent] rounded-[7px] bg-bronex-blue
        text-[#f8fbff] [font-family:inherit] font-[750] leading-[1.25] cursor-pointer
        [transition:background_.2s_ease] [&:hover]:bg-[#2d518d] [&:disabled]:cursor-default
        [&:disabled]:opacity-55
      " type="submit" disabled={disabled}>Prepare email</button>
      <p className="quote-note [margin:10px_0_0] text-[#435d76] text-[length:.875rem] leading-[1.45]">Review the draft and send it from your email app.</p>
      {draft && (
        <div className="
          quote-draft mt-[15px] py-3 px-3.5 [border:1px_solid_#a8cfe4] rounded-[7px] bg-[#edf7fc] text-[#1a485f]
          text-[length:.9375rem] [&_p]:[margin:0_0_5px] [&_a]:text-[#163f57] [&_a]:font-[770]
          [&_a]:underline-offset-[3px]
        " id="quote-draft">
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
