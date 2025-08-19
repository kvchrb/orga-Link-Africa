import React from 'react';
import { Card, CardContent, CardHeader } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { BookOpen, Calendar, Clock, ArrowRight, User } from 'lucide-react';

export function Blog() {
  const blogPosts = [
    {
      id: 1,
      title: "L'avenir des paiements mobiles en Afrique de l'Ouest",
      excerpt: "Comment les innovations technologiques transforment l'écosystème financier régional et créent de nouvelles opportunités pour les entreprises.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=250&fit=crop",
      author: "Amina Kone",
      date: "15 Jan 2024",
      readTime: "5 min",
      category: "Fintech",
      featured: true
    },
    {
      id: 2,
      title: "Sécurité des transactions : nos protocoles avancés",
      excerpt: "Découvrez les mesures de sécurité que nous mettons en place pour protéger chaque transaction et garantir la confiance de nos utilisateurs.",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=250&fit=crop",
      author: "Aisha Okonkwo",
      date: "10 Jan 2024",
      readTime: "7 min",
      category: "Sécurité",
      featured: false
    },
    {
      id: 3,
      title: "Intégration API : guide du développeur",
      excerpt: "Un guide complet pour intégrer nos solutions de paiement dans votre application. Exemples de code et meilleures pratiques inclus.",
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=250&fit=crop",
      author: "Kwame Asante",
      date: "08 Jan 2024",
      readTime: "10 min",
      category: "Développement",
      featured: false
    }
  ];

  const categories = ["Fintech", "Sécurité", "Développement", "Innovation", "Marchés"];

  return (
    <section className="py-20 bg-gradient-to-br from-secondary/5 to-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          {/* <div className="inline-flex  items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
            <BookOpen className="w-4 h-4" />
            <span className="text-sm  font-medium">Blog & Actualités</span>
          </div> */}
          <h2 className="text-4xl md:text-5xl special2 font-bold text-green-900 mb-2">
            Blog et
            <br />
            <span className="text-green-900 bg-clip-text bg-gradient-to-r from-primary to-accent">
              actualités
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Restez informé des dernières tendances, innovations et conseils pratiques
            pour optimiser vos solutions de paiement.
          </p>
        </div>

        {/* Categories */}
        {/* <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category, index) => (
            <Badge
              key={index}
              variant="outline"
              className="cursor-pointer bg-amber-200 hover:bg-primary hover:text-primary-foreground transition-colors px-4 py-2"
            >
              {category}
            </Badge>
          ))}
        </div> */}

        {/* Blog Grid */}
        <div className="grid  grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Featured Post */}
          <Card className="lg:col-span-2 rounded-md group relative overflow-hidden hover:shadow-md transition-all duration-300 hover:-translate-y-1 bg-card/50 backdrop-blur-sm border-0">
            <div className="relative overflow-hidden">
              <img
                src={blogPosts[0].image}
                alt={blogPosts[0].title}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
              />

            </div>

            <CardHeader className="pb-4">
              <div className="flex items-center  gap-4 text-sm text-muted-foreground mb-3">
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>{blogPosts[0].date}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{blogPosts[0].readTime}</span>
                </div>
                <Badge variant="secondary" className="text-xs">
                  {blogPosts[0].category}
                </Badge>
              </div>

              <h3 className="text-2xl  font-bold text-foreground group-hover:text-primary transition-colors mb-3">
                {blogPosts[0].title}
              </h3>

              <p className="text-muted-foreground leading-relaxed">
                {blogPosts[0].excerpt}
              </p>
            </CardHeader>

            <CardContent className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">{blogPosts[0].author}</span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="text-primary hover:text-primary-foreground hover:bg-primary group-hover:translate-x-1 transition-all"
              >
                Lire la suite
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </CardContent>
          </Card>

          {/* fin premiere grande partie du blog */}

          {/* Other Posts */}
          <div className="space-y-6">
            {blogPosts.slice(1).map((post, index) => (
              <Card
                key={post.id}
                className="group relative  rounded-md overflow-hidden hover:shadow-md transition-all duration-300 hover:-translate-y-1 bg-card/50 backdrop-blur-sm border-0"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <CardHeader className="pb-2">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2">
                    <span>{post.date}</span>
                    <span>{post.readTime}</span>
                    <Badge variant="secondary" className="text-xs">
                      {post.category}
                    </Badge>
                  </div>

                  <h4 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">
                    {post.title}
                  </h4>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {post.excerpt}
                  </p>
                </CardHeader>

                <CardContent className="flex items-center justify-between pt-0">
                  <div className="flex items-center gap-2">
                    <User className="w-3 h-3 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">{post.author}</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-primary hover:text-primary-foreground hover:bg-primary p-2 h-8 w-8"
                  >
                    <ArrowRight className="w-3 h-3" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* View All CTA */}

      </div>
    </section>
  );
};

export default Blog;