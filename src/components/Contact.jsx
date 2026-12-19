import { useState } from 'react'

const initial = { name: '', phone: '', email: '', eventType: 'Wedding', date: '', guests: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initial)
  const [sent, setSent] = useState(false)

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    // TODO: connect to your backend / Supabase / email service.
    console.log('Enquiry:', form)
    setSent(true)
    setForm(initial)
  }

  const field = 'w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 outline-none transition focus:border-gold'

  return (
    <section id="contact" className="bg-night px-5 py-24">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
        <div className="reveal">
          <p className="text-sm uppercase tracking-[0.3em] text-gold">Let's talk</p>
          <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">Plan your event with us</h2>
          <p className="mt-5 max-w-md text-white/65">Tell us a little about your event and we'll get back with ideas and a quote within 24 hours.</p>
          <ul className="mt-8 space-y-3 text-white/80">
            <li>📍 Nagpur, Maharashtra</li>
            <li>📞 +91 00000 00000</li>
            <li>✉️ hello@unicornevent.example</li>
          </ul>
        </div>
        <form onSubmit={submit} className="reveal grid gap-4 rounded-2xl border border-white/10 bg-ink/60 p-6 sm:grid-cols-2">
          <input required name="name" value={form.name} onChange={update} placeholder="Your name" className={field} />
          <input required name="phone" value={form.phone} onChange={update} placeholder="Phone" className={field} />
          <input type="email" name="email" value={form.email} onChange={update} placeholder="Email" className={`${field} sm:col-span-2`} />
          <select name="eventType" value={form.eventType} onChange={update} className={field}>
            {['Wedding', 'Corporate', 'Concert', 'Birthday / Social', 'Exhibition', 'Other'].map((o) => (
              <option key={o} className="bg-ink">{o}</option>
            ))}
          </select>
          <input type="date" name="date" value={form.date} onChange={update} className={field} />
          <input type="number" min="1" name="guests" value={form.guests} onChange={update} placeholder="Expected guests" className={`${field} sm:col-span-2`} />
          <textarea rows="4" name="message" value={form.message} onChange={update} placeholder="Tell us about your event" className={`${field} sm:col-span-2`} />
          <button className="rounded-full bg-gold px-8 py-3 font-semibold text-ink transition hover:brightness-110 sm:col-span-2">Send Enquiry</button>
          {sent && <p className="text-sm text-gold sm:col-span-2">Thank you! We'll contact you shortly.</p>}
        </form>
      </div>
    </section>
  )
}
