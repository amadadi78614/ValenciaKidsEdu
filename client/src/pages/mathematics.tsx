import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useLanguage } from "@/contexts/language-context";
import { 
  Calculator, 
  Shapes, 
  Clock, 
  Coins, 
  BarChart3, 
  Ruler, 
  Puzzle, 
  Target,
  Book,
  Play,
  CheckCircle,
  Star,
  Trophy,
  Brain,
  X,
  ArrowRight,
  Lightbulb
} from "lucide-react";

interface MathTopic {
  id: string;
  titleEn: string;
  titleAf: string;
  descriptionEn: string;
  descriptionAf: string;
  icon: React.ComponentType<any>;
  color: string;
  difficulty: number;
  activities: number;
  completed?: boolean;
}

interface GradeMathContent {
  grade: string;
  ageRange: string;
  topicsEn: string;
  topicsAf: string;
  focus: MathTopic[];
}

export default function Mathematics() {
  const { t, language } = useLanguage();
  const [selectedGrade, setSelectedGrade] = useState("grade-r");
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [isLearningModalOpen, setIsLearningModalOpen] = useState(false);
  const [currentLearningTopic, setCurrentLearningTopic] = useState<MathTopic | null>(null);

  const mathContent: Record<string, GradeMathContent> = {
    "grade-r": {
      grade: "Grade R",
      ageRange: "5-6",
      topicsEn: "Foundation Mathematics - Number Sense & Patterns",
      topicsAf: "Grondslag Wiskunde - Getalsbesef & Patrone",
      focus: [
        {
          id: "counting",
          titleEn: "Counting & Number Recognition",
          titleAf: "Tel & Getalherkenning",
          descriptionEn: "Count objects up to 10, recognize numbers 1-10, understand more/less concepts",
          descriptionAf: "Tel voorwerpe tot 10, herken getalle 1-10, verstaan meer/minder begrippe",
          icon: Calculator,
          color: "text-blue-500",
          difficulty: 1,
          activities: 15,
          completed: true
        },
        {
          id: "patterns",
          titleEn: "Patterns & Sequences",
          titleAf: "Patrone & Rye",
          descriptionEn: "Create and continue simple patterns with objects, colors, and sounds",
          descriptionAf: "Skep en sit eenvoudige patrone voort met voorwerpe, kleure en klanke",
          icon: Puzzle,
          color: "text-purple-500",
          difficulty: 2,
          activities: 12,
          completed: false
        },
        {
          id: "shapes",
          titleEn: "2D Shapes",
          titleAf: "2D Vorms",
          descriptionEn: "Identify circles, squares, triangles, and rectangles in the environment",
          descriptionAf: "Identifiseer sirkels, vierkante, driehoeke en reghoeke in die omgewing",
          icon: Shapes,
          color: "text-green-500",
          difficulty: 1,
          activities: 10,
          completed: false
        },
        {
          id: "comparison",
          titleEn: "Size & Comparison",
          titleAf: "Grootte & Vergelyking",
          descriptionEn: "Compare big/small, long/short, heavy/light, full/empty",
          descriptionAf: "Vergelyk groot/klein, lank/kort, swaar/lig, vol/leeg",
          icon: Ruler,
          color: "text-orange-500",
          difficulty: 1,
          activities: 8,
          completed: false
        }
      ]
    },
    "grade-1": {
      grade: "Grade 1", 
      ageRange: "6-7",
      topicsEn: "Core Mathematics - Numbers, Operations & Geometry",
      topicsAf: "Kern Wiskunde - Getalle, Bewerkings & Meetkunde",
      focus: [
        {
          id: "numbers-20",
          titleEn: "Numbers 1-20",
          titleAf: "Getalle 1-20",
          descriptionEn: "Count, read, write and order numbers from 1 to 20",
          descriptionAf: "Tel, lees, skryf en rangskik getalle van 1 tot 20",
          icon: Calculator,
          color: "text-blue-500",
          difficulty: 2,
          activities: 20,
          completed: true
        },
        {
          id: "addition",
          titleEn: "Addition to 10",
          titleAf: "Optel tot 10",
          descriptionEn: "Add numbers using concrete objects and pictures (sums up to 10)",
          descriptionAf: "Tel getalle op met konkrete voorwerpe en prentjies (somme tot 10)",
          icon: Target,
          color: "text-green-500",
          difficulty: 3,
          activities: 25,
          completed: false
        },
        {
          id: "subtraction",
          titleEn: "Subtraction from 10",
          titleAf: "Aftrek van 10",
          descriptionEn: "Subtract using take-away method with concrete objects",
          descriptionAf: "Trek af deur wegneem metode met konkrete voorwerpe",
          icon: Target,
          color: "text-red-500",
          difficulty: 3,
          activities: 20,
          completed: false
        },
        {
          id: "3d-shapes",
          titleEn: "3D Objects",
          titleAf: "3D Voorwerpe",
          descriptionEn: "Identify cubes, spheres, cylinders, cones in real life",
          descriptionAf: "Identifiseer kubusse, sfere, silinders, kegels in die werklike lewe",
          icon: Shapes,
          color: "text-purple-500",
          difficulty: 2,
          activities: 15,
          completed: false
        },
        {
          id: "measurement",
          titleEn: "Measurement",
          titleAf: "Meting",
          descriptionEn: "Compare and order length, mass, and capacity using non-standard units",
          descriptionAf: "Vergelyk en rangskik lengte, massa en kapasiteit met nie-standaard eenhede",
          icon: Ruler,
          color: "text-orange-500",
          difficulty: 2,
          activities: 18,
          completed: false
        }
      ]
    },
    "grade-2": {
      grade: "Grade 2",
      ageRange: "7-8", 
      topicsEn: "Extended Mathematics - Place Value & Problem Solving",
      topicsAf: "Uitgebreide Wiskunde - Plekwaarde & Probleem Oplossing",
      focus: [
        {
          id: "numbers-50",
          titleEn: "Numbers 1-50",
          titleAf: "Getalle 1-50",
          descriptionEn: "Understand place value, count in 2s, 5s, 10s up to 50",
          descriptionAf: "Verstaan plekwaarde, tel in 2e, 5e, 10e tot 50",
          icon: Calculator,
          color: "text-blue-500",
          difficulty: 3,
          activities: 30,
          completed: true
        },
        {
          id: "addition-20",
          titleEn: "Addition to 20",
          titleAf: "Optel tot 20",
          descriptionEn: "Mental addition strategies, number bonds, word problems",
          descriptionAf: "Verstandelike optel strategieë, getalverbindings, woordprobleme",
          icon: Brain,
          color: "text-green-500",
          difficulty: 4,
          activities: 35,
          completed: false
        },
        {
          id: "subtraction-20",
          titleEn: "Subtraction from 20",
          titleAf: "Aftrek van 20",
          descriptionEn: "Mental subtraction, counting back, problem solving",
          descriptionAf: "Verstandelike aftrek, terug tel, probleem oplossing",
          icon: Brain,
          color: "text-red-500",
          difficulty: 4,
          activities: 30,
          completed: false
        },
        {
          id: "time",
          titleEn: "Time & Calendar",
          titleAf: "Tyd & Kalender",
          descriptionEn: "Read analogue clock (hour/half hour), days, weeks, months",
          descriptionAf: "Lees analoge klok (uur/half uur), dae, weke, maande",
          icon: Clock,
          color: "text-indigo-500",
          difficulty: 3,
          activities: 20,
          completed: false
        },
        {
          id: "money",
          titleEn: "Money & Coins",
          titleAf: "Geld & Munte",
          descriptionEn: "Recognize South African coins, count money, make amounts",
          descriptionAf: "Herken Suid-Afrikaanse munte, tel geld, maak bedrae",
          icon: Coins,
          color: "text-yellow-500",
          difficulty: 3,
          activities: 25,
          completed: false
        },
        {
          id: "geometry",
          titleEn: "Geometry & Position",
          titleAf: "Meetkunde & Posisie",
          descriptionEn: "Symmetry, position words (left/right, above/below)",
          descriptionAf: "Simmetrie, posisie woorde (links/regs, bo/onder)",
          icon: Shapes,
          color: "text-purple-500",
          difficulty: 3,
          activities: 22,
          completed: false
        }
      ]
    },
    "grade-3": {
      grade: "Grade 3",
      ageRange: "8-9",
      topicsEn: "Advanced Mathematics - Multi-digit Numbers & Data",
      topicsAf: "Gevorderde Wiskunde - Multi-syfer Getalle & Data",
      focus: [
        {
          id: "numbers-100",
          titleEn: "Numbers 1-100",
          titleAf: "Getalle 1-100",
          descriptionEn: "Place value to hundreds, skip counting, even/odd numbers",
          descriptionAf: "Plekwaarde tot honderde, spring tel, ewe/onewe getalle",
          icon: Calculator,
          color: "text-blue-500",
          difficulty: 4,
          activities: 40,
          completed: true
        },
        {
          id: "addition-100",
          titleEn: "Addition to 100",
          titleAf: "Optel tot 100",
          descriptionEn: "Two-digit addition with and without regrouping",
          descriptionAf: "Twee-syfer optel met en sonder hergroepering",
          icon: Brain,
          color: "text-green-500",
          difficulty: 5,
          activities: 45,
          completed: false
        },
        {
          id: "subtraction-100",
          titleEn: "Subtraction from 100",
          titleAf: "Aftrek van 100",
          descriptionEn: "Two-digit subtraction with borrowing techniques",
          descriptionAf: "Twee-syfer aftrek met leen tegnieke",
          icon: Brain,
          color: "text-red-500",
          difficulty: 5,
          activities: 40,
          completed: false
        },
        {
          id: "multiplication",
          titleEn: "Introduction to Multiplication",
          titleAf: "Inleiding tot Vermenigvuldiging",
          descriptionEn: "Times tables 2, 5, 10, arrays, repeated addition",
          descriptionAf: "Tafels 2, 5, 10, skikkings, herhaalde optel",
          icon: Target,
          color: "text-orange-500",
          difficulty: 5,
          activities: 35,
          completed: false
        },
        {
          id: "division",
          titleEn: "Introduction to Division",
          titleAf: "Inleiding tot Deling",
          descriptionEn: "Sharing equally, grouping, relationship to multiplication",
          descriptionAf: "Eweredig deel, groepering, verband met vermenigvuldiging",
          icon: Target,
          color: "text-pink-500",
          difficulty: 5,
          activities: 30,
          completed: false
        },
        {
          id: "fractions",
          titleEn: "Simple Fractions",
          titleAf: "Eenvoudige Breuke",
          descriptionEn: "Half, quarter, third using concrete objects and pictures",
          descriptionAf: "Half, kwart, derde met konkrete voorwerpe en prentjies",
          icon: Puzzle,
          color: "text-teal-500",
          difficulty: 4,
          activities: 25,
          completed: false
        },
        {
          id: "data",
          titleEn: "Data Handling",
          titleAf: "Data Hantering",
          descriptionEn: "Collect, organize and display data in tables and pictographs",
          descriptionAf: "Versamel, organiseer en vertoon data in tabelle en prentgrafieke",
          icon: BarChart3,
          color: "text-indigo-500",
          difficulty: 4,
          activities: 20,
          completed: false
        }
      ]
    }
  };

  const currentGrade = mathContent[selectedGrade];

  const getTopicTitle = (topic: MathTopic) => {
    return language === "af" ? topic.titleAf : topic.titleEn;
  };

  const getTopicDescription = (topic: MathTopic) => {
    return language === "af" ? topic.descriptionAf : topic.descriptionEn;
  };

  const getDifficultyLabel = (difficulty: number) => {
    const labels = {
      en: ["Beginner", "Easy", "Medium", "Hard", "Expert"],
      af: ["Beginner", "Maklik", "Medium", "Moeilik", "Deskundige"]
    };
    return labels[language][difficulty - 1] || labels[language][0];
  };

  const handleStartLearning = (topic: MathTopic) => {
    setCurrentLearningTopic(topic);
    setIsLearningModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            {t("subject.mathematics")} - {t("nav.grades")} R-3
          </h1>
          <p className="text-xl text-muted-foreground mb-6">
            {language === "af" 
              ? "Volledige CAPS-gerigtige wiskunde kurrikulum vir jong leerders"
              : "Complete CAPS-aligned mathematics curriculum for young learners"
            }
          </p>
          <div className="flex items-center justify-center space-x-4 mb-6">
            <Badge variant="outline" className="bg-blue-100 text-blue-800">
              {language === "af" ? "CAPS Goedgekeur" : "CAPS Approved"}
            </Badge>
            <Badge variant="outline" className="bg-green-100 text-green-800">
              {language === "af" ? "Interaktiewe Lesse" : "Interactive Lessons"}
            </Badge>
            <Badge variant="outline" className="bg-purple-100 text-purple-800">
              {language === "af" ? "Voortgang Dop" : "Progress Tracking"}
            </Badge>
          </div>
        </div>

        {/* Grade Selection */}
        <Tabs value={selectedGrade} onValueChange={setSelectedGrade} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8 h-auto">
            {Object.entries(mathContent).map(([key, content]) => (
              <TabsTrigger 
                key={key} 
                value={key} 
                className="flex flex-col p-4 h-auto data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                data-testid={`grade-tab-${key}`}
              >
                <span className="font-bold text-lg">{content.grade}</span>
                <span className="text-sm opacity-80">
                  {t("grade.age")} {content.ageRange} {t("grade.years")}
                </span>
              </TabsTrigger>
            ))}
          </TabsList>

          {Object.entries(mathContent).map(([key, content]) => (
            <TabsContent key={key} value={key} className="space-y-6">
              {/* Grade Overview */}
              <Card className="border-2 border-primary/20">
                <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10">
                  <CardTitle className="text-2xl flex items-center">
                    <Calculator className="mr-3 h-6 w-6 text-primary" />
                    {content.grade} {t("subject.mathematics")}
                  </CardTitle>
                  <p className="text-lg text-muted-foreground">
                    {language === "af" ? content.topicsAf : content.topicsEn}
                  </p>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <Book className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-blue-800">{content.focus.length}</div>
                      <div className="text-sm text-blue-600">
                        {language === "af" ? "Hoof Onderwerpe" : "Core Topics"}
                      </div>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <Play className="h-8 w-8 text-green-600 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-green-800">
                        {content.focus.reduce((sum, topic) => sum + topic.activities, 0)}
                      </div>
                      <div className="text-sm text-green-600">
                        {language === "af" ? "Aktiwiteite" : "Activities"}
                      </div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                      <Trophy className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-purple-800">
                        {Math.round((content.focus.filter(t => t.completed).length / content.focus.length) * 100)}%
                      </div>
                      <div className="text-sm text-purple-600">
                        {language === "af" ? "Voltooid" : "Completed"}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Topics Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {content.focus.map((topic) => (
                  <Card 
                    key={topic.id} 
                    className={`cursor-pointer transition-all hover:shadow-lg border-l-4 ${
                      topic.completed ? "border-l-green-500 bg-green-50" : "border-l-primary"
                    } ${selectedTopic === topic.id ? "ring-2 ring-primary" : ""}`}
                    onClick={() => setSelectedTopic(selectedTopic === topic.id ? null : topic.id)}
                    data-testid={`topic-${topic.id}`}
                  >
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                        <topic.icon className={`h-6 w-6 ${topic.color}`} />
                        {topic.completed && <CheckCircle className="h-5 w-5 text-green-500" />}
                      </div>
                      <CardTitle className="text-lg leading-tight">
                        {getTopicTitle(topic)}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4">
                        {getTopicDescription(topic)}
                      </p>
                      
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-xs text-muted-foreground">
                            {language === "af" ? "Moeilikheidsgraad" : "Difficulty"}
                          </span>
                          <Badge variant="outline" className="text-xs">
                            {getDifficultyLabel(topic.difficulty)}
                          </Badge>
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <span className="text-xs text-muted-foreground">
                            {language === "af" ? "Aktiwiteite" : "Activities"}
                          </span>
                          <span className="text-sm font-medium">{topic.activities}</span>
                        </div>

                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span>{language === "af" ? "Vordering" : "Progress"}</span>
                            <span>{topic.completed ? "100%" : "0%"}</span>
                          </div>
                          <Progress value={topic.completed ? 100 : 0} className="h-2" />
                        </div>

                        <Button 
                          className="w-full mt-3" 
                          size="sm"
                          variant={topic.completed ? "outline" : "default"}
                          onClick={() => handleStartLearning(topic)}
                          data-testid={`start-topic-${topic.id}`}
                        >
                          {topic.completed 
                            ? (language === "af" ? "Hersien" : "Review")
                            : (language === "af" ? "Begin Leer" : "Start Learning")
                          }
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Detailed Topic View */}
              {selectedTopic && (
                <Card className="border-2 border-primary">
                  <CardHeader className="bg-primary/5">
                    <CardTitle className="flex items-center text-xl">
                      <Star className="mr-2 h-5 w-5 text-primary" />
                      {language === "af" ? "Onderwerp Detail" : "Topic Details"}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h3 className="font-semibold mb-3">
                          {language === "af" ? "Leer Doelwitte" : "Learning Objectives"}
                        </h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          <li>• {language === "af" ? "Verstaan kern begrippe" : "Understand core concepts"}</li>
                          <li>• {language === "af" ? "Toepas in praktiese situasies" : "Apply in practical situations"}</li>
                          <li>• {language === "af" ? "Ontwikkel probleem-oplossing vaardighede" : "Develop problem-solving skills"}</li>
                          <li>• {language === "af" ? "Bou vertroue in wiskunde" : "Build confidence in mathematics"}</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="font-semibold mb-3">
                          {language === "af" ? "Aktiwiteit Tipes" : "Activity Types"}
                        </h3>
                        <div className="grid grid-cols-2 gap-2">
                          <Badge variant="outline">{language === "af" ? "Interaktiewe Speletjies" : "Interactive Games"}</Badge>
                          <Badge variant="outline">{language === "af" ? "Werkblaaie" : "Worksheets"}</Badge>
                          <Badge variant="outline">{language === "af" ? "Video Lesse" : "Video Lessons"}</Badge>
                          <Badge variant="outline">{language === "af" ? "Assesserings" : "Assessments"}</Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          ))}
        </Tabs>

        {/* Learning Activity Modal */}
        <Dialog open={isLearningModalOpen} onOpenChange={setIsLearningModalOpen}>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto" data-testid="learning-modal">
            {currentLearningTopic && (
              <>
                <DialogHeader>
                  <DialogTitle className="flex items-center text-2xl">
                    <currentLearningTopic.icon className={`mr-3 h-6 w-6 ${currentLearningTopic.color}`} />
                    {getTopicTitle(currentLearningTopic)}
                  </DialogTitle>
                  <DialogDescription className="text-lg">
                    {getTopicDescription(currentLearningTopic)}
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-6 mt-6">
                  {/* Learning Activity Interface */}
                  <Card className="border-2 border-primary/20" data-testid="activity">
                    <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10">
                      <CardTitle className="flex items-center">
                        <Lightbulb className="mr-2 h-5 w-5 text-primary" />
                        {language === "af" ? "Interaktiewe Aktiwiteit" : "Interactive Activity"}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6">
                      <div className="text-center py-8">
                        <div className="text-6xl mb-4">
                          {currentLearningTopic.id.includes('counting') ? '🔢' :
                           currentLearningTopic.id.includes('addition') ? '➕' :
                           currentLearningTopic.id.includes('subtraction') ? '➖' :
                           currentLearningTopic.id.includes('multiplication') ? '✖️' :
                           currentLearningTopic.id.includes('division') ? '➗' :
                           currentLearningTopic.id.includes('shapes') ? '🔺' :
                           currentLearningTopic.id.includes('time') ? '⏰' :
                           currentLearningTopic.id.includes('money') ? '💰' :
                           currentLearningTopic.id.includes('data') ? '📊' : '🧮'
                          }
                        </div>
                        <h3 className="text-xl font-bold mb-4">
                          {language === "af" 
                            ? `${getTopicTitle(currentLearningTopic)} - Leer Aktiwiteit`
                            : `${getTopicTitle(currentLearningTopic)} - Learning Activity`
                          }
                        </h3>
                        <p className="text-muted-foreground mb-6">
                          {language === "af"
                            ? "Hierdie is 'n interaktiewe leer ervaring wat binnekort beskikbaar sal wees!"
                            : "This is an interactive learning experience coming soon!"
                          }
                        </p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                          <div className="p-4 bg-blue-50 rounded-lg">
                            <Trophy className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                            <div className="text-lg font-bold text-blue-800">
                              {currentLearningTopic.activities}
                            </div>
                            <div className="text-sm text-blue-600">
                              {language === "af" ? "Aktiwiteite" : "Activities"}
                            </div>
                          </div>
                          <div className="p-4 bg-green-50 rounded-lg">
                            <Target className="h-8 w-8 text-green-600 mx-auto mb-2" />
                            <div className="text-lg font-bold text-green-800">
                              {getDifficultyLabel(currentLearningTopic.difficulty)}
                            </div>
                            <div className="text-sm text-green-600">
                              {language === "af" ? "Vlak" : "Level"}
                            </div>
                          </div>
                          <div className="p-4 bg-purple-50 rounded-lg">
                            <Brain className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                            <div className="text-lg font-bold text-purple-800">
                              {currentLearningTopic.completed ? "100%" : "0%"}
                            </div>
                            <div className="text-sm text-purple-600">
                              {language === "af" ? "Vordering" : "Progress"}
                            </div>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <h4 className="font-semibold text-lg">
                            {language === "af" ? "Kom Binnekort:" : "Coming Soon:"}
                          </h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <Badge variant="outline" className="p-3 text-sm">
                              🎮 {language === "af" ? "Interaktiewe Speletjies" : "Interactive Games"}
                            </Badge>
                            <Badge variant="outline" className="p-3 text-sm">
                              📝 {language === "af" ? "Oefening Werkblaaie" : "Practice Worksheets"}
                            </Badge>
                            <Badge variant="outline" className="p-3 text-sm">
                              🎥 {language === "af" ? "Video Lesse" : "Video Lessons"}
                            </Badge>
                            <Badge variant="outline" className="p-3 text-sm">
                              📊 {language === "af" ? "Vordering Dop" : "Progress Tracking"}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Action Buttons */}
                  <div className="flex justify-between items-center">
                    <Button 
                      variant="outline" 
                      onClick={() => setIsLearningModalOpen(false)}
                      data-testid="close-activity"
                    >
                      <X className="mr-2 h-4 w-4" />
                      {language === "af" ? "Sluit" : "Close"}
                    </Button>
                    <Button 
                      className="bg-primary text-primary-foreground"
                      data-testid="continue-learning"
                    >
                      {language === "af" ? "Gaan Voort" : "Continue Learning"}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}