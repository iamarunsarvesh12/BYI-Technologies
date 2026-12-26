import { useState } from 'react'
import { supabase } from '../../lib/supabase'

export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    workEmail: '',
    companyName: '',
    phoneNumber: '',
    enquiryType: 'General Enquiry',
    message: '',
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [honeypot, setHoneypot] = useState('')
  const [lastSubmit, setLastSubmit] = useState(0)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Honeypot check
    if (honeypot) return

    // Cooldown check (5 seconds)
    if (Date.now() - lastSubmit < 5000) {
      setError('Please wait a moment before sending another enquiry.')
      return
    }

    if (!supabase) {
        setError('Submission failed. Please try again shortly.')
        return
    }
    setLoading(true)
    setError(null)

    try {
      const { error } = await supabase.from('contact_enquiries').insert([
        {
          full_name: formData.fullName,
          work_email: formData.workEmail,
          company_name: formData.companyName || null,
          phone_number: formData.phoneNumber || null,
          enquiry_type: formData.enquiryType,
          message: formData.message,
        },
      ])

      if (error) throw error

      setSuccess(true)
      setLastSubmit(Date.now())
      setFormData({
        fullName: '',
        workEmail: '',
        companyName: '',
        phoneNumber: '',
        enquiryType: 'General Enquiry',
        message: '',
      })
    } catch (err: any) {
      if (import.meta.env.DEV) console.error(err)
      setError('Submission failed. Please try again shortly.')
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="rounded-2xl border border-luminous-mint/20 bg-luminous-mint/5 p-8 text-center">
        <h3 className="font-display text-2xl font-bold text-orbit-aubergine">Enquiry Received</h3>
        <p className="mt-4 text-orbit-aubergine/70">Thank you for reaching out. We will get back to you shortly.</p>
        <button 
            onClick={() => setSuccess(false)}
            className="mt-6 font-bold text-ultraviolet hover:text-ultraviolet/80"
        >
            Send another enquiry
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="hidden">
        <input name="hp" value={honeypot} onChange={e => setHoneypot(e.target.value)} tabIndex={-1} autoComplete="off" />
      </div>
      {error && <div className="text-red-500 text-sm">{error}</div>}
      <div>
        <label className="block text-sm font-bold text-orbit-aubergine">Full Name *</label>
        <input 
          required 
          className="mt-2 w-full rounded-lg border border-orbit-aubergine/10 p-3"
          value={formData.fullName}
          onChange={e => setFormData({...formData, fullName: e.target.value})}
        />
      </div>
      <div>
        <label className="block text-sm font-bold text-orbit-aubergine">Work Email *</label>
        <input 
          required type="email"
          className="mt-2 w-full rounded-lg border border-orbit-aubergine/10 p-3"
          value={formData.workEmail}
          onChange={e => setFormData({...formData, workEmail: e.target.value})}
        />
      </div>
      <div>
        <label className="block text-sm font-bold text-orbit-aubergine">Enquiry Type *</label>
        <select 
          className="mt-2 w-full rounded-lg border border-orbit-aubergine/10 p-3"
          value={formData.enquiryType}
          onChange={e => setFormData({...formData, enquiryType: e.target.value})}
        >
          <option>General Enquiry</option>
          <option>Engineering Services</option>
          <option>Project Collaboration</option>
          <option>Partnership</option>
          <option>Other</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-bold text-orbit-aubergine">Message *</label>
        <textarea 
          required
          className="mt-2 w-full rounded-lg border border-orbit-aubergine/10 p-3 h-32"
          value={formData.message}
          onChange={e => setFormData({...formData, message: e.target.value})}
        />
      </div>
      <button 
        disabled={loading}
        className="w-full rounded-lg bg-orbit-aubergine p-4 font-bold text-porcelain hover:bg-orbit-aubergine/90 disabled:opacity-50"
      >
        {loading ? 'Submitting...' : 'Submit Enquiry'}
      </button>
    </form>
  )
}
