import { Mail, Phone, MapPin, Github, Linkedin, MessageCircle, Clock, Send, Code2 } from 'lucide-react'
import { useState } from 'react'
import { CONTACT_INFO, OFFICE_HOURS } from '@/config/contact'

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitStatus, setSubmitStatus] = useState('idle')

  const handleSubmit = (e) => {
    e.preventDefault()
    const { name, email, subject, message } = formData
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    )
    window.location.href = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(subject)}&body=${body}`
    setSubmitStatus('success')
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  const contactInfo = [
    { icon: Mail, label: 'Email', value: CONTACT_INFO.email, link: `mailto:${CONTACT_INFO.email}` },
    { icon: Phone, label: 'Phone', value: CONTACT_INFO.phoneDisplay, link: `tel:${CONTACT_INFO.phone}` },
    { icon: MapPin, label: 'Location', value: CONTACT_INFO.location },
    { icon: Clock, label: 'Time Zone', value: CONTACT_INFO.timezone },
  ]

  const socialLinks = [
    { icon: Github, label: 'GitHub', link: CONTACT_INFO.github },
    { icon: Code2, label: 'LeetCode', link: CONTACT_INFO.leetcode },
    { icon: Linkedin, label: 'LinkedIn', link: CONTACT_INFO.linkedin },
    { icon: MessageCircle, label: 'WhatsApp', link: `https://wa.me/${CONTACT_INFO.whatsapp.replace(/\D/g, '')}` },
  ]

  return (
    <div className="min-h-screen pt-24 sm:pt-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto pb-24">
      <div className="mb-10">
        <p className="section-label">Contact</p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-semibold theme-text mb-3">
          Get in Touch
        </h1>
        <p className="theme-text-muted max-w-2xl leading-relaxed">
          Open to software engineering roles, freelance work, and collaborations.
          Send a message and I will respond as soon as possible.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1fr,1.4fr] gap-12 pt-8 border-t border-[var(--color-border)]">
        {/* Hairline-divided directory instead of nested boxes */}
        <div className="space-y-10">
          <div>
            <h2 className="font-mono-meta text-xs uppercase tracking-wider theme-text-subtle mb-3">
              Direct Channels
            </h2>
            <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {contactInfo.map((info) => {
                const Icon = info.icon
                return (
                  <div key={info.label} className="py-3.5 flex items-center gap-3.5">
                    <Icon className="w-4 h-4 theme-accent shrink-0" />
                    <div className="min-w-0">
                      <p className="font-mono-meta text-[11px] uppercase tracking-wider theme-text-subtle">
                        {info.label}
                      </p>
                      {info.link ? (
                        <a href={info.link} className="text-sm sm:text-base theme-text hover:theme-accent transition-colors break-all">
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-sm sm:text-base theme-text">{info.value}</p>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div>
            <h2 className="font-mono-meta text-xs uppercase tracking-wider theme-text-subtle mb-3">
              Profiles
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary text-sm py-2 px-3.5"
                  >
                    <Icon className="w-4 h-4 theme-accent" />
                    <span>{social.label}</span>
                  </a>
                )
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-[var(--color-border)]">
            <h2 className="font-mono-meta text-xs uppercase tracking-wider theme-text-subtle mb-2.5">
              Availability
            </h2>
            <div className="space-y-1.5 theme-text-muted text-sm">
              <p>{OFFICE_HOURS.weekday}</p>
              <p>{OFFICE_HOURS.saturday}</p>
              <p>{OFFICE_HOURS.sunday}</p>
            </div>
          </div>
        </div>

        {/* Clean flat form */}
        <div className="border border-[var(--color-border)] rounded-md p-6 sm:p-8 bg-[var(--color-surface)]">
          <h2 className="font-editorial text-2xl font-semibold theme-text mb-6">
            Send a Message
          </h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="name" className="block text-xs font-mono-meta uppercase tracking-wider theme-text-subtle mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  autoComplete="name"
                  required
                  className="w-full px-3.5 py-2.5 rounded-md bg-[var(--color-bg)] border border-[var(--color-border-strong)] focus:border-[var(--color-primary)] outline-none transition-colors text-sm theme-text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-xs font-mono-meta uppercase tracking-wider theme-text-subtle mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  autoComplete="email"
                  required
                  className="w-full px-3.5 py-2.5 rounded-md bg-[var(--color-bg)] border border-[var(--color-border-strong)] focus:border-[var(--color-primary)] outline-none transition-colors text-sm theme-text"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="block text-xs font-mono-meta uppercase tracking-wider theme-text-subtle mb-2">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                required
                className="w-full px-3.5 py-2.5 rounded-md bg-[var(--color-bg)] border border-[var(--color-border-strong)] focus:border-[var(--color-primary)] outline-none transition-colors text-sm theme-text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-xs font-mono-meta uppercase tracking-wider theme-text-subtle mb-2">
                Message
              </label>
              <textarea
                id="message"
                rows={6}
                required
                className="w-full px-3.5 py-2.5 rounded-md bg-[var(--color-bg)] border border-[var(--color-border-strong)] focus:border-[var(--color-primary)] outline-none transition-colors resize-none text-sm theme-text"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              />
            </div>

            <button
              type="submit"
              className="btn-accent w-full justify-center text-sm"
            >
              <Send className="w-4 h-4" />
              Send Message
            </button>

            {submitStatus === 'success' && (
              <p className="theme-accent text-center text-sm">
                Your email client is opening — send the message to reach me directly.
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  )
}

export default Contact
