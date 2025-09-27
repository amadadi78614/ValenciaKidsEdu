import { useState } from "react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface VideoPlayerProps {
  title: string;
  duration: string;
  description?: string;
  thumbnailEmoji?: string;
}

export default function VideoPlayer({ 
  title, 
  duration, 
  description, 
  thumbnailEmoji = "🎥" 
}: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
    // In a real implementation, this would control actual video playback
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <Card className="w-full max-w-md" data-testid="video-player">
      <CardContent className="p-0">
        {/* Video Thumbnail/Player Area */}
        <div className="aspect-video bg-gradient-to-br from-blue-200 to-cyan-200 rounded-t-lg flex items-center justify-center relative overflow-hidden">
          <div className="text-center">
            <div className="text-6xl mb-2">{thumbnailEmoji}</div>
            <p className="text-blue-700 font-medium">{title}</p>
          </div>
          
          {/* Play Button Overlay */}
          {!isPlaying && (
            <Button
              size="icon"
              className="absolute inset-0 w-full h-full bg-black/20 hover:bg-black/30 border-0 rounded-t-lg"
              onClick={togglePlay}
              data-testid="play-button"
            >
              <Play className="h-12 w-12 text-white" />
            </Button>
          )}

          {/* Playing State Overlay */}
          {isPlaying && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <div className="text-white text-center">
                <div className="text-4xl mb-2">▶️</div>
                <p>Now Playing...</p>
              </div>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-semibold text-foreground">{title}</h4>
              {description && (
                <p className="text-sm text-muted-foreground">{description}</p>
              )}
              <p className="text-sm text-muted-foreground">Duration: {duration}</p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full transition-all duration-300" 
                style={{ width: `${(currentTime / 225) * 100}%` }}
                data-testid="progress-bar"
              />
            </div>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{formatTime(currentTime)}</span>
              <span>{duration}</span>
            </div>
          </div>

          {/* Control Buttons */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="icon"
                onClick={togglePlay}
                data-testid="play-pause-button"
              >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={toggleMute}
                data-testid="mute-button"
              >
                {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </Button>
            </div>
            <div className="text-xs text-muted-foreground">
              {isPlaying ? "Playing" : "Paused"}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
