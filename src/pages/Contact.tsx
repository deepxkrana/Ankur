import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { IconCheck, IconMail, IconPhone } from '@tabler/icons-react'
import PageTransition from '../components/layout/PageTransition'

interface ContactFormValues {
  name: string
  email: string
  projectType: string
  message: string
}

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormValues>()

  const onSubmit = async (_data: ContactFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 600))
    setSubmitted(true)
    reset()
  }

  return (
    <PageTransition>
      <main id="main-content" className="pt-16 min-h-screen">
        <section className="max-w-7xl mx-auto px-6 py-16">
          <p className="text-director-muted text-xs uppercase tracking-widest mb-3">Connect</p>
          <h1 className="text-4xl md:text-6xl font-bold text-director-bone mb-4">Contact</h1>
          <p className="text-director-muted max-w-2xl text-sm md:text-base">
            For directing inquiries, representation, or collaboration requests.
          </p>
        </section>

        <section className="max-w-7xl mx-auto px-6 pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            <aside className="lg:col-span-2 rounded-2xl border border-director-ash bg-director-charcoal p-6 h-fit">
              <h2 className="text-director-bone text-xl font-semibold mb-6">Representation</h2>
              <div className="space-y-4">
                <a
                  href="mailto:nadia@creativesagency.com"
                  className="flex items-center gap-3 text-director-muted hover:text-director-bone transition-colors"
                >
                  <IconMail size={18} />
                  nadia@creativesagency.com
                </a>
                <a
                  href="tel:+1-310-555-0148"
                  className="flex items-center gap-3 text-director-muted hover:text-director-bone transition-colors"
                >
                  <IconPhone size={18} />
                  +1 (310) 555-0148
                </a>
              </div>
            </aside>

            <div className="lg:col-span-3 rounded-2xl border border-director-ash bg-director-charcoal p-6 md:p-8">
              {submitted && (
                <div
                  className="mb-6 rounded-lg border border-director-accent/40 bg-director-accent/10 p-3 text-sm text-director-bone flex items-center gap-2"
                  role="status"
                >
                  <IconCheck size={16} className="text-director-accent" />
                  Message sent. The team will respond shortly.
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                <div>
                  <label htmlFor="name" className="block text-director-muted text-xs uppercase tracking-widest mb-2">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    className="w-full rounded-lg border border-director-ash bg-director-black px-4 py-2.5 text-director-bone outline-none focus:border-director-blue"
                    {...register('name', { required: 'Name is required' })}
                  />
                  {errors.name && <p className="mt-1 text-xs text-director-accent">{errors.name.message}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="block text-director-muted text-xs uppercase tracking-widest mb-2">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    className="w-full rounded-lg border border-director-ash bg-director-black px-4 py-2.5 text-director-bone outline-none focus:border-director-blue"
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: 'Enter a valid email',
                      },
                    })}
                  />
                  {errors.email && <p className="mt-1 text-xs text-director-accent">{errors.email.message}</p>}
                </div>

                <div>
                  <label
                    htmlFor="projectType"
                    className="block text-director-muted text-xs uppercase tracking-widest mb-2"
                  >
                    Project Type
                  </label>
                  <select
                    id="projectType"
                    className="w-full rounded-lg border border-director-ash bg-director-black px-4 py-2.5 text-director-bone outline-none focus:border-director-blue"
                    {...register('projectType', { required: 'Please select a project type' })}
                  >
                    <option value="">Select one</option>
                    <option value="Drama Series">Drama Series</option>
                    <option value="Limited Series">Limited Series</option>
                    <option value="Documentary">Documentary</option>
                    <option value="Pilot">Pilot</option>
                    <option value="Other">Other</option>
                  </select>
                  {errors.projectType && (
                    <p className="mt-1 text-xs text-director-accent">{errors.projectType.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="block text-director-muted text-xs uppercase tracking-widest mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={6}
                    className="w-full rounded-lg border border-director-ash bg-director-black px-4 py-2.5 text-director-bone outline-none focus:border-director-blue"
                    {...register('message', {
                      required: 'Message is required',
                      minLength: { value: 20, message: 'Message should be at least 20 characters' },
                    })}
                  />
                  {errors.message && <p className="mt-1 text-xs text-director-accent">{errors.message.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center rounded-lg bg-director-bone px-6 py-2.5 text-sm font-semibold text-director-black hover:bg-white transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>
    </PageTransition>
  )
}
