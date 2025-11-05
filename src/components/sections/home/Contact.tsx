'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, Users, Headphones } from 'lucide-react';

const DEFAULT_CONTACT = {
  badge: 'Contact Us',
  mainTitle: 'Book Your',
  mainTitleHighlight: 'Beauty Experience',
  mainDescription:
    "Ready to transform your look? Get in touch with our expert stylists and beauty professionals. We're here to make you look and feel your absolute best.",
  formTitle: 'Schedule a Consultation',
  formDescription:
    "Tell us about your beauty goals and we'll create the perfect treatment plan for you.",
  submitButton: 'Send Message',
  contactSectionTitle: 'Get in Touch',
  method1Title: 'Email Us',
  method1Description: 'Questions about our services?',
  method1Contact: 'hello@luxesalon.com',
  method2Title: 'Call to Book',
  method2Description: 'Speak with our booking team',
  method2Contact: '+1 (555) BEAUTY-1',
  method3Title: 'Live Chat',
  method3Description: 'Instant booking assistance',
  method3Contact: 'Available during salon hours',
  officesSectionTitle: 'Salon Locations',
  office1City: 'Downtown Studio',
  office1Address: '123 Beauty Boulevard, Suite 200',
  office1Timezone: 'Main Location',
  office2City: 'Uptown Spa',
  office2Address: '456 Wellness Way, Floor 3',
  office2Timezone: 'Full Service Spa',
  office3City: 'Westside Salon',
  office3Address: '789 Style Street, Building A',
  office3Timezone: 'Hair & Nails',
  hoursTitle: 'Salon Hours',
  hoursWeekdayLabel: 'Monday - Friday',
  hoursWeekdayTime: '9:00 AM - 8:00 PM',
  hoursSaturdayLabel: 'Saturday',
  hoursSaturdayTime: '8:00 AM - 6:00 PM',
  hoursSundayLabel: 'Sunday',
  hoursSundayTime: '10:00 AM - 5:00 PM',
  supportNote: 'Extended hours available for bridal parties and special events',
  nameLabel: 'Full Name *',
  namePlaceholder: 'Your Name',
  emailLabel: 'Email Address *',
  emailPlaceholder: 'your@email.com',
  companyLabel: 'Preferred Service (Optional)',
  companyPlaceholder: 'Hair, Facial, Massage, etc.',
  messageLabel: 'Tell Us About Your Beauty Goals *',
  messagePlaceholder:
    "Describe the look you're going for, any special occasions, or questions about our services...",
} as const;

type ContactProps = Partial<typeof DEFAULT_CONTACT>;

