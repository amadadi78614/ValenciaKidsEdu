import { useParams } from "wouter";
import { ArrowLeft, Play, FileText, Video, Headphones } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PhonicsGame from "@/components/games/phonics-game";
import MathGame from "@/components/games/math-game";
import SightWordsGame from "@/components/games/sight-words-game";
import { mediaService, EDUCATIONAL_AUDIO, EDUCATIONAL_VIDEOS } from "@/lib/media-service";
import { pdfService, WORKSHEET_CONTENT } from "@/lib/pdf-service";
import { useToast } from "@/hooks/use-toast";

export default function Grade() {
  const { gradeLevel } = useParams();
  const { toast } = useToast();

  const gradeData = {
    R: { name: "Grade R", color: "pink", ages: "Ages 5-6" },
    1: { name: "Grade 1", color: "blue", ages: "Ages 6-7" },
    2: { name: "Grade 2", color: "green", ages: "Ages 7-8" },
    3: { name: "Grade 3", color: "orange", ages: "Ages 8-9" },
  };

  const grade = gradeData[gradeLevel as keyof typeof gradeData];

  // Multimedia handler functions
  const handlePlayAudio = async (audioType: string, title: string) => {
    try {
      const audioSrc = EDUCATIONAL_AUDIO[audioType as keyof typeof EDUCATIONAL_AUDIO];
      await mediaService.playAudio(audioSrc, title);
      toast({
        title: "Playing Audio",
        description: `Now playing: ${title}`,
      });
    } catch (error) {
      toast({
        title: "Audio Error",
        description: "Could not play audio file. This is a demo - audio files would be loaded from your content management system.",
        variant: "destructive",
      });
    }
  };

  const handlePlayVideo = async (videoType: string, title: string) => {
    try {
      const videoSrc = EDUCATIONAL_VIDEOS[videoType as keyof typeof EDUCATIONAL_VIDEOS];
      await mediaService.playVideo(videoSrc, title);
      toast({
        title: "Playing Video",
        description: `Now playing: ${title}`,
      });
    } catch (error) {
      toast({
        title: "Video Error", 
        description: "Could not play video file. This is a demo - video files would be loaded from your content management system.",
        variant: "destructive",
      });
    }
  };

  const handleDownloadWorksheet = async (subject: string, title: string) => {
    try {
      const gradeKey = gradeLevel as keyof typeof WORKSHEET_CONTENT;
      const subjectKey = subject as keyof typeof WORKSHEET_CONTENT[typeof gradeKey];
      const content = WORKSHEET_CONTENT[gradeKey]?.[subjectKey] || [
        "Sample worksheet content",
        "Practice problems for " + title,
        "Complete the exercises below"
      ];

      await pdfService.generateWorksheet({
        grade: grade.name,
        subject: subject,
        title: title,
        content: content
      });

      toast({
        title: "Download Started",
        description: `${title} worksheet has been downloaded`,
      });
    } catch (error) {
      toast({
        title: "Download Error",
        description: "Could not generate worksheet. This is a demo - in production, PDFs would be properly generated.",
        variant: "destructive",
      });
    }
  };

  if (!grade) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Grade not found</h2>
          <Link href="/">
            <Button>Back to Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center mb-8">
          <Link href="/">
            <Button variant="ghost" size="sm" className="mr-4" data-testid="back-to-home">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">{grade.name} Learning Hub</h1>
            <p className="text-muted-foreground">{grade.ages} • Interactive Learning Activities</p>
          </div>
        </div>

        {/* Learning Tabs */}
        <Tabs defaultValue="literacy" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="literacy" data-testid="tab-literacy">
              📖 Literacy
            </TabsTrigger>
            <TabsTrigger value="numeracy" data-testid="tab-numeracy">
              🔢 Numeracy
            </TabsTrigger>
            <TabsTrigger value="lifeskills" data-testid="tab-lifeskills">
              🌟 Life Skills
            </TabsTrigger>
          </TabsList>

          {/* Literacy Tab */}
          <TabsContent value="literacy" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Interactive Games */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Play className="mr-2 h-5 w-5" />
                    Interactive Games
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <PhonicsGame grade={gradeLevel!} />
                    <SightWordsGame grade={gradeLevel!} />
                    <div className="bg-primary/10 p-4 rounded-lg cursor-pointer hover:bg-primary/20 transition-colors">
                      <h4 className="font-semibold mb-2">📚 Story Builder</h4>
                      <p className="text-sm text-muted-foreground">Create your own interactive stories</p>
                    </div>
                    <div className="bg-primary/10 p-4 rounded-lg cursor-pointer hover:bg-primary/20 transition-colors">
                      <h4 className="font-semibold mb-2">✏️ Writing Practice</h4>
                      <p className="text-sm text-muted-foreground">Practice letter formation and writing</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Resources */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <FileText className="mr-2 h-5 w-5" />
                    Learning Resources
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div>
                        <h5 className="font-medium">Phonics Worksheets</h5>
                        <p className="text-sm text-muted-foreground">8 printable activities</p>
                      </div>
                      <Button 
                        size="sm" 
                        data-testid="download-phonics-worksheets"
                        onClick={() => handleDownloadWorksheet('literacy', 'Phonics Worksheets')}
                      >
                        Download PDF
                      </Button>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div>
                        <h5 className="font-medium">Reading Comprehension</h5>
                        <p className="text-sm text-muted-foreground">5 story sheets</p>
                      </div>
                      <Button 
                        size="sm" 
                        data-testid="download-reading-worksheets"
                        onClick={() => handleDownloadWorksheet('literacy', 'Reading Comprehension')}
                      >
                        Download PDF
                      </Button>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div className="flex items-center">
                        <Video className="mr-2 h-4 w-4" />
                        <div>
                          <h5 className="font-medium">Alphabet Song</h5>
                          <p className="text-sm text-muted-foreground">3:45 duration</p>
                        </div>
                      </div>
                      <Button 
                        size="sm" 
                        data-testid="play-alphabet-video"
                        onClick={() => handlePlayVideo('alphabetVideo', 'Alphabet Song')}
                      >
                        <Play className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div className="flex items-center">
                        <Headphones className="mr-2 h-4 w-4" />
                        <div>
                          <h5 className="font-medium">Phonics Audio</h5>
                          <p className="text-sm text-muted-foreground">Letter sounds collection</p>
                        </div>
                      </div>
                      <Button 
                        size="sm" 
                        data-testid="play-phonics-audio"
                        onClick={() => handlePlayAudio('phonicsAudio', 'Phonics Audio Collection')}
                      >
                        <Play className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Numeracy Tab */}
          <TabsContent value="numeracy" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Play className="mr-2 h-5 w-5" />
                    Math Games
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <MathGame grade={gradeLevel!} />
                    <div className="bg-accent/10 p-4 rounded-lg cursor-pointer hover:bg-accent/20 transition-colors">
                      <h4 className="font-semibold mb-2">🎯 Number Recognition</h4>
                      <p className="text-sm text-muted-foreground">Learn numbers 1-20</p>
                    </div>
                    <div className="bg-accent/10 p-4 rounded-lg cursor-pointer hover:bg-accent/20 transition-colors">
                      <h4 className="font-semibold mb-2">🔢 Counting Games</h4>
                      <p className="text-sm text-muted-foreground">Interactive counting activities</p>
                    </div>
                    <div className="bg-accent/10 p-4 rounded-lg cursor-pointer hover:bg-accent/20 transition-colors">
                      <h4 className="font-semibold mb-2">📊 Shape Explorer</h4>
                      <p className="text-sm text-muted-foreground">Learn shapes and patterns</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Math Resources</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div>
                      <h5 className="font-medium">Addition Practice</h5>
                      <p className="text-sm text-muted-foreground">10 worksheets</p>
                    </div>
                    <Button 
                      size="sm" 
                      data-testid="download-math-worksheets"
                      onClick={() => handleDownloadWorksheet('math', 'Addition Practice')}
                    >
                      Download PDF
                    </Button>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div>
                      <h5 className="font-medium">Counting Songs</h5>
                      <p className="text-sm text-muted-foreground">Audio collection</p>
                    </div>
                    <Button 
                      size="sm" 
                      data-testid="play-counting-songs"
                      onClick={() => handlePlayAudio('countingSongs', 'Counting Songs')}
                    >
                      <Play className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Life Skills Tab */}
          <TabsContent value="lifeskills" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Play className="mr-2 h-5 w-5" />
                    Life Skills Activities
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-orange-100 p-4 rounded-lg cursor-pointer hover:bg-orange-200 transition-colors">
                      <h4 className="font-semibold mb-2">🤝 Social Skills</h4>
                      <p className="text-sm text-muted-foreground">Learn about friendship</p>
                    </div>
                    <div className="bg-orange-100 p-4 rounded-lg cursor-pointer hover:bg-orange-200 transition-colors">
                      <h4 className="font-semibold mb-2">🏥 Health & Safety</h4>
                      <p className="text-sm text-muted-foreground">Stay safe and healthy</p>
                    </div>
                    <div className="bg-orange-100 p-4 rounded-lg cursor-pointer hover:bg-orange-200 transition-colors">
                      <h4 className="font-semibold mb-2">🌍 Environment</h4>
                      <p className="text-sm text-muted-foreground">Care for our world</p>
                    </div>
                    <div className="bg-orange-100 p-4 rounded-lg cursor-pointer hover:bg-orange-200 transition-colors">
                      <h4 className="font-semibold mb-2">🎨 Creative Arts</h4>
                      <p className="text-sm text-muted-foreground">Express creativity</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Life Skills Resources</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div>
                      <h5 className="font-medium">Safety Guidelines</h5>
                      <p className="text-sm text-muted-foreground">Illustrated guide</p>
                    </div>
                    <Button 
                      size="sm" 
                      data-testid="download-safety-guide"
                      onClick={() => handleDownloadWorksheet('lifeskills', 'Safety Guidelines')}
                    >
                      Download PDF
                    </Button>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div>
                      <h5 className="font-medium">Social Stories</h5>
                      <p className="text-sm text-muted-foreground">Video collection</p>
                    </div>
                    <Button 
                      size="sm" 
                      data-testid="play-social-videos"
                      onClick={() => handlePlayVideo('socialVideos', 'Social Stories')}
                    >
                      <Play className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
