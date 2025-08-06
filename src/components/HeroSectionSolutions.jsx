import { TrendingUp } from 'lucide-react';



 export function HeroSectionSolutions  () {
   
    return (
        <section className="py-20 bg-gradient-to-br from-background to-secondary/20">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
                        <TrendingUp className="w-4 h-4" />
                        <span className="text-sm font-medium">Solutions Éprouvées</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                        Accélérez votre croissance avec
                        <br />
                        <span className="text-green-900 bg-clip-text bg-gradient-to-r from-primary to-accent">
                            des solutions éprouvées
                        </span>
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                        Une Afrique économique prospère grâce à nos solutions avancées. Nous proposons des solutions
                        POS innovantes, sécurisées et parfaitement adaptées aux défis locaux.
                    </p>
                </div>
                </div>
        </section>
    );

}