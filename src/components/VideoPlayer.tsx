import { useState, useRef, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Slider } from './ui/slider';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Settings,
  Subtitles,
  SkipForward,
  SkipBack,
  Download,
  CheckCircle2
} from 'lucide-react';

interface VideoPlayerProps {
  videoTitle: string;
  videoUrl: string;
  duration: string;
  onProgressUpdate?: (progress: number) => void;
  onComplete?: () => void;
  ceCredits?: number;
}

export function VideoPlayer({
  videoTitle,
  videoUrl,
  duration,
  onProgressUpdate,
  onComplete,
  ceCredits
}: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [totalTime] = useState(2700); // 45 minutes in seconds
  const [volume, setVolume] = useState(75);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [quality, setQuality] = useState('1080p');
  const [showSettings, setShowSettings] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Simulate video playback
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentTime((prev) => {
          const newTime = prev + playbackSpeed;
          if (newTime >= totalTime) {
            setIsPlaying(false);
            setIsCompleted(true);
            onComplete?.();
            return totalTime;
          }

          // Update progress every 5%
          const progress = Math.floor((newTime / totalTime) * 100);
          if (progress % 5 === 0) {
            onProgressUpdate?.(progress);
          }

          return newTime;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, playbackSpeed, totalTime, onProgressUpdate, onComplete]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const handleSeek = (value: number[]) => {
    setCurrentTime(value[0]);
  };

  const skip = (seconds: number) => {
    setCurrentTime((prev) => Math.max(0, Math.min(totalTime, prev + seconds)));
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progressPercentage = (currentTime / totalTime) * 100;

  return (
    <div className="space-y-4">
      {/* Video Player */}
      <Card className="overflow-hidden border-2 border-border">
        {/* Video Display Area */}
        <div className="relative bg-black aspect-video flex items-center justify-center">
          {/* Video Thumbnail/Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white space-y-4">
                <div className="h-20 w-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto">
                  {isPlaying ? (
                    <Pause className="h-10 w-10" />
                  ) : (
                    <Play className="h-10 w-10 ml-1" />
                  )}
                </div>
                <div>
                  <p className="text-xl font-semibold">{videoTitle}</p>
                  <p className="text-white/60 text-sm mt-1">
                    {isPlaying ? 'Playing...' : 'Paused'} • {quality} • {playbackSpeed}x
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Completion Badge */}
          {isCompleted && (
            <div className="absolute top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-full flex items-center gap-2 animate-in fade-in zoom-in">
              <CheckCircle2 className="h-5 w-5" />
              <span className="font-semibold">Completed!</span>
            </div>
          )}

          {/* CE Credits Badge */}
          {ceCredits && (
            <div className="absolute top-4 left-4">
              <Badge className="bg-yellow-500 text-black text-sm px-3 py-1">
                {ceCredits} CE Credits
              </Badge>
            </div>
          )}

          {/* Quality Indicator */}
          <div className="absolute bottom-20 right-4">
            <Badge variant="secondary" className="backdrop-blur-sm bg-black/50 text-white">
              {quality}
            </Badge>
          </div>

          {/* Controls Overlay */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
            {/* Progress Bar */}
            <div className="mb-4">
              <Slider
                value={[currentTime]}
                max={totalTime}
                step={1}
                onValueChange={handleSeek}
                className="cursor-pointer"
              />
              <div className="flex items-center justify-between text-xs text-white mt-1">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(totalTime)}</span>
              </div>
            </div>

            {/* Control Buttons */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {/* Skip Back */}
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-white/20"
                  onClick={() => skip(-10)}
                >
                  <SkipBack className="h-5 w-5" />
                </Button>

                {/* Play/Pause */}
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-white/20"
                  onClick={togglePlay}
                >
                  {isPlaying ? (
                    <Pause className="h-6 w-6" />
                  ) : (
                    <Play className="h-6 w-6 ml-1" />
                  )}
                </Button>

                {/* Skip Forward */}
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-white/20"
                  onClick={() => skip(10)}
                >
                  <SkipForward className="h-5 w-5" />
                </Button>

                {/* Volume */}
                <div className="flex items-center gap-2 ml-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-white hover:bg-white/20"
                    onClick={toggleMute}
                  >
                    {isMuted || volume === 0 ? (
                      <VolumeX className="h-5 w-5" />
                    ) : (
                      <Volume2 className="h-5 w-5" />
                    )}
                  </Button>
                  <div className="w-24 hidden md:block">
                    <Slider
                      value={[isMuted ? 0 : volume]}
                      max={100}
                      step={1}
                      onValueChange={(val) => {
                        setVolume(val[0]);
                        setIsMuted(val[0] === 0);
                      }}
                    />
                  </div>
                  <span className="text-white text-sm hidden md:block">{volume}%</span>
                </div>

                {/* Time Display */}
                <div className="text-white text-sm ml-4 hidden lg:block">
                  {formatTime(currentTime)} / {formatTime(totalTime)}
                </div>
              </div>

              <div className="flex items-center gap-2">
                {/* Playback Speed */}
                <div className="relative">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-white hover:bg-white/20 text-sm"
                    onClick={() => {
                      const speeds = [0.5, 0.75, 1, 1.25, 1.5, 2];
                      const currentIndex = speeds.indexOf(playbackSpeed);
                      const nextSpeed = speeds[(currentIndex + 1) % speeds.length];
                      setPlaybackSpeed(nextSpeed);
                    }}
                  >
                    {playbackSpeed}x
                  </Button>
                </div>

                {/* Subtitles */}
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-white/20"
                >
                  <Subtitles className="h-5 w-5" />
                </Button>

                {/* Settings */}
                <div className="relative">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-white hover:bg-white/20"
                    onClick={() => setShowSettings(!showSettings)}
                  >
                    <Settings className="h-5 w-5" />
                  </Button>

                  {showSettings && (
                    <Card className="absolute bottom-full right-0 mb-2 p-2 w-48">
                      <div className="space-y-2">
                        <p className="text-sm font-semibold px-2">Quality</p>
                        {['2160p', '1080p', '720p', '480p', '360p'].map((q) => (
                          <Button
                            key={q}
                            variant={quality === q ? 'default' : 'ghost'}
                            size="sm"
                            className="w-full justify-start"
                            onClick={() => {
                              setQuality(q);
                              setShowSettings(false);
                            }}
                          >
                            {q} {q === '1080p' && '(HD)'}
                          </Button>
                        ))}
                      </div>
                    </Card>
                  )}
                </div>

                {/* Fullscreen */}
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-white/20"
                >
                  <Maximize className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Video Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
              <Play className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Progress</p>
              <p className="text-xl font-bold">{Math.floor(progressPercentage)}%</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
              <Settings className="h-5 w-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Quality</p>
              <p className="text-xl font-bold">{quality}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
              <Download className="h-5 w-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Duration</p>
              <p className="text-xl font-bold">{duration}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Completion Notice */}
      {isCompleted && ceCredits && (
        <Card className="p-6 bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border-2 border-green-200 dark:border-green-800">
          <div className="flex items-start gap-4">
            <div className="h-12 w-12 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
              <CheckCircle2 className="h-6 w-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold mb-2">Congratulations!</h3>
              <p className="text-muted-foreground mb-4">
                You've completed this video and earned {ceCredits} CE credits. Your certificate
                is being generated and will be available in your profile shortly.
              </p>
              <Button className="bg-green-600 hover:bg-green-700 text-white">
                View Certificate
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Video Features */}
      <Card className="p-4">
        <h3 className="font-semibold mb-3">Video Features</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="flex items-center gap-2 text-sm">
            <CheckCircle2 className="h-4 w-4 text-green-500" />
            <span>HD Quality</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <CheckCircle2 className="h-4 w-4 text-green-500" />
            <span>Subtitles</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <CheckCircle2 className="h-4 w-4 text-green-500" />
            <span>Variable Speed</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <CheckCircle2 className="h-4 w-4 text-green-500" />
            <span>Mobile Ready</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
