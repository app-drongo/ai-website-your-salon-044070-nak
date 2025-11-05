'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Sparkles,
  Users,
  Award,
  Heart,
  ArrowRight,
  Quote,
  Star,
  TrendingUp,
  Scissors,
  Crown,
} from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_ABOUT = {
  badge: 'About Luxe Beauty',
  mainTitle: 'Crafting Beauty &',
  mainTitleHighlight: 'Timeless Elegance',
  mainDescription:
    "We're a passionate team of beauty professionals dedicated to enhancing your natural radiance through expert hair styling, rejuvenating skincare, and personalized beauty treatments.",
  storyTitle: 'Our Story',
  storyParagraph1:
    'Founded in 2018 by master stylist Isabella Martinez, Luxe Beauty Salon began with a simple vision: to create a sanctuary where beauty meets artistry and every client feels truly pampered.',
  storyParagraph2:
    'After years of training at prestigious salons worldwide, Isabella brought together a team of skilled professionals who share her passion for excellence and commitment to making every client feel their absolute best.',
  storyParagraph3:
    "Today, we're proud to serve hundreds of discerning clients, offering everything from precision cuts and color transformations to luxurious spa treatments and bridal beauty packages.",
  storyCTA: 'Discover Our Journey',
  storyCTAHref: '/our-story',
  quoteText: 'Beauty is about enhancing what makes you unique, not changing who you are.',
  quoteAuthor: 'Isabella Martinez, Founder & Master Stylist',
  stat1Value: '2018',
  stat1Label: 'Established',
  stat2Value: '500+',
  stat2Label: 'Happy Clients',
  stat3Value: '98%',
  stat3Label: 'Client Satisfaction',
  stat4Value: '15+',
  stat4Label: 'Beauty Awards',
  valuesTitle: 'Our Philosophy',
  valuesDescription: 'The principles that guide our approach to beauty and client care.',
  value1Title: 'Artistry First',
  value1Description:
    'We believe beauty is an art form. Every cut, color, and treatment is crafted with precision and creativity to enhance your unique features.',
  value2Title: 'Luxury Experience',
  value2Description:
    'From the moment you enter our salon, we provide an elevated experience with premium products and personalized attention.',
  value3Title: 'Client Focused',
  value3Description:
    'Your vision and comfort are our priority. We listen carefully and work collaboratively to achieve your beauty goals.',
  value4Title: 'Timeless Beauty',
  value4Description:
    'We create looks that are both on-trend and timeless, ensuring you feel confident and beautiful every day.',
  teamTitle: 'Meet Our Artists',
  teamDescription:
    'The talented beauty professionals who bring passion and expertise to every service.',
  team1Name: 'Isabella Martinez',
  team1Role: 'Founder & Master Stylist',
  team1Bio: '15+ years experience. Specializes in precision cuts and color transformations.',
  team2Name: 'Sofia Chen',
  team2Role: 'Senior Colorist',
  team2Bio: 'Expert in balayage and color correction. Trained at top European academies.',
  team3Name: 'Marcus Thompson',
  team3Role: 'Master Barber & Stylist',
  team3Bio: "Specializes in men's grooming and contemporary styling techniques.",
  team4Name: 'Elena Rodriguez',
  team4Role: 'Spa & Skincare Specialist',
  team4Bio: 'Licensed esthetician with expertise in anti-aging and rejuvenating treatments.',
  teamCTA: 'Meet All Our Artists',
  teamCTAHref: '/team',
  testimonialQuote:
    'Luxe Beauty Salon has completely transformed my look and confidence. The attention to detail and personalized service is unmatched. I always leave feeling absolutely radiant.',
  testimonialAuthorName: 'Sarah Williams',
  testimonialAuthorTitle: 'Loyal Client Since 2019',
} as const;

type AboutProps = Partial<typeof DEFAULT_ABOUT>;

