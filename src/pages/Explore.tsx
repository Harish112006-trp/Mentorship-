import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Search, Filter, Star, Zap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

interface Mentor {
  id: number;
  name: string;
  expertise: string;
  bio: string;
  rating: number;
  reviews: number;
  image: string;
  tags: string[];
}

export function Explore() {
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    // Fetch mentors from our API
    fetch("/api/mentors")
      .then(res => res.json())
      .then(data => {
        // Enhance mock data with UI fields
        const enhanced = data.map((m: any) => ({
          ...m,
          rating: 4.8 + Math.random() * 0.2,
          reviews: Math.floor(Math.random() * 100) + 20,
          image: `https://picsum.photos/seed/${m.id}/200/200`,
          tags: [m.expertise, "Career Advice", "Leadership"]
        }));
        setMentors(enhanced);
      });
  }, []);

  const filteredMentors = mentors.filter(m => 
    m.name.toLowerCase().includes(search.toLowerCase()) || 
    m.expertise.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-zinc-50 p-10">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-zinc-900">Explore Mentors</h1>
            <p className="mt-2 text-lg text-zinc-500">Find the perfect guide for your professional journey.</p>
          </div>
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" />
            <Input 
              placeholder="Search by name or expertise..." 
              className="rounded-2xl border-zinc-200 pl-10 py-6 focus:ring-zinc-900"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </header>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredMentors.map((mentor) => (
            <motion.div
              key={mentor.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Card className="group h-full overflow-hidden rounded-3xl border-zinc-200 shadow-sm transition-all hover:border-zinc-300 hover:shadow-xl hover:shadow-zinc-200/50">
                <CardHeader className="relative h-32 bg-zinc-900">
                  <div className="absolute -bottom-10 left-6">
                    <Avatar className="h-20 w-20 border-4 border-white shadow-lg">
                      <AvatarImage src={mentor.image} />
                      <AvatarFallback>{mentor.name[0]}</AvatarFallback>
                    </Avatar>
                  </div>
                </CardHeader>
                <CardContent className="pt-14">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-xl">{mentor.name}</CardTitle>
                      <p className="text-sm font-medium text-zinc-500">{mentor.expertise}</p>
                    </div>
                    <div className="flex items-center gap-1 text-sm font-bold text-zinc-900">
                      <Star className="h-4 w-4 fill-current text-yellow-400" />
                      {mentor.rating.toFixed(1)}
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-600 line-clamp-2">
                    {mentor.bio}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {mentor.tags.map(tag => (
                      <span key={tag} className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600">
                        {tag}
                      </span>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="border-t border-zinc-100 bg-zinc-50/50 p-6">
                  <Link to={`/mentor/${mentor.id}`} className="w-full">
                    <Button className="w-full rounded-xl bg-zinc-900 hover:bg-zinc-800">
                      View Profile
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
