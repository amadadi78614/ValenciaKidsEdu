import { Link } from "wouter";
import { Play, Users, Star, BookOpen, Calculator, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import FloatingElements from "@/components/ui/floating-elements";
import { useLanguage } from "@/contexts/language-context";

export default function Home() {
  const { t } = useLanguage();
  
  const grades = [
    {
      id: "R",
      name: t("grade.r"),
      ages: t("grade.age") + " 5-6",
      emoji: "🌟",
      color: "from-pink-100 to-purple-100",
      borderColor: "hover:border-pink-300",
      bgColor: "bg-pink-200",
      textColor: "text-pink-700",
      mutedColor: "text-pink-600",
      buttonColor: "bg-pink-500 hover:bg-pink-600",
      features: ["Basic Phonics", "Number Recognition", "Colors & Shapes"],
    },
    {
      id: "1",
      name: t("grade.1"),
      ages: t("grade.age") + " 6-7",
      emoji: "📚",
      color: "from-blue-100 to-cyan-100",
      borderColor: "hover:border-blue-300",
      bgColor: "bg-blue-200",
      textColor: "text-blue-700",
      mutedColor: "text-blue-600",
      buttonColor: "bg-blue-500 hover:bg-blue-600",
      features: ["Reading Skills", "Addition & Subtraction", "Writing Practice"],
    },
    {
      id: "2",
      name: t("grade.2"),
      ages: t("grade.age") + " 7-8",
      emoji: "🎯",
      color: "from-green-100 to-emerald-100",
      borderColor: "hover:border-green-300",
      bgColor: "bg-green-200",
      textColor: "text-green-700",
      mutedColor: "text-green-600",
      buttonColor: "bg-green-500 hover:bg-green-600",
      features: ["Story Comprehension", "Multiplication Tables", "Problem Solving"],
    },
    {
      id: "3",
      name: t("grade.3"),
      ages: t("grade.age") + " 8-9",
      emoji: "🏆",
      color: "from-orange-100 to-yellow-100",
      borderColor: "hover:border-orange-300",
      bgColor: "bg-orange-200",
      textColor: "text-orange-700",
      mutedColor: "text-orange-600",
      buttonColor: "bg-orange-500 hover:bg-orange-600",
      features: ["Advanced Reading", "Division & Fractions", "Creative Writing"],
    },
  ];

  const subjects = [
    {
      name: t("home.subjects.literacy.name"),
      description: t("home.subjects.literacy.description"),
      icon: BookOpen,
      bgColor: "bg-primary/10",
      iconColor: "text-primary",
      cardBg: "bg-primary/5",
      buttonColor: "bg-primary hover:bg-primary/90",
      buttonText: "text-primary-foreground",
      games: [
        { title: "📖 Interactive Storybooks", description: "Engaging digital stories with sound effects and animations" },
        { title: "🔤 Phonics Games", description: "Fun letter recognition and sound matching activities" },
        { title: "✏️ Sight Words Practice", description: "Interactive word recognition and reading exercises" },
      ],
    },
    {
      name: t("home.subjects.numeracy.name"),
      description: t("home.subjects.numeracy.description"),
      icon: Calculator,
      bgColor: "bg-accent/10",
      iconColor: "text-accent",
      cardBg: "bg-accent/5",
      buttonColor: "bg-accent hover:bg-accent/90",
      buttonText: "text-accent-foreground",
      games: [
        { title: "🔢 Number Recognition", description: "Learn numbers through interactive counting games" },
        { title: "➕ Math Quizzes", description: "Practice addition, subtraction, and basic operations" },
        { title: "🧩 Logic Puzzles", description: "Develop critical thinking and problem-solving skills" },
      ],
    },
    {
      name: t("home.subjects.lifeskills.name"),
      description: t("home.subjects.lifeskills.description"),
      icon: Heart,
      bgColor: "bg-secondary/20",
      iconColor: "text-orange-600",
      cardBg: "bg-secondary/10",
      buttonColor: "bg-orange-500 hover:bg-orange-600",
      buttonText: "text-white",
      games: [
        { title: "🤝 Social Skills", description: "Learn about friendship, sharing, and kindness" },
        { title: "🏥 Health & Safety", description: "Important lessons about staying healthy and safe" },
        { title: "🌍 Environment Care", description: "Understanding our world and how to protect it" },
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section id="home" className="relative bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 py-16 overflow-hidden">
        <FloatingElements />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center">
            <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              {t("home.hero.title")}
              <span className="text-primary block md:inline"> {t("home.hero.titleHighlight")}</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              {t("home.hero.description")}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                size="lg" 
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 text-lg font-semibold transform hover:scale-105 transition-all bounce-gentle"
                data-testid="cta-start-learning"
              >
                <Play className="mr-2 h-5 w-5" />
                {t("home.cta.startLearning")}
              </Button>
              <Link href="/parent-portal">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="px-8 py-4 text-lg font-semibold"
                  data-testid="cta-parent-portal"
                >
                  <Users className="mr-2 h-5 w-5" />
                  {t("home.cta.parentPortal")}
                </Button>
              </Link>
            </div>
          </div>

          {/* Hero Illustration */}
          <div className="mt-16 relative">
            <div className="mx-auto max-w-4xl bg-card rounded-3xl p-8 shadow-2xl">
              <div className="h-64 bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🎓</div>
                  <p className="text-muted-foreground text-lg font-medium">{t("home.illustration.text")}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grade Selection */}
      <section id="grades" className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{t("home.grades.title")}</h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t("home.grades.description")}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {grades.map((grade) => (
              <Link key={grade.id} href={`/grade/${grade.id}`}>
                <div
                  className={`grade-card bg-gradient-to-br ${grade.color} p-8 rounded-3xl shadow-lg cursor-pointer border-4 border-transparent ${grade.borderColor} transition-all hover:scale-105 hover:shadow-xl`}
                  data-testid={`grade-card-${grade.id}`}
                >
                  <div className="text-center">
                    <div className={`w-20 h-20 ${grade.bgColor} rounded-full mx-auto mb-4 flex items-center justify-center text-3xl`}>
                      {grade.emoji}
                    </div>
                    <h4 className={`text-2xl font-bold ${grade.textColor} mb-2`}>{grade.name}</h4>
                    <p className={`${grade.mutedColor} mb-4`}>{grade.ages}</p>
                    <div className={`text-sm ${grade.mutedColor} space-y-1 mb-4`}>
                      {grade.features.map((feature, index) => (
                        <div key={index}>• {feature}</div>
                      ))}
                    </div>
                    <Button 
                      className={`${grade.buttonColor} text-white transition-colors pointer-events-none`}
                      data-testid={`explore-grade-${grade.id}`}
                    >
                      {t("grade.explore")}
                    </Button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Subject Areas */}
      <section className="py-16 bg-gradient-to-b from-background to-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{t("home.subjects.title")}</h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t("home.subjects.description")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {subjects.map((subject) => (
              <div
                key={subject.name}
                className="bg-card rounded-2xl p-8 shadow-lg border-2 border-border hover:border-primary/50 transition-colors"
                data-testid={`subject-card-${subject.name.toLowerCase()}`}
              >
                <div className="text-center mb-6">
                  <div className={`w-16 h-16 ${subject.bgColor} rounded-full mx-auto mb-4 flex items-center justify-center`}>
                    <subject.icon className={`text-2xl ${subject.iconColor}`} />
                  </div>
                  <h4 className="text-2xl font-bold text-foreground mb-2">{subject.name}</h4>
                  <p className="text-muted-foreground">{subject.description}</p>
                </div>

                <div className="space-y-4 mb-6">
                  {subject.games.map((game, index) => (
                    <div key={index} className={`${subject.cardBg} p-4 rounded-xl`}>
                      <h5 className="font-semibold text-foreground mb-2">{game.title}</h5>
                      <p className="text-sm text-muted-foreground">{game.description}</p>
                    </div>
                  ))}
                </div>

                <Button 
                  className={`w-full ${subject.buttonColor} ${subject.buttonText} font-semibold transition-colors`}
                  data-testid={`start-${subject.name.toLowerCase()}`}
                >
                  {subject.name === t("home.subjects.literacy.name") ? t("home.subjects.literacy.cta") : 
                   subject.name === t("home.subjects.numeracy.name") ? t("home.subjects.numeracy.cta") : 
                   t("home.subjects.lifeskills.cta")}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
