import SiteLayout from '../components/layout/SiteLayout'
import ContactForm from '../components/contact/ContactForm'

export default function ContactPage() {
  return (
    <SiteLayout>
      <section className="bg-porcelain py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h1 className="font-display text-5xl font-bold text-orbit-aubergine">Let's Build Something Beyond.</h1>
          <div className="mt-16 grid lg:grid-cols-2 gap-16">
            <div>
              <p className="text-lg text-orbit-aubergine/70">
                Interested in our engineering capabilities? Please fill out the form below to start a conversation about your requirements.
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
