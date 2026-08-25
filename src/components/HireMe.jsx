import { useState } from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";

const email = "alademehinsamuel@gmail.com";

export default function HireMe() {
  const [sent, setSent] = useState(false);

  return (
    <section className="hire-section" id="hire-me" aria-labelledby="hire-title">
      <div className="hire-intro">
        <span className="eyebrow">Let&apos;s work together</span>
        <h2 id="hire-title">Have a product worth building?</h2>
        <p>Tell me what you&apos;re making, where you are in the process, and what a great outcome looks like. I&apos;ll get back to you at {email}.</p>
      </div>
      <motion.form
        className="hire-form"
        action={`https://formsubmit.co/${email}`}
        method="POST"
        onSubmit={() => setSent(true)}
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
      >
        <input type="hidden" name="_subject" value="New project enquiry from SamuelDoo portfolio" />
        <input type="hidden" name="_next" value={`${window.location.origin}/#hire-me`} />
        <input type="hidden" name="_captcha" value="false" />
        <label>What are you building?<textarea name="project" required placeholder="A short note about the product or problem..." /></label>
        <div className="form-row">
          <label>Your name<input name="name" required placeholder="Jane Smith" /></label>
          <label>Your email<input type="email" name="email" required placeholder="jane@company.com" /></label>
        </div>
        <div className="form-footer">
          <button className="button button-primary" type="submit">Send enquiry <FiArrowUpRight aria-hidden="true" /></button>
          {sent && <span className="form-status" role="status">Opening a secure handoff to my inbox…</span>}
        </div>
      </motion.form>
    </section>
  );
}
