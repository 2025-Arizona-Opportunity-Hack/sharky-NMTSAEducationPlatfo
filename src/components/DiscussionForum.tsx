import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { Input } from './ui/input';
import {
  MessageSquare,
  ThumbsUp,
  Reply,
  Search,
  Plus,
  Users,
  TrendingUp,
  Clock,
  Pin,
  Award,
  CheckCircle2
} from 'lucide-react';

interface DiscussionThread {
  id: string;
  title: string;
  author: {
    name: string;
    credentials: string;
    avatar: string;
    isModerator: boolean;
  };
  content: string;
  likes: number;
  replies: number;
  views: number;
  isPinned: boolean;
  category: string;
  createdAt: string;
  lastActivity: string;
}

interface Reply {
  id: string;
  author: {
    name: string;
    credentials: string;
    avatar: string;
    isModerator: boolean;
  };
  content: string;
  likes: number;
  createdAt: string;
}

const mockThreads: DiscussionThread[] = [
  {
    id: '1',
    title: 'Best techniques for treating chronic lower back pain?',
    author: {
      name: 'Dr. Sarah Mitchell',
      credentials: 'PhD, LMT, NMT-C',
      avatar: 'SM',
      isModerator: true
    },
    content: 'What are your go-to techniques for clients with chronic lower back pain? Looking to expand my treatment approach.',
    likes: 24,
    replies: 18,
    views: 342,
    isPinned: true,
    category: 'Clinical Techniques',
    createdAt: '2024-10-08',
    lastActivity: '2 hours ago'
  },
  {
    id: '2',
    title: 'CE Credits: AMTA reporting requirements clarification',
    author: {
      name: 'James Richardson',
      credentials: 'MS, LMT',
      avatar: 'JR',
      isModerator: false
    },
    content: 'Can someone clarify the process for reporting CE credits to AMTA? I completed several courses here.',
    likes: 15,
    replies: 12,
    views: 289,
    isPinned: false,
    category: 'Professional Development',
    createdAt: '2024-10-07',
    lastActivity: '5 hours ago'
  },
  {
    id: '3',
    title: 'Advice for first-time NMT clients',
    author: {
      name: 'Lisa Anderson',
      credentials: 'Client',
      avatar: 'LA',
      isModerator: false
    },
    content: 'Starting my first NMT session next week. Any advice on what to expect or how to prepare?',
    likes: 8,
    replies: 22,
    views: 156,
    isPinned: false,
    category: 'Client Support',
    createdAt: '2024-10-06',
    lastActivity: '1 day ago'
  },
  {
    id: '4',
    title: 'Trigger point referral patterns - upper trapezius',
    author: {
      name: 'Dr. Michael Torres',
      credentials: 'DC, NMT-C',
      avatar: 'MT',
      isModerator: true
    },
    content: 'Let\'s discuss the various referral patterns of upper trapezius trigger points and effective treatment strategies.',
    likes: 31,
    replies: 25,
    views: 467,
    isPinned: true,
    category: 'Clinical Techniques',
    createdAt: '2024-10-05',
    lastActivity: '3 hours ago'
  },
  {
    id: '5',
    title: 'Home exercise recommendations for clients',
    author: {
      name: 'Emily Chen',
      credentials: 'PT, DPT',
      avatar: 'EC',
      isModerator: false
    },
    content: 'What home exercises do you typically recommend to clients between sessions?',
    likes: 19,
    replies: 31,
    views: 523,
    isPinned: false,
    category: 'Client Care',
    createdAt: '2024-10-04',
    lastActivity: '6 hours ago'
  }
];

