import { Download, Play, FileText, Video, Headphones } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import VideoPlayer from "@/components/multimedia/video-player";
import WorksheetGenerator from "@/components/pdf/worksheet-generator";

export default function Resources() {
  const worksheets = [
    {
      title: "Grade R Activity Sheets",
      subject: "Multi-subject",
      grade: "R",
      count: 25,
      description: "Basic skills development worksheets covering phonics, numbers, and life skills"
    },
    {
      title: "Phonics Practice Sheets",
      subject: "Literacy",
      grade: "1-2",
      count: 18,
      description: "Letter recognition, sound matching, and early reading exercises"
    },
    {
      title: "Math Exercise Sheets",
      subject: "Numeracy",
      grade: "2-3",
      count: 30,
      description: "Addition, subtraction, multiplication, and problem-solving activities"
    },
    {
      title: "Reading Comprehension",
      subject: "Literacy",
      grade: "3",
      count: 15,
      description: "Story-based questions and vocabulary building exercises"
    }
  ];

  const videos = [
    {
      title: "ABC Adventure Song",
      duration: "3:45",
      description: "Learn the alphabet with fun songs and animations",
      emoji: "🎵"
    },
    {
      title: "Counting with Animals",
      duration: "4:20",
      description: "Number recognition and counting practice",
      emoji: "🐾"
    },
    {
      title: "Safety at School",
      duration: "5:15",
      description: "Important safety rules and guidelines",
      emoji: "🏫"
    },
    {
      title: "Healthy Habits",
      duration: "3:30",
      description: "Learn about good hygiene and healthy living",
      emoji: "🥗"
    }
  ];

  const audioResources = [
    { title: "Phonics Audio Stories", count: 12, duration: "2-4 min each" },
    { title: "Math Songs Collection", count: 8, duration: "3-5 min each" },
    { title: "Life Skills Stories", count: 10, duration: "4-6 min each" },
    { title: "Bedtime Stories", count: 15, duration: "5-8 min each" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Learning Resources</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Access our comprehensive library of worksheets, videos, and interactive materials
          </p>
        </div>

        <Tabs defaultValue="worksheets" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="worksheets" data-testid="tab-worksheets">
              📝 Worksheets
            </TabsTrigger>
            <TabsTrigger value="multimedia" data-testid="tab-multimedia">
              🎬 Videos & Audio
            </TabsTrigger>
            <TabsTrigger value="interactive" data-testid="tab-interactive">
              🎮 Interactive Content
            </TabsTrigger>
          </TabsList>

          {/* Worksheets Tab */}
          <TabsContent value="worksheets" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="mr-2 h-5 w-5" />
                  Downloadable Worksheets
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {worksheets.map((worksheet, index) => (
                    <WorksheetGenerator
                      key={index}
                      title={worksheet.title}
                      subject={worksheet.subject}
                      grade={worksheet.grade}
                      worksheetCount={worksheet.count}
                      description={worksheet.description}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-purple-100">
              <CardContent className="p-6">
                <div className="text-center">
                  <div className="text-4xl mb-4">📋</div>
                  <h3 className="text-lg font-semibold text-purple-800 mb-2">CAPS Curriculum Aligned</h3>
                  <p className="text-purple-700 text-sm">
                    All worksheets are printer-friendly and aligned with the South African CAPS curriculum standards
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Multimedia Tab */}
          <TabsContent value="multimedia" className="space-y-6">
            {/* Video Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Video className="mr-2 h-5 w-5" />
                  Educational Videos
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {videos.map((video, index) => (
                    <VideoPlayer
                      key={index}
                      title={video.title}
                      duration={video.duration}
                      description={video.description}
                      thumbnailEmoji={video.emoji}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Audio Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Headphones className="mr-2 h-5 w-5" />
                  Audio Resources
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {audioResources.map((audio, index) => (
                    <div
                      key={index}
                      className="bg-blue-50 p-4 rounded-lg flex items-center justify-between hover:bg-blue-100 transition-colors"
                      data-testid={`audio-resource-${index}`}
                    >
                      <div className="flex items-center">
                        <Headphones className="text-cyan-600 mr-3 h-5 w-5" />
                        <div>
                          <p className="font-medium text-foreground">{audio.title}</p>
                          <p className="text-sm text-muted-foreground">
                            {audio.count} tracks • {audio.duration}
                          </p>
                        </div>
                      </div>
                      <Button size="sm" variant="outline" data-testid={`play-audio-${index}`}>
                        <Play className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Interactive Content Tab */}
          <TabsContent value="interactive" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="bg-gradient-to-br from-pink-100 to-purple-100 hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-4">🎨</div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Digital Coloring Book</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    Interactive coloring activities with educational themes
                  </p>
                  <Button className="w-full" data-testid="open-coloring-book">
                    Open Activity
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-blue-100 to-cyan-100 hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-4">🧩</div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Puzzle Games</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    Shape matching and logic puzzles for problem-solving skills
                  </p>
                  <Button className="w-full" data-testid="open-puzzle-games">
                    Play Puzzles
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-100 to-emerald-100 hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-4">🎭</div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Story Theater</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    Interactive storytelling with character voices and animations
                  </p>
                  <Button className="w-full" data-testid="open-story-theater">
                    Start Story
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-orange-100 to-yellow-100 hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-4">🎵</div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Music Maker</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    Create simple melodies and learn about rhythm and sound
                  </p>
                  <Button className="w-full" data-testid="open-music-maker">
                    Make Music
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-indigo-100 to-purple-100 hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-4">🔬</div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Science Explorer</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    Simple science experiments and nature observations
                  </p>
                  <Button className="w-full" data-testid="open-science-explorer">
                    Explore Science
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-red-100 to-pink-100 hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-4">🏃</div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Movement Games</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    Physical activity games that promote health and coordination
                  </p>
                  <Button className="w-full" data-testid="open-movement-games">
                    Get Moving
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
