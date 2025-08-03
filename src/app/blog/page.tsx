import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const blogPosts = [
  {
    title: "Understanding Google's 20 Tester Requirement",
    date: "October 26, 2023",
    summary: "A deep dive into the recent changes in Google Play's policy and what it means for new app developers.",
    image: "https://placehold.co/600x400.png",
    aiHint: "developer coding",
  },
  {
    title: "How to Find and Manage Beta Testers for Your App",
    date: "October 20, 2023",
    summary: "Tips and tricks for recruiting the right testers and keeping them engaged during the testing period.",
    image: "https://placehold.co/600x400.png",
    aiHint: "mobile app user",
  },
  {
    title: "From Closed Testing to Production: A Step-by-Step Guide",
    date: "October 15, 2023",
    summary: "Navigate the final steps of app submission after you've successfully completed the 14-day testing period.",
    image: "https://placehold.co/600x400.png",
    aiHint: "checklist planning",
  },
  {
    title: "Why Community Testing is More Effective than Paid Services",
    date: "October 10, 2023",
    summary: "Discover the benefits of using a community-driven platform for authentic feedback and faster approvals.",
    image: "https://placehold.co/600x400.png",
    aiHint: "people community",
  }
];

export default function BlogPage() {
  return (
    <div className="py-24 sm:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Our Blog</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            News, tips, and insights for Android developers.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <Card key={post.title} className="flex flex-col">
              <CardHeader>
                <Image 
                  src={post.image}
                  alt={post.title}
                  width={600}
                  height={400}
                  className="rounded-t-lg object-cover"
                  data-ai-hint={post.aiHint}
                />
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-sm text-muted-foreground">{post.date}</p>
                <CardTitle className="mt-2 text-xl font-bold">{post.title}</CardTitle>
                <CardDescription className="mt-2">{post.summary}</CardDescription>
              </CardContent>
              <CardFooter>
                <Button asChild variant="link" className="p-0">
                  <Link href="#">
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