const mockReplies: Reply[] = [
  {
    id: 'r1',
    author: {
      name: 'Dr. Amanda Foster',
      credentials: 'DO, NMT-C',
      avatar: 'AF',
      isModerator: true
    },
    content: 'Great question! For chronic lower back pain, I typically start with assessment of the quadratus lumborum and iliopsoas. These are often the primary contributors. I use a combination of compression techniques and post-isometric relaxation.',
    likes: 12,
    createdAt: '2024-10-08'
  },
  {
    id: 'r2',
    author: {
      name: 'Kevin Thompson',
      credentials: 'PT, DPT, NMT-C',
      avatar: 'KT',
      isModerator: false
    },
    content: 'I agree with Dr. Foster. I\'d also add that assessing hip flexor tightness and addressing any pelvic misalignment is crucial. The piriformis can also refer pain to the lower back.',
    likes: 8,
    createdAt: '2024-10-08'
  },
  {
    id: 'r3',
    author: {
      name: 'Maria Santos',
      credentials: 'LMT, NMT-C',
      avatar: 'MS',
      isModerator: false
    },
    content: 'Don\'t forget about the glutes! Trigger points in gluteus medius often contribute to lower back pain patterns. I always incorporate glute work in my lower back protocols.',
    likes: 15,
    createdAt: '2024-10-08'
  }
];

