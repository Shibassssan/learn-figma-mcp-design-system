import { Button } from "@/components/Button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/Card";
import { Avatar } from "@/components/Avatar";

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-secondary-900 to-secondary-950 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              About Us
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-secondary-300">
              We&apos;re on a mission to make design systems accessible to
              everyone. Building beautiful, consistent interfaces shouldn&apos;t
              be complicated.
            </p>
          </div>
        </div>

        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary-600/10 to-transparent" />
      </section>

      {/* Mission Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
                Our Mission
              </h2>
              <p className="mt-6 text-lg text-muted-foreground">
                We believe that great design should be accessible to everyone.
                Our design system provides the building blocks for creating
                beautiful, consistent, and accessible user interfaces.
              </p>
              <p className="mt-4 text-lg text-muted-foreground">
                By combining the power of Next.js, Tailwind CSS, and modern
                design principles, we&apos;ve created a toolkit that helps
                developers and designers work together more effectively.
              </p>
              <div className="mt-8">
                <Button size="lg">Learn More</Button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary-100 to-primary-200 p-8">
                <div className="w-full h-full rounded-xl bg-white shadow-xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700" />
                    <p className="mt-4 text-xl font-bold text-foreground">
                      DesignSys
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Design System
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              Our Values
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              The principles that guide everything we do.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} variant="default" padding="lg">
                <CardHeader>
                  <div className="w-12 h-12 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center mb-4 text-xl font-bold">
                    {index + 1}
                  </div>
                  <CardTitle className="text-lg">{value.title}</CardTitle>
                  <CardDescription>{value.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              Meet the Team
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              The passionate people behind the design system.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} variant="elevated" interactive padding="lg">
                <div className="text-center">
                  <Avatar
                    src={member.avatar}
                    alt={member.name}
                    size="xl"
                    className="mx-auto"
                  />
                  <h3 className="mt-4 text-lg font-semibold text-foreground">
                    {member.name}
                  </h3>
                  <p className="text-sm text-primary-600">{member.role}</p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {member.bio}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-primary-600">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-4xl sm:text-5xl font-bold text-white">
                  {stat.value}
                </p>
                <p className="mt-2 text-primary-100">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Card variant="elevated" padding="lg" className="max-w-4xl mx-auto">
            <CardContent className="text-center py-8">
              <h2 className="text-3xl font-bold text-foreground">
                Join Our Community
              </h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                Be part of a growing community of developers and designers who
                are building the future of user interfaces.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg">Join Discord</Button>
                <Button variant="outline" size="lg">
                  View GitHub
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}

const values = [
  {
    title: "Accessibility First",
    description:
      "We design and build with accessibility as a core requirement, not an afterthought.",
  },
  {
    title: "Developer Experience",
    description:
      "Great APIs, comprehensive documentation, and type safety make building easier.",
  },
  {
    title: "Performance",
    description:
      "Optimized components that are fast to load and smooth to interact with.",
  },
  {
    title: "Open Source",
    description:
      "Free and open source forever. Built by the community, for the community.",
  },
];

const team = [
  {
    name: "Sarah Chen",
    role: "Lead Designer",
    bio: "Passionate about creating intuitive user experiences.",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face",
  },
  {
    name: "Alex Johnson",
    role: "Lead Developer",
    bio: "Full-stack developer with a love for clean code.",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
  },
  {
    name: "Maria Garcia",
    role: "Product Manager",
    bio: "Turning user needs into great products.",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face",
  },
  {
    name: "James Wilson",
    role: "DevRel",
    bio: "Helping developers build better with our tools.",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face",
  },
];

const stats = [
  { value: "500+", label: "Active Users" },
  { value: "50+", label: "Components" },
  { value: "10K+", label: "GitHub Stars" },
  { value: "99%", label: "Satisfaction" },
];