export default function About(props: AboutProps) {
  const config = { ...DEFAULT_ABOUT, ...props };
  const navigate = useSmartNavigation();

  const values = [
    {
      icon: Sparkles,
      title: config.value1Title,
      description: config.value1Description,
    },
    {
      icon: Crown,
      title: config.value2Title,
      description: config.value2Description,
    },
    {
      icon: Heart,
      title: config.value3Title,
      description: config.value3Description,
    },
    {
      icon: Award,
      title: config.value4Title,
      description: config.value4Description,
    },
  ];

  const stats = [
    { value: config.stat1Value, label: config.stat1Label, icon: Award },
    { value: config.stat2Value, label: config.stat2Label, icon: Users },
    { value: config.stat3Value, label: config.stat3Label, icon: TrendingUp },
    { value: config.stat4Value, label: config.stat4Label, icon: Star },
  ];

  const team = [
    {
      name: config.team1Name,
      role: config.team1Role,
      image: config.team1Name
        .split(' ')
        .map(n => n[0])
        .join(''),
      bio: config.team1Bio,
    },
    {
      name: config.team2Name,
      role: config.team2Role,
      image: config.team2Name
        .split(' ')
        .map(n => n[0])
        .join(''),
      bio: config.team2Bio,
    },
    {
      name: config.team3Name,
      role: config.team3Role,
      image: config.team3Name
        .split(' ')
        .map(n => n[0])
        .join(''),
      bio: config.team3Bio,
    },
    {
      name: config.team4Name,
      role: config.team4Role,
      image: config.team4Name
        .split(' ')
        .map(n => n[0])
        .join(''),
      bio: config.team4Bio,
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-[#F7E7CE] to-[#C8B5A0]/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge
            variant="outline"
            className="mb-4 px-4 py-2 border-[#C8B5A0] text-[#3A3A3A] bg-white/80"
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

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-[#3A3A3A]">
              <span data-editable="storyTitle">{config.storyTitle}</span>
            </h3>
            <div className="space-y-4 text-[#3A3A3A]/70">
              <p data-editable="storyParagraph1">{config.storyParagraph1}</p>
              <p data-editable="storyParagraph2">{config.storyParagraph2}</p>
              <p data-editable="storyParagraph3">{config.storyParagraph3}</p>
            </div>
            <Button
              className="group bg-[#C8B5A0] hover:bg-[#C8B5A0]/90 text-white border-0"
              onClick={() => navigate(config.storyCTAHref)}
              data-editable-href="storyCTAHref"
              data-href={config.storyCTAHref}
            >
              <span data-editable="storyCTA">{config.storyCTA}</span>
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          <div className="relative">
            <Card className="border-[#C8B5A0]/30 overflow-hidden bg-white/90 backdrop-blur-sm">
              <CardContent className="p-0">
                <div className="aspect-video bg-gradient-to-br from-[#C8B5A0]/20 via-[#F7E7CE]/30 to-[#C8B5A0]/10 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="size-16 mx-auto rounded-full bg-[#C8B5A0]/20 flex items-center justify-center">
                      <Quote className="size-8 text-[#C8B5A0]" />
                    </div>
                    <blockquote className="text-lg font-medium max-w-sm text-[#3A3A3A]">
                      <span data-editable="quoteText">{config.quoteText}</span>
                    </blockquote>
                    <cite className="text-sm text-[#3A3A3A]/70">
                      - <span data-editable="quoteAuthor">{config.quoteAuthor}</span>
                    </cite>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card
                key={index}
                className="text-center border-[#C8B5A0]/30 hover:border-[#C8B5A0]/50 transition-colors bg-white/90 backdrop-blur-sm"
              >
                <CardContent className="p-6">
                  <div className="size-12 mx-auto mb-4 rounded-full bg-[#C8B5A0]/10 flex items-center justify-center">
                    <Icon className="size-6 text-[#C8B5A0]" />
                  </div>
                  <div className="text-3xl font-bold mb-2 text-[#3A3A3A]">
                    <span data-editable={`stat${index + 1}Value`}>{stat.value}</span>
                  </div>
                  <div className="text-sm text-[#3A3A3A]/70">
                    <span data-editable={`stat${index + 1}Label`}>{stat.label}</span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Values */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4 text-[#3A3A3A]">
              <span data-editable="valuesTitle">{config.valuesTitle}</span>
            </h3>
            <p className="text-[#3A3A3A]/70">
              <span data-editable="valuesDescription">{config.valuesDescription}</span>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card
                  key={index}
                  className="border-[#C8B5A0]/30 hover:border-[#C8B5A0]/50 transition-all duration-300 group bg-white/90 backdrop-blur-sm"
                >
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4">
                      <div className="size-12 rounded-xl bg-[#C8B5A0]/10 flex items-center justify-center group-hover:bg-[#C8B5A0]/20 transition-colors">
                        <Icon className="size-6 text-[#C8B5A0]" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-semibold mb-3 text-[#3A3A3A]">
                          <span data-editable={`value${index + 1}Title`}>{value.title}</span>
                        </h4>
                        <p className="text-[#3A3A3A]/70 leading-relaxed">
                          <span data-editable={`value${index + 1}Description`}>
                            {value.description}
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

        {/* Team */}
        <div className="text-center">
          <div className="max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4 text-[#3A3A3A]">
              <span data-editable="teamTitle">{config.teamTitle}</span>
            </h3>
            <p className="text-[#3A3A3A]/70">
              <span data-editable="teamDescription">{config.teamDescription}</span>
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {team.map((member, index) => {
              return (
                <Card
                  key={index}
                  className="border-[#C8B5A0]/30 hover:border-[#C8B5A0]/50 transition-all duration-300 group bg-white/90 backdrop-blur-sm"
                >
                  <CardContent className="p-6 text-center">
                    <div className="size-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#C8B5A0] to-[#C8B5A0]/80 flex items-center justify-center text-white font-bold text-xl">
                      {member.image}
                    </div>
                    <h4 className="font-semibold mb-1 text-[#3A3A3A]">
                      <span data-editable={`team${index + 1}Name`}>{member.name}</span>
                    </h4>
                    <p className="text-sm text-[#C8B5A0] mb-3">
                      <span data-editable={`team${index + 1}Role`}>{member.role}</span>
                    </p>
                    <p className="text-sm text-[#3A3A3A]/70 leading-relaxed">
                      <span data-editable={`team${index + 1}Bio`}>{member.bio}</span>
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="flex justify-center">
            <Button
              variant="outline"
              className="group border-[#C8B5A0] text-[#C8B5A0] hover:bg-[#C8B5A0] hover:text-white"
              onClick={() => navigate(config.teamCTAHref)}
              data-editable-href="teamCTAHref"
              data-href={config.teamCTAHref}
            >
              <span data-editable="teamCTA">{config.teamCTA}</span>
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>

        {/* Testimonial */}
        <div className="mt-20">
          <Card className="border-[#C8B5A0]/30 bg-gradient-to-br from-[#C8B5A0]/10 to-[#F7E7CE]/20 backdrop-blur-sm">
            <CardContent className="p-8 lg:p-12 text-center">
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-5 text-[#C8B5A0] fill-current" />
                ))}
              </div>
              <blockquote className="text-xl lg:text-2xl font-medium mb-6 max-w-3xl mx-auto text-[#3A3A3A]">
                <span data-editable="testimonialQuote">{config.testimonialQuote}</span>
              </blockquote>
              <div className="flex items-center justify-center gap-4">
                <div className="size-12 rounded-full bg-gradient-to-br from-[#C8B5A0] to-[#C8B5A0]/80 flex items-center justify-center text-white font-bold">
                  {config.testimonialAuthorName
                    .split(' ')
                    .map(n => n[0])
                    .join('')}
                </div>
                <div className="text-left">
                  <div className="font-semibold text-[#3A3A3A]">
                    <span data-editable="testimonialAuthorName">
                      {config.testimonialAuthorName}
                    </span>
                  </div>
                  <div className="text-sm text-[#3A3A3A]/70">
                    <span data-editable="testimonialAuthorTitle">
                      {config.testimonialAuthorTitle}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
