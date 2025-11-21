import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Calendar, Clock, ArrowRight, User } from "lucide-react";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerClose,
} from "./ui/drawer";
import { getArticles } from '../api/articlesApi';


export function Blog() {
  const [articles, setArticles] = useState([]);
  const [selectedPost, setSelectedPost] = useState(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    async function fetchArticles(){
      try {
        const data = await getArticles();
        setArticles(data || []);
      } catch (e) {
        console.error('Erreur récupération articles:', e);
      }
    };
    fetchArticles();
  }, []);

  const handleOpen = (post) => {
    setSelectedPost(post);
    setOpen(true);
  };

  if (articles.length === 0) {
    return (
      <section className="py-20 bg-neutral-50 text-center">
        <h2 className="text-2xl font-bold text-muted-foreground">
          Aucun article publié pour l'instant
        </h2>
      </section>
    );
  }

  return (
    <section className="py-20 bg-neutral-50">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-[40px] md:text-[80px] font-bold text-green-900 mb-2">
            Blog et actualités
          </h2>
          <p className="text-[22px] text-muted-foreground max-w-[600px]  mx-auto">
            Restez informé des dernières tendances, innovations et conseils
            pratiques pour optimiser vos solutions de paiement.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Featured Post (le plus récent) */}
          {articles[0] && (
            <Card className="lg:col-span-2 rounded-md  group relative overflow-hidden hover:shadow-md transition-all duration-300 hover:-translate-y-1 bg-card/50 backdrop-blur-sm border-0">
              <div className="relative overflow-hidden">
                <img
                  src={articles[0].images?.[0] || "https://via.placeholder.com/400x250"}
                  alt={articles[0].title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <CardHeader className="pb-4 ">
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(articles[0].publish_date).toLocaleDateString()}</span>
                  </div>
                  <Badge variant="secondary" className="text-xs bg-green-800">
                    Article
                  </Badge>
                </div>

                <div>

                  <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors pt-8 mb-3">
                    {articles[0].title}
                  </h3>

                  <p className="text-gray-800 leading-relaxed line-clamp-7">
                    {articles[0].content}
                  </p>
                </div>
              </CardHeader>

              <CardContent className="flex items-center justify-between  ">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">
                    {articles[0].author}
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleOpen(articles[0])}
                  className="text-primary flex hover:text-white hover:bg-black group-hover:translate-x-1 transition-all"
                >
                  <p>
                    Lire la suite
                  </p>
                  <ArrowRight className="w-4 h-4 ml-1 mt-1" />
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Other Posts */}
          <div className="space-y-6">
            {articles.slice(1).map((post) => (
              <Card
                key={post.id}
                className="group relative rounded-md overflow-hidden hover:shadow-md transition-all duration-300 hover:-translate-y-1 bg-card/50 backdrop-blur-sm border-0"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={post.images?.[0] || "https://via.placeholder.com/400x250"}
                    alt={post.title}
                    className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <CardHeader className="pb-2">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2">
                    <span>{new Date(post.publish_date).toLocaleDateString()}</span>
                    <Badge variant="secondary" className="text-xs bg-green-800">
                      Article
                    </Badge>
                  </div>

                  <h4 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">
                    {post.title}
                  </h4>

                  <p className="text-sm text-gray-800 leading-relaxed line-clamp-2">
                    {post.content}
                  </p>
                </CardHeader>

                <CardContent className="flex items-center justify-between pt-0">
                  <div className="flex items-center gap-2">
                    <User className="w-3 h-3 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">
                      {post.author}
                    </span>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleOpen(post)}
                    className="text-primary hover:text-white hover:bg-black p-2 rounded-full"
                  >
                    <ArrowRight className="w-3 h-3" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Drawer (Contenu du post) - CORRIGÉ POUR MOBILE */}
        <Drawer open={open} onOpenChange={setOpen}>
          <DrawerContent className="max-w-[1000px] mx-auto bg-amber-50 max-h-[85vh] md:max-h-[80vh] flex flex-col">
            {selectedPost && (
              <div className="flex flex-col h-full overflow-hidden">
                <DrawerHeader className="flex-shrink-0 pb-4">
                  <DrawerTitle className="text-[24px] md:text-[30px] font-bold mb-2">
                    {selectedPost.title}
                  </DrawerTitle>
                  <DrawerDescription className="flex items-center gap-2 text-sm text-muted-foreground">
                    <User className="w-4 h-4" />
                    {selectedPost.author} •{" "}
                    {new Date(selectedPost.publish_date).toLocaleDateString()}
                  </DrawerDescription>
                </DrawerHeader>

                {/* Zone scrollable */}
                <div className="flex-1 overflow-y-auto px-6 pb-6 space-y-4">
                  <img
                    src={selectedPost.images?.[0] || "https://via.placeholder.com/400x250"}
                    alt={selectedPost.title}
                    className="w-full h-48 md:h-64 object-cover rounded-md"
                  />

                  <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                    {selectedPost.content}
                  </p>
                </div>

                {/* Bouton de fermeture fixe en bas */}
                <div className="flex-shrink-0 p-6 pt-4 border-t bg-amber-50">
                  <div className="flex justify-end">
                    <DrawerClose asChild>
                      <Button 
                        variant="outline"
                        className="bg-white hover:bg-black hover:text-white"
                      >
                        Fermer
                      </Button>
                    </DrawerClose>
                  </div>
                </div>
              </div>
            )}
          </DrawerContent>
        </Drawer>
      </div>
    </section>
  );
}

export default Blog;