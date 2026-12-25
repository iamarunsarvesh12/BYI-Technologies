import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChevronDown, Menu, X } from 'lucide-react'

const navItems = [
  { label: 'Home', href: '/' },
  { 
    label: 'About', 
    href: '/about', 
    sub: [
      { label: 'Company Overview', href: '/about' },
      { label: 'Why BYI', href: '/why-byi' },
      { label: 'Projects', href: '/projects' }
    ] 
  },
  { 
    label: 'Services', 
    href: '/services',
    sub: [
      { label: 'Benchmarking', href: '/services#benchmarking' },
      { label: 'Class-A Styling', href: '/services#class-a-styling' },
      { label: 'Detailed Design', href: '/services#detailed-design' },
      { label: 'POC Builds', href: '/services#poc-builds' },
      { label: 'Tooling & PPAP', href: '/services#tooling-ppap' }
    ]
  },
  { label: 'Industries', href: '/industries' },
  { label: 'Careers', href: '/careers' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' }
]

export default function SidebarNav() {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  
  return (
    <>
      {/* Mobile Header */}
      <div className="lg:hidden flex items-center justify-between p-4 bg-porcelain border-b border-orbit-aubergine/10">
        <Link to="/" className="font-display text-2xl font-bold">BYI.</Link>
        <button onClick={() => setIsOpen(!isOpen)}>{isOpen ? <X/> : <Menu/>}</button>
      </div>

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 h-screen w-64 bg-orbit-aubergine text-porcelain p-6 flex flex-col z-50 transition-transform ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <Link to="/" className="font-display text-3xl font-bold mb-12">BYI.</Link>
        
        <nav className="flex-1 space-y-4">
          {navItems.map(item => (
            <div key={item.label}>
              <Link to={item.href} className={`flex items-center justify-between py-2 px-3 rounded-lg ${location.pathname === item.href ? 'bg-ultraviolet text-white' : 'hover:bg-white/10'}`}>
                {item.label}
                {item.sub && <ChevronDown size={16}/>}
              </Link>
            </div>
          ))}
        </nav>

        <Link to="/contact" className="mt-auto bg-[#D7FF3F] text-orbit-aubergine py-3 px-6 rounded-full font-bold text-center">
          Get a Quote
        </Link>
      </aside>
    </>
  )
}