export default function Contact(props: ContactProps) {
  const config = { ...DEFAULT_CONTACT, ...props };

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const contactMethods = [
    {
      icon: Mail,
      title: config.method1Title,
      description: config.method1Description,
      contact: config.method1Contact,
    },
    {
      icon: Phone,
      title: config.method2Title,
      description: config.method2Description,
      contact: config.method2Contact,
    },
    {
      icon: MessageSquare,
      title: config.method3Title,
      description: config.method3Description,
      contact: config.method3Contact,
    },
  ];

  const offices = [
    {
      city: config.office1City,
      address: config.office1Address,
      timezone: config.office1Timezone,
    },
    {
      city: config.office2City,
      address: config.office2Address,
      timezone: config.office2Timezone,
    },
    {
      city: config.office3City,
      address: config.office3Address,
      timezone: config.office3Timezone,
    },
  ];

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-[#F7E7CE]/20 to-[#C8B5A0]/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge
            variant="outline"
            className="mb-4 px-4 py-2 border-[#C8B5A0] text-[#3A3A3A] bg-[#F7E7CE]/30"
          >
            <span data-editable="badge">{config.badge}</span>
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-[#3A3A3A]">
            <span data-editable="mainTitle">{config.mainTitle}</span>
            <span className="block bg-gradient-to-r from-[#C8B5A0] to-[#C8B5A0]/80 bg-clip-text text-transparent">
              <span data-editable="mainTitleHighlight">{config.mainTitleHighlight}</span>
            </span>
          </h2>
          <p className="text-lg text-[#3A3A3A]/70 leading-relaxed">
            <span data-editable="mainDescription">{config.mainDescription}</span>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {/* Contact Form */}
          <Card className="border-[#C8B5A0]/30 bg-white/80 backdrop-blur-sm shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2 text-[#3A3A3A]">
                <Send className="size-6 text-[#C8B5A0]" />
                <span data-editable="formTitle">{config.formTitle}</span>
              </CardTitle>
              <CardDescription className="text-[#3A3A3A]/60">
                <span data-editable="formDescription">{config.formDescription}</span>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2 text-[#3A3A3A]">
                      <span data-editable="nameLabel">{config.nameLabel}</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-[#C8B5A0]/30 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#C8B5A0]/20 focus:border-[#C8B5A0] transition-colors"
                      placeholder={config.namePlaceholder}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium mb-2 text-[#3A3A3A]"
                    >
                      <span data-editable="emailLabel">{config.emailLabel}</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-[#C8B5A0]/30 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#C8B5A0]/20 focus:border-[#C8B5A0] transition-colors"
                      placeholder={config.emailPlaceholder}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="company"
                    className="block text-sm font-medium mb-2 text-[#3A3A3A]"
                  >
                    <span data-editable="companyLabel">{config.companyLabel}</span>
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-[#C8B5A0]/30 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#C8B5A0]/20 focus:border-[#C8B5A0] transition-colors"
                    placeholder={config.companyPlaceholder}
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium mb-2 text-[#3A3A3A]"
                  >
                    <span data-editable="messageLabel">{config.messageLabel}</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-[#C8B5A0]/30 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#C8B5A0]/20 focus:border-[#C8B5A0] transition-colors resize-none"
                    placeholder={config.messagePlaceholder}
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full text-base py-6 group bg-[#C8B5A0] hover:bg-[#C8B5A0]/90 text-white border-0"
                >
                  <span data-editable="submitButton">{config.submitButton}</span>
                  <Send className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Quick Contact Methods */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold flex items-center gap-2 text-[#3A3A3A]">
                <Headphones className="size-5 text-[#C8B5A0]" />
                <span data-editable="contactSectionTitle">{config.contactSectionTitle}</span>
              </h3>
              <div className="grid gap-4">
                {contactMethods.map((method, index) => {
                  const Icon = method.icon;
                  return (
                    <Card
                      key={index}
                      className="border-[#C8B5A0]/30 hover:border-[#C8B5A0]/50 transition-colors cursor-pointer group bg-white/80 backdrop-blur-sm"
                    >
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="size-12 rounded-lg bg-[#F7E7CE] flex items-center justify-center group-hover:bg-[#C8B5A0]/20 transition-colors">
                            <Icon className="size-6 text-[#C8B5A0]" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold mb-1 text-[#3A3A3A]">
                              <span data-editable={`method${index + 1}Title`}>{method.title}</span>
                            </h4>
                            <p className="text-sm text-[#3A3A3A]/60 mb-2">
                              <span data-editable={`method${index + 1}Description`}>
                                {method.description}
                              </span>
                            </p>
                            <p className="font-medium text-[#C8B5A0]">
                              <span data-editable={`method${index + 1}Contact`}>
                                {method.contact}
                              </span>
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>

            {/* Office Locations */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold flex items-center gap-2 text-[#3A3A3A]">
                <MapPin className="size-5 text-[#C8B5A0]" />
                <span data-editable="officesSectionTitle">{config.officesSectionTitle}</span>
              </h3>
              <div className="space-y-3">
                {offices.map((office, index) => (
                  <div
                    key={index}
                    className="p-4 border border-[#C8B5A0]/30 rounded-lg bg-white/60 backdrop-blur-sm"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-semibold text-[#3A3A3A]">
                          <span data-editable={`office${index + 1}City`}>{office.city}</span>
                        </h4>
                        <p className="text-sm text-[#3A3A3A]/60 mt-1">
                          <span data-editable={`office${index + 1}Address`}>{office.address}</span>
                        </p>
                      </div>
                      <Badge
                        variant="secondary"
                        className="text-xs bg-[#F7E7CE] text-[#3A3A3A] border-[#C8B5A0]/30"
                      >
                        <span data-editable={`office${index + 1}Timezone`}>{office.timezone}</span>
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Business Hours */}
            <Card className="border-[#C8B5A0]/30 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold flex items-center gap-2 mb-4 text-[#3A3A3A]">
                  <Clock className="size-5 text-[#C8B5A0]" />
                  <span data-editable="hoursTitle">{config.hoursTitle}</span>
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#3A3A3A]/60">
                      <span data-editable="hoursWeekdayLabel">{config.hoursWeekdayLabel}</span>
                    </span>
                    <span className="text-[#3A3A3A]" data-editable="hoursWeekdayTime">
                      {config.hoursWeekdayTime}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#3A3A3A]/60">
                      <span data-editable="hoursSaturdayLabel">{config.hoursSaturdayLabel}</span>
                    </span>
                    <span className="text-[#3A3A3A]" data-editable="hoursSaturdayTime">
                      {config.hoursSaturdayTime}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#3A3A3A]/60">
                      <span data-editable="hoursSundayLabel">{config.hoursSundayLabel}</span>
                    </span>
                    <span className="text-[#3A3A3A]">
                      <span data-editable="hoursSundayTime">{config.hoursSundayTime}</span>
                    </span>
                  </div>
                </div>
                <div className="mt-4 p-3 bg-[#F7E7CE] rounded-lg">
                  <p className="text-sm text-[#3A3A3A] font-medium flex items-center gap-2">
                    <Users className="size-4" />
                    <span data-editable="supportNote">{config.supportNote}</span>
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