export function DiscussionForum() {
  const [selectedThread, setSelectedThread] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewThread, setShowNewThread] = useState(false);
  const [newThreadTitle, setNewThreadTitle] = useState('');
  const [newThreadContent, setNewThreadContent] = useState('');
  const [replyContent, setReplyContent] = useState('');

  const filteredThreads = mockThreads.filter(thread =>
    thread.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    thread.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedThreadData = mockThreads.find(t => t.id === selectedThread);

  const handleCreateThread = () => {
    alert(`Thread created!\nTitle: ${newThreadTitle}\nContent: ${newThreadContent}`);
    setShowNewThread(false);
    setNewThreadTitle('');
    setNewThreadContent('');
  };

  const handlePostReply = () => {
    alert(`Reply posted: ${replyContent}`);
    setReplyContent('');
  };

  if (selectedThread && selectedThreadData) {
    return (
      <div className="space-y-6">
        {/* Back Button */}
        <Button variant="outline" onClick={() => setSelectedThread(null)}>
          ← Back to Forum
        </Button>

        {/* Thread Header */}
        <Card className="p-6">
          {selectedThreadData.isPinned && (
            <Badge className="bg-purple-500 mb-3">
              <Pin className="h-3 w-3 mr-1" />
              Pinned
            </Badge>
          )}
          <h1 className="text-2xl font-bold mb-4">{selectedThreadData.title}</h1>

          {/* Author Info */}
          <div className="flex items-start gap-4 mb-4">
            <div className="h-12 w-12 bg-gradient-to-br from-purple-400 to-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
              {selectedThreadData.author.avatar}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-semibold">{selectedThreadData.author.name}</span>
                {selectedThreadData.author.isModerator && (
                  <Badge className="bg-green-500 text-white text-xs">Moderator</Badge>
                )}
                <span className="text-sm text-muted-foreground">• {selectedThreadData.createdAt}</span>
              </div>
              <p className="text-sm text-muted-foreground">{selectedThreadData.author.credentials}</p>
            </div>
          </div>

          <p className="text-lg mb-4">{selectedThreadData.content}</p>

          {/* Thread Stats */}
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <button className="flex items-center gap-1 hover:text-foreground transition-colors">
              <ThumbsUp className="h-4 w-4" />
              <span>{selectedThreadData.likes}</span>
            </button>
            <span className="flex items-center gap-1">
              <MessageSquare className="h-4 w-4" />
              <span>{selectedThreadData.replies} replies</span>
            </span>
            <span className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              <span>{selectedThreadData.views} views</span>
            </span>
          </div>
        </Card>

        {/* Replies */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">{mockReplies.length} Replies</h2>

          {mockReplies.map(reply => (
            <Card key={reply.id} className="p-5">
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 bg-gradient-to-br from-purple-400 to-blue-500 rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0">
                  {reply.author.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-semibold">{reply.author.name}</span>
                    {reply.author.isModerator && (
                      <Badge className="bg-green-500 text-white text-xs">Moderator</Badge>
                    )}
                    <span className="text-sm text-muted-foreground">• {reply.createdAt}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{reply.author.credentials}</p>
                  <p className="mb-3">{reply.content}</p>
                  <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
                    <ThumbsUp className="h-4 w-4" />
                    <span>{reply.likes}</span>
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Reply Form */}
        <Card className="p-5">
          <h3 className="font-semibold mb-4">Post a Reply</h3>
          <Textarea
            placeholder="Share your thoughts or expertise..."
            value={replyContent}
            onChange={(e) => setReplyContent(e.target.value)}
            className="mb-4 min-h-[120px]"
          />
          <Button
            onClick={handlePostReply}
            disabled={!replyContent.trim()}
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
          >
            <Reply className="h-4 w-4 mr-2" />
            Post Reply
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Forum Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Community Forum</h1>
          <p className="text-muted-foreground">
            Connect with peers, share insights, and learn from the community
          </p>
        </div>
        <Button
          onClick={() => setShowNewThread(true)}
          className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
        >
          <Plus className="h-4 w-4 mr-2" />
          New Thread
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
              <MessageSquare className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Threads</p>
              <p className="text-2xl font-bold">{mockThreads.length}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
              <Users className="h-5 w-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Active Members</p>
              <p className="text-2xl font-bold">1,234</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
              <Reply className="h-5 w-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Replies</p>
              <p className="text-2xl font-bold">
                {mockThreads.reduce((sum, t) => sum + t.replies, 0)}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center">
              <TrendingUp className="h-5 w-5 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Today's Activity</p>
              <p className="text-2xl font-bold">42</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search discussions..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* New Thread Form */}
      {showNewThread && (
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Create New Thread</h2>
            <Button variant="ghost" onClick={() => setShowNewThread(false)}>
              Cancel
            </Button>
          </div>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Thread Title</label>
              <Input
                placeholder="Enter a clear, descriptive title..."
                value={newThreadTitle}
                onChange={(e) => setNewThreadTitle(e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Content</label>
              <Textarea
                placeholder="Share your question, insight, or discussion topic..."
                value={newThreadContent}
                onChange={(e) => setNewThreadContent(e.target.value)}
                className="min-h-[150px]"
              />
            </div>
            <Button
              onClick={handleCreateThread}
              disabled={!newThreadTitle.trim() || !newThreadContent.trim()}
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
            >
              Create Thread
            </Button>
          </div>
        </Card>
      )}

      {/* Threads List */}
      <div className="space-y-3">
        {filteredThreads.map(thread => (
          <Card
            key={thread.id}
            className={`p-5 hover:shadow-lg transition-all cursor-pointer ${
              thread.isPinned ? 'border-l-4 border-l-purple-500' : ''
            }`}
            onClick={() => setSelectedThread(thread.id)}
          >
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 bg-gradient-to-br from-purple-400 to-blue-500 rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0">
                {thread.author.avatar}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      {thread.isPinned && (
                        <Pin className="h-4 w-4 text-purple-600" />
                      )}
                      <h3 className="font-semibold text-lg line-clamp-1">
                        {thread.title}
                      </h3>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                      {thread.content}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <span className="font-semibold">{thread.author.name}</span>
                    {thread.author.isModerator && (
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                    )}
                  </span>
                  <Badge variant="secondary">{thread.category}</Badge>
                  <span className="flex items-center gap-1">
                    <MessageSquare className="h-4 w-4" />
                    {thread.replies}
                  </span>
                  <span className="flex items-center gap-1">
                    <ThumbsUp className="h-4 w-4" />
                    {thread.likes}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {thread.lastActivity}
                  </span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredThreads.length === 0 && (
        <Card className="p-12 text-center">
          <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">No discussions found</h3>
          <p className="text-muted-foreground">Try adjusting your search</p>
        </Card>
      )}
    </div>
  );
}
