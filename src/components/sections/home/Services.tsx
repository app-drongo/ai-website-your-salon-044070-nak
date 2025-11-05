'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Scissors, Sparkles, Heart, Crown, Palette, Users, ArrowRight } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_SERVICES_CARD_GRID = {
  badge: 'Our Services',
  mainTitle: 'Beauty treatments that',
  mainTitleHighlight: 'Transform & Inspire',
  mainDescription:
    'Discover our comprehensive range of luxury beauty and wellness services, crafted to enhance your natural radiance',
  service1Title: 'Hair Styling & Color',
  service1Description:
    'Expert cuts, colors, and styling using premium organic products for healthy, beautiful hair.',
  service1Badge: 'Popular',
  service1LearnMore: 'Book Now',
  service1Link: '/services/hair',
  service2Title: 'Facial Treatments',
  service2Description:
    'Rejuvenating facials and skincare treatments tailored to your unique skin needs.',
  service2LearnMore: 'Book Now',
  service2Link: '/services/facials',
  service3Title: 'Spa & Wellness',
  service3Description:
    'Relaxing massage therapy and wellness treatments to restore your mind and body.',
  service3Badge: 'New',
  service3LearnMore: 'Book Now',
  service3Link: '/services/spa',
  service4Title: 'Bridal Packages',
  service4Description:
    'Complete bridal beauty services for your special day, including trials and day-of styling.',
  service4LearnMore: 'Book Now',
  service4Link: '/services/bridal',
  service5Title: 'Makeup Artistry',
  service5Description:
    'Professional makeup application for special events, photoshoots, and everyday glamour.',
  service5LearnMore: 'Book Now',
  service5Link: '/services/makeup',
  service6Title: 'Group Events',
  service6Description:
    'Private parties and group bookings for birthdays, bachelorettes, and special celebrations.',
  service6LearnMore: 'Book Now',
  service6Link: '/services/events',
  bottomQuestion: 'Ready to book your transformation?',
  primaryCTA: 'Schedule Consultation',
  primaryCTAHref: '/consultation',
  secondaryCTA: 'View All Services',
  secondaryCTAHref: '/services',
} as const;

type ServicesCardGridProps = Partial<typeof DEFAULT_SERVICES_CARD_GRID>;

export default function Services(props: ServicesCardGridProps) {
  const config = { ...DEFAULT_SERVICES_CARD_GRID, ...props };
  const navigate = useSmartNavigation();

  const services = [
    {
      id: 'hair-styling',
      title: config.service1Title,
      description: config.service1Description,
      icon: Scissors,
      badge: config.service1Badge,
      features: ['Cut & Style', 'Color & Highlights', 'Treatments'],
      learnMore: config.service1LearnMore,
      link: config.service1Link,
    },
    {
      id: 'facial-treatments',
      title: config.service2Title,
      description: config.service2Description,
      icon: Sparkles,
      badge: null,
      features: ['Deep Cleansing', 'Anti-Aging', 'Hydrating'],
      learnMore: config.service2LearnMore,
      link: config.service2Link,
    },
    {
      id: 'spa-wellness',
      title: config.service3Title,
      description: config.service3Description,
      icon: Heart,
      badge: config.service3Badge,
      features: ['Massage Therapy', 'Body Treatments', 'Aromatherapy'],
      learnMore: config.service3LearnMore,
      link: config.service3Link,
    },
    {
      id: 'bridal-packages',
      title: config.service4Title,
      description: config.service4Description,
      icon: Crown,
      badge: null,
      features: ['Trial Sessions', 'Day-of Service', 'Bridal Party'],
      learnMore: config.service4LearnMore,
      link: config.service4Link,
    },
    {
      id: 'makeup-artistry',
      title: config.service5Title,
      description: config.service5Description,
      icon: Palette,
      badge: null,
      features: ['Special Events', 'Photo Ready', 'Lessons'],
      learnMore: config.service5LearnMore,
      link: config.service5Link,
    },
    {
      id: 'group-events',
      title: config.service6Title,
      description: config.service6Description,
      icon: Users,
      badge: null,
      features: ['Private Parties', 'Team Building', 'Celebrations'],
      learnMore: config.service6LearnMore,
      link: config.service6Link,
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-white to-[#F7E7CE]/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2 border-[#C8B5A0] text-[#3A3A3A]">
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

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <Card
                key={service.id}
                className="group relative overflow-hidden border-[#C8B5A0]/20 hover:border-[#C8B5A0]/40 transition-all duration-300 hover:shadow-lg hover:shadow-[#C8B5A0]/10 bg-white"
              >
                {/* Background Gradient on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#C8B5A0]/5 via-transparent to-[#F7E7CE]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <CardHeader className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <div className="size-12 rounded-xl bg-[#C8B5A0]/10 flex items-center justify-center group-hover:bg-[#C8B5A0]/20 transition-colors duration-300">
                      <Icon className="size-6 text-[#C8B5A0]" />
                    </div>
                    {service.badge && (
                      <Badge variant="secondary" className="text-xs bg-[#F7E7CE] text-[#3A3A3A]">
                        <span data-editable={`service${index + 1}Badge`}>{service.badge}</span>
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-xl group-hover:text-[#C8B5A0] transition-colors duration-300 text-[#3A3A3A]">
                    <span data-editable={`service${index + 1}Title`}>{service.title}</span>
                  </CardTitle>
                </CardHeader>

                <CardContent className="relative space-y-4">
                  <CardDescription className="text-base leading-relaxed text-[#3A3A3A]/70">
                    <span data-editable={`service${index + 1}Description`}>
                      {service.description}
                    </span>
                  </CardDescription>

                  {/* Features List */}
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-[#3A3A3A]/60">
                        <div className="size-1.5 rounded-full bg-[#C8B5A0] mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Learn More Link */}
                  <Button
                    variant="ghost"
                    className="w-full group/btn justify-between hover:bg-[#C8B5A0]/10 text-[#3A3A3A]"
                    onClick={() => navigate(service.link)}
                    data-editable-href={`service${index + 1}Link`}
                    data-href={service.link}
                  >
                    <span data-editable={`service${index + 1}LearnMore`}>{service.learnMore}</span>
                    <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" />
                  </Button>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-[#C8B5A0]/30 transition-colors duration-300 pointer-events-none" />
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-[#3A3A3A]/70 mb-4">
            <span data-editable="bottomQuestion">{config.bottomQuestion}</span>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-[#C8B5A0] hover:bg-[#C8B5A0]/90 text-[#3A3A3A] border-0"
              onClick={() => navigate(config.primaryCTAHref)}
              data-editable-href="primaryCTAHref"
              data-href={config.primaryCTAHref}
            >
              <span data-editable="primaryCTA">{config.primaryCTA}</span>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-[#C8B5A0] text-[#3A3A3A] hover:bg-[#C8B5A0]/10"
              onClick={() => navigate(config.secondaryCTAHref)}
              data-editable-href="secondaryCTAHref"
              data-href={config.secondaryCTAHref}
            >
              <span data-editable="secondaryCTA">{config.secondaryCTA}</span>
              <ArrowRight className="ml-2 size-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
