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
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&h=400&auto=format&fit=crop",
    aiHint: "developer coding",
  },
  {
    title: "How to Find and Manage Beta Testers for Your App",
    date: "October 20, 2023",
    summary: "Tips and tricks for recruiting the right testers and keeping them engaged during the testing period.",
    image: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=600&h=400&auto=format&fit=crop",
    aiHint: "mobile app user",
  },
  {
    title: "From Closed Testing to Production: A Step-by-Step Guide",
    date: "October 15, 2023",
    summary: "Navigate the final steps of app submission after you've successfully completed the 14-day testing period.",
    image: "https://images.unsplash.com/photo-1542393545-10f5cde2c810?q=80&w=600&h=400&auto=format&fit=crop",
    aiHint: "checklist planning",
  },
  {
    title: "Why Community Testing is More Effective than Paid Services",
    date: "October 10, 2023",
    summary: "Discover the benefits of using a community-driven platform for authentic feedback and faster approvals.",
    image: "https://images.unsplash.com/photo-1521737852577-6848d7195255?q=80&w=600&h=400&auto=format&fit=crop",
    aiHint: "people community",
  },
  {
    title: "Top 5 Mistakes to Avoid When Launching Your App",
    date: "October 05, 2023",
    summary: "Learn from common pitfalls to ensure a smooth launch and positive user reception for your new application.",
    image: "https://images.unsplash.com/photo-1559526324-c1f275fbfa32?q=80&w=600&h=400&auto=format&fit=crop",
    aiHint: "warning sign",
  },
  {
    title: "The Art of Gathering Meaningful User Feedback",
    date: "September 28, 2023",
    summary: "Techniques for collecting actionable insights from your beta testers to build a better, more successful app.",
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=600&h=400&auto=format&fit=crop",
    aiHint: "user interview",
  }
];

export default function BlogPage() {
  return (
    <div className="py-24 sm:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl font-display">Our Blog</h1>
          <p className="mt-6 text-xl text-muted-foreground">
            News, tips, and insights for Android developers on the go.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <Card key={post.title} className="flex flex-col group overflow-hidden border-2 border-transparent hover:border-primary transition-all duration-300">
              <CardHeader className="p-0">
                <Image 
                  src={post.image}
                  alt={post.title}
                  width={600}
                  height={400}
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </CardHeader>
              <CardContent className="flex-1 p-6">
                <p className="text-sm text-muted-foreground">{post.date}</p>
                <CardTitle className="mt-2 text-2xl font-bold font-display">{post.title}</CardTitle>
                <CardDescription className="mt-4 text-base">{post.summary}</CardDescription>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <Button asChild variant="link" className="p-0 text-base group-hover:text-primary">
                  <Link href="#">
                    Read More <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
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
