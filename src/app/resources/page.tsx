import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowDownToLine, BookOpen, CheckSquare } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const resources = [
  {
    type: 'Ebook',
    title: 'The Ultimate Guide to Google Play Testing',
    description: 'Our comprehensive guide covering everything you need to know about navigating the closed testing process.',
    icon: BookOpen,
    image: 'https://images.unsplash.com/photo-1524995767962-b1f82b1c716b?q=80&w=600&h=400&auto=format&fit=crop',
    aiHint: 'book cover'
  },
  {
    type: 'Checklist',
    title: 'Pre-Launch Checklist for Android Apps',
    description: 'A step-by-step checklist to ensure you have everything in place before you submit your app for review.',
    icon: CheckSquare,
    image: 'https://images.unsplash.com/photo-1562654533-2826a316e024?q=80&w=600&h=400&auto=format&fit=crop',
    aiHint: 'checklist document'
  },
  {
    type: 'Documentation',
    title: 'TestersCommunity API & Integration',
    description: 'Explore our platform documentation to automate your testing workflows and integrate with your CI/CD pipeline.',
    icon: BookOpen,
    image: 'https://images.unsplash.com/photo-1526498460520-4c246339dccb?q=80&w=600&h=400&auto=format&fit=crop',
    aiHint: 'code documentation'
  },
];

export default function ResourcesPage() {
  return (
    <>
      <section className="py-24 sm:py-32 bg-secondary relative grainy overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold tracking-tight sm:text-6xl font-display">
              Developer Resources
            </h1>
            <p className="mt-6 text-xl text-muted-foreground">
              Guides, checklists, and documentation to help you succeed on your app launch journey.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {resources.map((resource) => (
              <Card key={resource.title} className="flex flex-col group overflow-hidden border-2 border-transparent hover:border-primary transition-all duration-300">
                <CardHeader className="p-0">
                  <Image
                    src={resource.image}
                    alt={resource.title}
                    width={600}
                    height={400}
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </CardHeader>
                <CardContent className="flex-1 p-8">
                  <div className="flex items-center gap-3 mb-4 text-primary font-semibold">
                    <resource.icon className="h-5 w-5" />
                    <span>{resource.type}</span>
                  </div>
                  <CardTitle className="text-2xl font-bold font-display">{resource.title}</CardTitle>
                  <CardDescription className="mt-4 text-base">{resource.description}</CardDescription>
                </CardContent>
                <CardFooter className="p-8 pt-0">
                  <Button asChild variant="outline" className="text-base group-hover:bg-primary group-hover:text-primary-foreground">
                    <Link href="#">
                      Download <ArrowDownToLine className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
