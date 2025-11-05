'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  Mail,
  MapPin,
  Phone,
  ArrowRight,
  Heart,
} from 'lucide-react';

const DEFAULT_FOOTER = {
  logoText: 'Luxe Beauty',
  companyDescription:
    'Experience luxury beauty and hair services in our elegant salon. Our expert stylists and aestheticians are dedicated to enhancing your natural beauty with premium treatments and personalized care.',
  contactEmail: 'hello@luxebeauty.com',
  contactPhone: '+1 (555) 123-LUXE',
  contactAddress: '123 Elegance Avenue, Beauty District',
  newsletterTitle: 'Beauty Updates',
  newsletterPlaceholder: 'Enter your email for beauty tips',
  newsletterDisclaimer:
    'Get exclusive beauty tips, special offers, and appointment reminders. Unsubscribe anytime.',
  section1Title: 'Services',
  section2Title: 'Salon',
  section3Title: 'Support',
  section4Title: 'Legal',
  copyrightText: '© 2024 Luxe Beauty. All rights reserved.',
  madeWithText: 'with love for beauty',
  socialText: 'Follow us:',
  social1Href: 'https://instagram.com',
  social2Href: 'https://facebook.com',
  social3Href: 'https://twitter.com',
  social4Href: 'https://linkedin.com',
  social5Href: 'https://youtube.com',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };

  // ✅ FIXED: Added editableId to all footer links
  const footerSections = [
    {
      title: config.section1Title,
      links: [
        { name: 'Hair Styling', href: '/services/hair', editableId: 'link-footer-hair' },
        { name: 'Hair Coloring', href: '/services/color', editableId: 'link-footer-color' },
        { name: 'Facials', href: '/services/facials', editableId: 'link-footer-facials' },
        { name: 'Manicures', href: '/services/nails', editableId: 'link-footer-nails' },
        { name: 'Eyebrow Shaping', href: '/services/brows', editableId: 'link-footer-brows' },
        { name: 'Bridal Packages', href: '/services/bridal', editableId: 'link-footer-bridal' },
      ],
    },
    {
      title: config.section2Title,
      links: [
        { name: 'About Us', href: '/about', editableId: 'link-footer-about' },
        { name: 'Our Team', href: '/team', editableId: 'link-footer-team' },
        { name: 'Gallery', href: '/gallery', editableId: 'link-footer-gallery' },
        { name: 'Reviews', href: '/reviews', editableId: 'link-footer-reviews' },
        { name: 'Gift Cards', href: '/gift-cards', editableId: 'link-footer-gift-cards' },
        { name: 'Contact', href: '/contact', editableId: 'link-footer-contact' },
      ],
    },
    {
      title: config.section3Title,
      links: [
        { name: 'Book Appointment', href: '/booking', editableId: 'link-footer-booking' },
        { name: 'Beauty Tips', href: '/tips', editableId: 'link-footer-tips' },
        { name: 'Product Care', href: '/care', editableId: 'link-footer-care' },
        { name: 'Consultation', href: '/consultation', editableId: 'link-footer-consultation' },
        { name: 'Membership', href: '/membership', editableId: 'link-footer-membership' },
        { name: 'Help Center', href: '/help', editableId: 'link-footer-help' },
      ],
    },
    {
      title: config.section4Title,
      links: [
        { name: 'Privacy Policy', href: '/privacy', editableId: 'link-footer-privacy' },
        { name: 'Terms of Service', href: '/terms', editableId: 'link-footer-terms' },
        {
          name: 'Cancellation Policy',
          href: '/cancellation',
          editableId: 'link-footer-cancellation',
        },
        { name: 'Health & Safety', href: '/safety', editableId: 'link-footer-safety' },
        { name: 'Accessibility', href: '/accessibility', editableId: 'link-footer-accessibility' },
        { name: 'Careers', href: '/careers', editableId: 'link-footer-careers' },
      ],
    },
  ];

  const socialLinks = [
    { name: 'Instagram', icon: Instagram, href: config.social1Href },
    { name: 'Facebook', icon: Facebook, href: config.social2Href },
    { name: 'Twitter', icon: Twitter, href: config.social3Href },
    { name: 'LinkedIn', icon: Linkedin, href: config.social4Href },
    { name: 'YouTube', icon: Youtube, href: config.social5Href },
  ];

  // ✅ FIXED: Added editableId to bottom bar links
  const bottomLinks = [
    { name: 'Sitemap', href: '/sitemap', editableId: 'link-footer-sitemap' },
    { name: 'Accessibility', href: '/accessibility', editableId: 'link-footer-accessibility' },
    { name: 'Cookie Settings', href: '/cookies', editableId: 'link-footer-cookie-settings' },
    { name: 'Support', href: '/support', editableId: 'link-footer-support' },
  ];

  return (
    <footer id="footer" className="bg-[#FAF8F5] border-t border-[#C8B5A0]/20">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <Link href="/" className="flex items-center space-x-2 mb-4">
                <div className="size-10 rounded-lg bg-gradient-to-br from-[#C8B5A0] to-[#F7E7CE] flex items-center justify-center shadow-sm">
                  <span className="text-[#3A3A3A] font-bold">{config.logoText.charAt(0)}</span>
                </div>
                <span className="font-bold text-xl text-[#3A3A3A]" data-editable="logoText">
                  {config.logoText}
                </span>
              </Link>
              <p className="text-[#3A3A3A]/70 text-sm leading-relaxed mb-6">
                <span data-editable="companyDescription">{config.companyDescription}</span>
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="size-4 text-[#C8B5A0] flex-shrink-0" />
                <span className="text-[#3A3A3A]/70" data-editable="contactEmail">
                  {config.contactEmail}
                </span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="size-4 text-[#C8B5A0] flex-shrink-0" />
                <span className="text-[#3A3A3A]/70" data-editable="contactPhone">
                  {config.contactPhone}
                </span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="size-4 text-[#C8B5A0] flex-shrink-0" />
                <span className="text-[#3A3A3A]/70" data-editable="contactAddress">
                  {config.contactAddress}
                </span>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="space-y-3">
              <h4 className="font-semibold text-sm text-[#3A3A3A]" data-editable="newsletterTitle">
                {config.newsletterTitle}
              </h4>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder={config.newsletterPlaceholder}
                  className="flex-1 px-3 py-2 text-sm border border-[#C8B5A0]/30 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-[#C8B5A0]/20 focus:border-[#C8B5A0] text-[#3A3A3A]"
                />
                <Button
                  size="sm"
                  className="px-3 bg-[#C8B5A0] hover:bg-[#C8B5A0]/90 text-[#3A3A3A]"
                >
                  <ArrowRight className="size-4" />
                </Button>
              </div>
              <p className="text-xs text-[#3A3A3A]/60">
                <span data-editable="newsletterDisclaimer">{config.newsletterDisclaimer}</span>
              </p>
            </div>
          </div>

          {/* Footer Links */}
          <div className="lg:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-8">
            {footerSections.map((section, index) => (
              <div key={index} className="space-y-4">
                <h4
                  className="font-semibold text-sm text-[#3A3A3A]"
                  data-editable={`section${index + 1}Title`}
                >
                  {section.title}
                </h4>
                <ul className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link
                        href={link.href}
                        data-editable-href={link.editableId}
                        data-original-href={link.href}
                        className="text-sm text-[#3A3A3A]/70 hover:text-[#3A3A3A] transition-colors duration-200"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#C8B5A0]/20 bg-[#F7E7CE]/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <div className="flex items-center gap-2 text-sm text-[#3A3A3A]/70">
              <span data-editable="copyrightText">{config.copyrightText}</span>
              <span className="hidden sm:inline">•</span>
              <span className="hidden sm:inline flex items-center gap-1">
                Made <Heart className="size-3 text-[#C8B5A0] fill-current" />
                <span data-editable="madeWithText">{config.madeWithText}</span>
              </span>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-[#3A3A3A]/70 mr-2" data-editable="socialText">
                {config.socialText}
              </span>
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <Link
                    key={index}
                    href={social.href}
                    aria-label={social.name}
                    className="size-8 rounded-md bg-[#F7E7CE]/50 hover:bg-[#C8B5A0]/20 flex items-center justify-center transition-colors duration-200 group"
                    data-editable-href={`social${index + 1}Href`}
                    data-original-href={social.href}
                  >
                    <Icon className="size-4 text-[#3A3A3A]/70 group-hover:text-[#C8B5A0] transition-colors" />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Additional Links */}
          <div className="flex flex-wrap justify-center md:justify-start gap-6 mt-4 pt-4 border-t border-[#C8B5A0]/10">
            {bottomLinks.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                data-editable-href={link.editableId}
                data-original-href={link.href}
                className="text-xs text-[#3A3A3A]/60 hover:text-[#3A3A3A] transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
