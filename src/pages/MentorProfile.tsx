import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { Star, Calendar, MessageSquare, ArrowLeft, Zap, Shield, Globe, Linkedin, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function MentorProfile() {
  const { id } = useParams();
  
  // In a real app, we'd fetch this from the API
  const mentor = {
    name: "Sarah Chen",
    expertise: "Software Engineering",
    title: "Senior Staff Engineer at Google",
    bio: "I have over 12 years of experience in building scalable distributed systems. I'm passionate about helping early-career engineers navigate their path to senior roles and beyond.",
    rating: 4.9,
    reviews: 124,
    image: `https://picsum.photos/seed/${id}/400/400`,
    skills: ["System Design", "Distributed Systems", "Career Growth", "Java", "Go", "Kubernetes"],
    availability: "Mon, Wed, Fri (2:00 PM - 5:00 PM PST)"
  };

  return (
    <div className="min-h-screen bg-zinc-50 pb-20">
      {/* Header */}
      <div className="h-64 bg-zinc-900">
        <div className="mx-auto max-w-7xl px-6 pt-8">
          <Link to="/explore" className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors">
            <ArrowLeft className="h-5 w-5" />
            Back to Explore
          </Link>
        </div>
      </div>

      <div className="mx-auto -mt-32 max-w-7xl px-6">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Left Column: Profile Info */}
          <div className="lg:col-span-2 space-y-8">
            <Card className="rounded-3xl border-zinc-200 shadow-xl shadow-zinc-200/50 overflow-hidden">
              <CardContent className="p-8">
                <div className="flex flex-col gap-8 md:flex-row md:items-start">
                  <Avatar className="h-32 w-32 border-4 border-white shadow-lg">
                    <AvatarImage src={mentor.image} />
                    <AvatarFallback>{mentor.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                      <div>
                        <h1 className="text-3xl font-bold text-zinc-900">{mentor.name}</h1>
                        <p className="text-lg font-medium text-zinc-500">{mentor.title}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <Button variant="outline" size="icon" className="rounded-full border-zinc-200">
                          <Linkedin className="h-5 w-5" />
                        </Button>
                        <Button variant="outline" size="icon" className="rounded-full border-zinc-200">
                          <Twitter className="h-5 w-5" />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="mt-6 flex flex-wrap gap-4">
                      <div className="flex items-center gap-1 text-sm font-bold text-zinc-900">
                        <Star className="h-4 w-4 fill-current text-yellow-400" />
                        {mentor.rating} ({mentor.reviews} reviews)
                      </div>
                      <div className="flex items-center gap-1 text-sm font-medium text-zinc-500">
                        <Globe className="h-4 w-4" />
                        San Francisco, CA
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-10">
                  <h3 className="text-xl font-bold text-zinc-900">About</h3>
                  <p className="mt-4 text-lg leading-relaxed text-zinc-600">
                    {mentor.bio}
                  </p>
                </div>

                <div className="mt-10">
                  <h3 className="text-xl font-bold text-zinc-900">Skills</h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {mentor.skills.map(skill => (
                      <Badge key={skill} variant="secondary" className="rounded-full bg-zinc-100 px-4 py-1.5 text-sm font-medium text-zinc-600 hover:bg-zinc-200">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Reviews Section */}
            <Card className="rounded-3xl border-zinc-200 shadow-sm">
              <CardHeader>
                <CardTitle>Recent Reviews</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <ReviewItem 
                  author="James Wilson" 
                  date="2 weeks ago" 
                  content="Sarah provided incredible insights into system design. Her experience at scale is evident and she explains complex topics very clearly."
                />
                <ReviewItem 
                  author="Emily Chen" 
                  date="1 month ago" 
                  content="The career roadmap session was a game changer for me. Highly recommend Sarah for anyone looking to level up."
                />
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Booking */}
          <div className="space-y-8">
            <Card className="sticky top-24 rounded-3xl border-zinc-900 bg-zinc-900 text-white shadow-2xl shadow-zinc-300">
              <CardHeader>
                <CardTitle className="text-white">Book a Session</CardTitle>
                <CardDescription className="text-zinc-400">Choose a time that works for you.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-zinc-400">Availability</p>
                  <p className="text-sm font-semibold">{mentor.availability}</p>
                </div>
                
                <div className="space-y-4">
                  <Button className="w-full rounded-xl bg-white py-6 text-lg font-bold text-zinc-900 hover:bg-zinc-100">
                    Schedule 1:1 Call
                  </Button>
                  <Button variant="outline" className="w-full rounded-xl border-zinc-700 bg-transparent py-6 text-lg font-bold text-white hover:bg-zinc-800">
                    Message Mentor
                  </Button>
                </div>

                <div className="flex items-center gap-3 rounded-2xl bg-zinc-800 p-4">
                  <Shield className="h-5 w-5 text-zinc-400" />
                  <p className="text-xs text-zinc-400">
                    Your first session is covered by our satisfaction guarantee.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

function ReviewItem({ author, date, content }: { author: string; date: string; content: string }) {
  return (
    <div className="space-y-3 border-b border-zinc-100 pb-6 last:border-0 last:pb-0">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Avatar className="h-8 w-8">
            <AvatarFallback>{author[0]}</AvatarFallback>
          </Avatar>
          <span className="font-bold text-zinc-900">{author}</span>
        </div>
        <div className="flex items-center gap-1 text-sm text-zinc-500">
          <Star className="h-3 w-3 fill-current text-yellow-400" />
          <Star className="h-3 w-3 fill-current text-yellow-400" />
          <Star className="h-3 w-3 fill-current text-yellow-400" />
          <Star className="h-3 w-3 fill-current text-yellow-400" />
          <Star className="h-3 w-3 fill-current text-yellow-400" />
          <span className="ml-2">{date}</span>
        </div>
      </div>
      <p className="text-zinc-600 leading-relaxed">{content}</p>
    </div>
  );
}
