import React from 'react';
import { ActiveTab } from '../types';
import { Activity, Beaker, Shield, BookOpen, HelpCircle, Menu, X, FileText } from 'lucide-react';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onOpenReferences: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, onOpenReferences }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navLinks = [
    { id: 'story', label: 'Story Chapters', icon: BookOpen },
    { id: 'lab', label: 'Molecule Lab', icon: Beaker },
    { id: 'simulator', label: 'Mechanism Simulator', icon: Activity },
    { id: 'treatment', label: 'Clinical Context', icon: Shield },
    { id: 'quiz', label: 'Knowledge Check', icon: HelpCircle },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#07131D]/90 backdrop-blur-md border-b border-[#81919C]/20 transition-all">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button 
          onClick={() => setActiveTab('story')} 
          className="flex items-center gap-3 text-left group cursor-pointer shrink-0"
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#47E5D1] to-[#FF705F] p-0.5 flex items-center shadow-lg shadow-[#47E5D1]/20 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-[#05090D] rounded-full flex items-center justify-center">
              <span className="text-[#47E5D1] font-bold text-lg">S</span>
            </div>
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight text-[#F3F0E8] block group-hover:text-[#47E5D1] transition-colors whitespace-nowrap">
              THE SILENT SIGNAL
            </span>
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#81919C] block">
              Bevacizumab Science
            </span>
          </div>
        </button>

        {/* Zone 2: 4-5 concise single-line text navigation links */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#05090D]/60 p-1.5 rounded-full border border-[#81919C]/25">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = activeTab === link.id;
            return (
              <button
                key={link.id}
                onClick={() => setActiveTab(link.id as ActiveTab)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all flex items-center gap-2 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#47E5D1] text-[#05090D] shadow-md shadow-[#47E5D1]/30 font-semibold'
                    : 'text-[#81919C] hover:text-[#F3F0E8] hover:bg-[#81919C]/10'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{link.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary action / References */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onOpenReferences}
            className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium text-[#F3F0E8] bg-[#81919C]/15 hover:bg-[#81919C]/25 border border-[#81919C]/30 transition-colors whitespace-nowrap"
          >
            <FileText className="w-3.5 h-3.5 text-[#47E5D1]" />
            <span>References</span>
          </button>

          <button
            onClick={() => setActiveTab('simulator')}
            className="px-5 py-2.5 rounded-xl text-xs font-semibold text-[#05090D] bg-gradient-to-r from-[#47E5D1] to-[#38bdae] hover:opacity-95 shadow-lg shadow-[#47E5D1]/20 transition-all whitespace-nowrap"
          >
            Launch Simulator
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-[#F3F0E8] bg-[#81919C]/15 hover:bg-[#81919C]/25"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#07131D] border-b border-[#81919C]/20 px-6 py-6 space-y-3">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = activeTab === link.id;
            return (
              <button
                key={link.id}
                onClick={() => {
                  setActiveTab(link.id as ActiveTab);
                  setMobileMenuOpen(false);
                }}
                className={`w-full px-4 py-3 rounded-xl text-sm font-medium transition-all flex items-center gap-3 ${
                  isActive
                    ? 'bg-[#47E5D1] text-[#05090D] font-semibold'
                    : 'text-[#81919C] hover:text-[#F3F0E8] hover:bg-[#81919C]/10'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{link.label}</span>
              </button>
            );
          })}
          <button
            onClick={() => {
              onOpenReferences();
              setMobileMenuOpen(false);
            }}
            className="w-full px-4 py-3 rounded-xl text-sm font-medium text-[#F3F0E8] bg-[#81919C]/15 flex items-center gap-3"
          >
            <FileText className="w-4 h-4 text-[#47E5D1]" />
            <span>Scientific References</span>
          </button>
        </div>
      )}
    </header>
  );
};
