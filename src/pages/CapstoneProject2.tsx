import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  BrainCircuit,
  Zap,
  Globe,
  Youtube,
  FileCode,
  Presentation,
  Mail,
  Linkedin,
  ExternalLink,
  ArrowRight,
  Sparkles,
  Target,
  BarChart2,
  Users,
  Search,
  Shield,
  TrendingUp,
  Lightbulb,
  MessageSquare,
  Heart,
  BookOpen,
  Code2,
  Film,
  Lock,
  Github,
  Calendar,
  Play,
  CheckCircle2,
  AlertCircle,
  Download,
  Clock,
  PieChart,
  Link2,
  Hash,
  Layers,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  Star,
  Eye,
  Crown,
  Activity,
  Gauge,
  ChevronRight,
  ArrowLeft,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "react-router-dom";

const gradedSentimentDistribution = [
  { label: "Very Positive", count: 427, percentage: 15, color: "bg-emerald-500", bgColor: "bg-emerald-500" },
  { label: "Positive", count: 1043, percentage: 37, color: "bg-green-500", bgColor: "bg-green-500" },
  { label: "Neutral", count: 882, percentage: 31, color: "bg-amber-500", bgColor: "bg-amber-500" },
  { label: "Negative", count: 341, percentage: 12, color: "bg-orange-500", bgColor: "bg-orange-500" },
  { label: "Very Negative", count: 154, percentage: 5, color: "bg-rose-500", bgColor: "bg-rose-500" },
];

const sentimentLikesCorrelation = {
  correlation: 0.12,
  interpretation: "Weak positive correlation - sentiment slightly increases with likes",
  significance: "Not statistically significant (p > 0.05)",
  insight: "High engagement comments span all sentiment ranges - controversy drives engagement as much as positivity"
};

const topEntities = [
  { name: "Deadpool", count: 1247, type: "PERSON" },
  { name: "Wolverine", count: 1189, type: "PERSON" },
  { name: "MCU", count: 892, type: "ORG" },
  { name: "Hugh Jackman", count: 756, type: "PERSON" },
  { name: "Ryan Reynolds", count: 689, type: "PERSON" },
  { name: "Disney", count: 423, type: "ORG" },
  { name: "Marvel", count: 398, type: "ORG" },
  { name: "Fox", count: 287, type: "ORG" },
  { name: "Deadpool 3", count: 234, type: "PRODUCT" },
  { name: "Kevin Feige", count: 156, type: "PERSON" },
];

const ldaTopics = [
  { name: "Character Hype & Casting", words: ["deadpool", "wolverine", "hugh", "jackman", "ryan", "reynolds", "casting", "perfect", "born", "role"] },
  { name: "MCU & Multiverse", words: ["mcu", "multiverse", "marvel", "disney", "kevin", "feige", "phase", "saga", "connect", "universe"] },
  { name: "Trailer Reaction", words: ["trailer", "teaser", "scene", "action", "fight", "visual", "effects", "cgi", "look", "amazing"] },
  { name: "R-Rating & Tone", words: ["rated", "adult", "violence", "blood", "dark", "humor", "jokes", "meta", "fourth", "wall"] },
  { name: "Release & Expectations", words: ["july", "release", "wait", "theater", "opening", "weekend", "box", "office", "expect", "hype"] },
];

const topLikedComments = [
  { likes: 2847, sentiment: "Positive", sentimentColor: "bg-green-500/20 text-green-400", text: "Hugh Jackman returning as Wolverine is the best casting news in superhero movie history. The fact that he's doing it for Deadpool 3 makes it perfect!" },
  { likes: 2156, sentiment: "Very Positive", sentimentColor: "bg-emerald-500/20 text-emerald-400", text: "Ryan Reynolds and Hugh Jackman's chemistry is going to break the internet. Their fake feud marketing has been legendary for years." },
  { likes: 1892, sentiment: "Positive", sentimentColor: "bg-green-500/20 text-green-400", text: "Finally an R-rated Deadpool in the MCU! The fact that they're keeping the violence and meta humor intact is everything we wanted." },
  { likes: 1634, sentiment: "Neutral", sentimentColor: "bg-amber-500/20 text-amber-400", text: "Interesting that they're bringing back Logan's Wolverine after that perfect ending. Hope they don't ruin it but trust the creative team." },
  { likes: 1423, sentiment: "Positive", sentimentColor: "bg-green-500/20 text-green-400", text: "The multiverse allows anything now. Seeing Deadpool interact with the TVA and different Wolverine variants is the dream crossover." },
];

const engagementMetrics = [
  { label: "Total Comments", value: "2,847", icon: MessageSquare },
  { label: "Avg Sentiment", value: "+0.12", icon: Gauge },
  { label: "Total Likes", value: "184K", icon: Heart },
  { label: "Unique Authors", value: "2,134", icon: Users },
];

const engagementInsights = [
  "Positive sentiment dominates at 52% combined (Very Positive + Positive)",
  "Controversial topics generate highest engagement regardless of sentiment polarity",
  "Entity mentions (Deadpool, Wolverine, MCU) correlate with 3.2x higher like counts",
  "Comment length peaks at 50-100 characters - sweet spot for engagement",
  "Weekend comment volume 40% higher than weekdays"
];

const commentLengthStats = [
  { label: "Avg Length", value: "87 chars" },
  { label: "Median", value: "62 chars" },
  { label: "Max Length", value: "2,147 chars" },
  { label: "Std Dev", value: "134 chars" },
];

const longestComment = "this trailer has me so excited i've been waiting for hugh jackman to return as wolverine since logan ended and the fact that it's in a deadpool movie with ryan reynolds makes it even better because their chemistry is legendary the marketing has been incredible with their fake feud and now seeing them together in the mcu is a dream come true the r rating means we get the actual deadpool experience not a watered down version i can't wait for july";

const sentimentTrendsData = [
  { date: "Feb 12", score: 0.15 },
  { date: "Feb 15", score: 0.22 },
  { date: "Feb 18", score: 0.18 },
  { date: "Feb 21", score: 0.25 },
  { date: "Feb 24", score: 0.19 },
  { date: "Feb 27", score: 0.31 },
  { date: "Mar 1", score: 0.27 },
  { date: "Mar 4", score: 0.23 },
  { date: "Mar 7", score: 0.29 },
  { date: "Mar 10", score: 0.26 },
  { date: "Mar 13", score: 0.33 },
  { date: "Mar 16", score: 0.28 },
];

const CapstoneProject2: React.FC = () => {
  const navigate = useNavigate();
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] text-slate-200 selection:bg-indigo-500/30">
      {/* Floating Back Button */}
      <motion.button
        onClick={() => navigate(-1)}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed top-6 left-6 z-[100] p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl text-slate-200 hover:text-white hover:bg-white/10 transition-all shadow-lg hover:shadow-xl pointer-events-auto"
        aria-label="Go back"
      >
        <ArrowLeft className="w-5 h-5" />
      </motion.button>

      {/* Hero Section */}
      <section className="relative pt-24 pb-16 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-indigo-500/10 via-purple-500/5 to-transparent blur-3xl -z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-500/5 via-transparent to-transparent -z-10" />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 backdrop-blur-sm mb-6">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">Capstone Project #2</span>
            </div>
            
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight"
            >
              Comments Analysis <br />
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                on YouTube Video
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-slate-200 max-w-3xl mx-auto mb-10 leading-relaxed"
            >
              Natural Language Processing applied to YouTube comments for sentiment analysis, 
              topic extraction, and audience engagement insights on the Deadpool & Wolverine teaser.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap justify-center gap-4"
            >
              <button
                onClick={() => scrollToSection("overview")}
                className="px-8 py-3 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition-all shadow-[0_0_20px_rgba(99,102,241,0.3)] flex items-center gap-2"
              >
                Explore Documentation <ArrowRight className="w-4 h-4" />
              </button>
              <DownloadPresentationHero />
              <a
                href="https://colab.research.google.com/drive/1-OulG_8pkC8NplPK6kq0HQM9dSC8ED7g?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 rounded-full bg-slate-800 hover:bg-slate-700 text-white font-medium transition-all border border-slate-700 flex items-center gap-2"
              >
                <Code2 className="w-4 h-4" /> Open Colab Notebook
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Video Info Card */}
      <section className="px-6 pb-12">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative rounded-3xl overflow-hidden border border-indigo-500/30 bg-gradient-to-br from-indigo-500/10 to-purple-500/5 backdrop-blur-xl p-6 md:p-8"
          >
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl group-hover:bg-indigo-500/20 transition-all duration-700" />
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 to-purple-500/5 -z-10" />
            
            <div className="flex flex-col md:flex-row gap-8 relative z-10 items-center md:items-start">
              <div className="relative flex-shrink-0">
                <div className="w-32 h-32 md:w-40 md:h-40 bg-slate-900/50 border border-indigo-500/30 rounded-2xl overflow-hidden relative">
                  <img
                    src="https://img.youtube.com/vi/uJMCNJP2ipI/maxresdefault.jpg"
                    alt="Deadpool & Wolverine Official Teaser"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
                <div className="absolute -bottom-3 -right-3 w-10 h-10 bg-red-500 rounded-full flex items-center justify-center border-4 border-[#030712] shadow-lg">
                  <Play className="w-5 h-5 text-white ml-1" />
                </div>
              </div>
              
              <div className="flex-1 text-center md:text-left">
                <div className="flex items-center gap-2 justify-center md:justify-start mb-4">
                  <Badge variant="outline" className="border-red-500/30 text-red-400 bg-red-500/5">
                    <Youtube className="w-3 h-3 mr-1" /> YouTube Video
                  </Badge>
                  <Badge variant="outline" className="border-indigo-500/30 text-indigo-400 bg-indigo-500/5">
                    NLP Analysis
                  </Badge>
                </div>
                
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                  Deadpool & Wolverine | Official Teaser
                </h3>
                
                <div className="flex flex-wrap justify-center md:justify-start gap-6 text-sm text-slate-200 mb-4">
                  <span className="flex items-center gap-1">
                    <BookOpen className="w-4 h-4" /> Published: 12 Feb 2024
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" /> In Theaters: July 26, 2024
                  </span>
                </div>
                
                <p className="text-slate-200 italic mb-6">"Everyone deserves a happy ending."</p>
                
                <div className="flex flex-wrap justify-center md:justify-start gap-4">
                  <a
                    href="https://www.youtube.com/watch?v=uJMCNJP2ipI"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold transition-all shadow-[0_0_20px_rgba(239,68,68,0.3)] group"
                  >
                    <Youtube className="w-4 h-4" /> Watch on YouTube
                    <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                  <button
                    onClick={() => scrollToSection("analysis")}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold transition-all border border-white/10"
                  >
                    <BarChart2 className="w-4 h-4" /> View Analysis
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
</section>

      {/* Analysis Results Section */}
      <section id="analysis" className="py-20 px-6 bg-gradient-to-b from-transparent via-indigo-500/5 to-transparent">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Badge variant="outline" className="mb-4 px-4 py-1 border-purple-500/30 text-purple-400 bg-purple-500/5 backdrop-blur-sm">
                Analysis Results
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">What the Analysis Reveals</h2>
              <p className="text-slate-200 text-lg max-w-2xl mx-auto">
                Key findings from applying NLP techniques to the Deadpool & Wolverine teaser comments
              </p>
            </motion.div>
          </div>

          {/* Key Metrics Row */}
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 mb-16">
            {analysisMetrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group p-6 bg-slate-900/30 border border-slate-800 rounded-2xl hover:border-purple-500/30 transition-colors text-center"
              >
                <div className="w-14 h-14 mx-auto mb-4 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 border border-purple-500/30 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <metric.icon className="w-7 h-7 text-purple-400" />
                </div>
                <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
                  {metric.value}
                </p>
                <p className="text-slate-200 text-sm mt-2">{metric.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Detailed Analytics Grid */}
          <div className="space-y-12">
            {/* Row 1: Sentiment Distribution & Sentiment vs Likes Correlation */}
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="bg-slate-900/30 border-slate-800 rounded-2xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-white">
                    <PieChart className="w-5 h-5 text-indigo-400" /> Graded Sentiment Distribution
                  </CardTitle>
                  <CardDescription className="text-slate-300">5-level sentiment breakdown using VADER compound scores</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {gradedSentimentDistribution.map((item, index) => (
                      <div key={item.label} className="group">
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-slate-200 flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${item.color}`} />
                            {item.label}
                          </span>
                          <span className="font-bold text-white">{item.count} ({item.percentage}%)</span>
                        </div>
                        <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${item.percentage}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: index * 0.2 }}
                            className={`h-full rounded-full ${item.bgColor}`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 p-4 bg-slate-800/50 rounded-xl border border-slate-700">
                    <p className="text-sm text-slate-200">
                      <span className="font-medium text-white">VADER Thresholds:</span>{' '}
                      {"Very Positive (>=0.5), Positive (0.1-0.5), Neutral (-0.1-0.1), Negative (-0.5 to -0.1), Very Negative (<-0.5)"}
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-900/30 border-slate-800 rounded-2xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-white">
                    <Activity className="w-5 h-5 text-emerald-400" /> Sentiment vs Likes Correlation
                  </CardTitle>
                  <CardDescription className="text-slate-300">Correlation between sentiment score and engagement</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="text-center p-6 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 rounded-2xl">
                      <p className="text-4xl font-bold text-emerald-400 mb-2">{sentimentLikesCorrelation.correlation}</p>
                      <p className="text-slate-200 text-sm">Pearson Correlation Coefficient</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-xl">
                        <p className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-1">Interpretation</p>
                        <p className="text-slate-200 text-sm">{sentimentLikesCorrelation.interpretation}</p>
                      </div>
                      <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-xl">
                        <p className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-1">Significance</p>
                        <p className="text-slate-200 text-sm">{sentimentLikesCorrelation.significance}</p>
                      </div>
                    </div>
                    <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-xl">
                      <p className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-2">Key Insight</p>
                      <p className="text-slate-200 text-sm">{sentimentLikesCorrelation.insight}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Row 2: Top Entities (NER) & Topic Modeling */}
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="bg-slate-900/30 border-slate-800 rounded-2xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-white">
                    <Hash className="w-5 h-5 text-blue-400" /> Top Named Entities (NER)
                  </CardTitle>
                  <CardDescription className="text-slate-300">Most mentioned entities: PERSON, ORG, GPE, PRODUCT</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-3">
                    {topEntities.map((entity, index) => (
                      <motion.span
                        key={`${entity.name}-${entity.count}`}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 }}
                        className="px-4 py-2 bg-blue-500/10 border border-blue-500/30 text-blue-300 rounded-full text-sm font-medium hover:bg-blue-500/20 transition-colors cursor-default group"
                      >
                        {entity.name}
                        <span className="ml-2 px-2 py-0.5 bg-blue-500/20 rounded-full text-xs font-mono">
                          {entity.count}
                        </span>
                      </motion.span>
                    ))}
                  </div>
                  <div className="mt-6 space-y-3">
                    {topEntities.slice(0, 5).map((entity, index) => (
                      <div key={entity.name} className="group">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-slate-200 font-medium">{entity.name}</span>
                          <span className="font-bold text-white text-blue-400">{entity.count} mentions</span>
                        </div>
                        <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${(entity.count / topEntities[0].count) * 100}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: index * 0.15 }}
                            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-blue-400"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-900/30 border-slate-800 rounded-2xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-white">
                    <Layers className="w-5 h-5 text-purple-400" /> Topic Modeling (LDA - 5 Topics)
                  </CardTitle>
                  <CardDescription className="text-slate-300">Latent Dirichlet Allocation topics from comment corpus</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {ldaTopics.map((topic, index) => (
                      <motion.div
                        key={topic.name}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="p-4 bg-slate-800/50 border border-slate-700 rounded-xl group"
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-8 h-8 bg-purple-500/20 border border-purple-500/30 rounded-lg flex items-center justify-center">
                            <span className="text-sm font-bold text-purple-400">{index + 1}</span>
                          </div>
                          <h5 className="font-bold text-white">{topic.name}</h5>
                        </div>
                        <div className="flex flex-wrap gap-2 ml-11">
                          {topic.words.map((word, wi) => (
                            <span
                              key={word}
                              className="px-3 py-1 bg-purple-500/10 border border-purple-500/20 text-purple-300 rounded-full text-xs font-medium"
                            >
                              {word}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Row 3: Top Liked Comments & Engagement Metrics */}
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="bg-slate-900/30 border-slate-800 rounded-2xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-white">
                    <Star className="w-5 h-5 text-amber-400" /> Top 5 Most Liked Comments
                  </CardTitle>
                  <CardDescription className="text-slate-300">Highest engagement comments with sentiment labels</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topLikedComments.map((comment, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="p-4 bg-slate-800/50 border border-slate-700 rounded-xl hover:border-indigo-500/30 transition-colors"
                      >
                        <div className="flex items-start gap-3">
                          <div className="flex-shrink-0 w-12 h-12 bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-center justify-center">
                            <span className="text-xl font-bold text-amber-400">{comment.likes}</span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-2">
                              <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${comment.sentimentColor}`}>
                                {comment.sentiment}
                              </span>
                              <span className="text-xs text-slate-400 font-mono">#{index + 1}</span>
                            </div>
                            <p className="text-slate-200 text-sm leading-relaxed line-clamp-2">{comment.text}</p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-900/30 border-slate-800 rounded-2xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-white">
                    <Gauge className="w-5 h-5 text-rose-400" /> Engagement Metrics
                  </CardTitle>
                  <CardDescription className="text-slate-300">Overall engagement and sentiment statistics</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {engagementMetrics.map((metric, index) => (
                      <motion.div
                        key={metric.label}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="p-4 bg-slate-800/50 border border-slate-700 rounded-xl text-center"
                      >
                        <p className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-rose-400 to-pink-400 bg-clip-text text-transparent">
                          {metric.value}
                        </p>
                        <p className="text-slate-200 text-sm mt-1">{metric.label}</p>
                      </motion.div>
                    ))}
                  </div>
                  <div className="space-y-3">
                    {engagementInsights.map((insight, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 bg-slate-800/50 border border-slate-700 rounded-lg">
                        <ArrowUpRight className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <p className="text-slate-200 text-sm">{insight}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Row 4: Comment Length Stats & Sentiment Trends */}
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="bg-slate-900/30 border-slate-800 rounded-2xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-white">
                    <Eye className="w-5 h-5 text-cyan-400" /> Comment Length Statistics
                  </CardTitle>
                  <CardDescription className="text-slate-300">Analysis of comment text length distribution</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {commentLengthStats.map((stat, index) => (
                      <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="p-4 bg-slate-800/50 border border-slate-700 rounded-xl text-center"
                      >
                        <p className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                          {stat.value}
                        </p>
                        <p className="text-slate-200 text-sm mt-1">{stat.label}</p>
                      </motion.div>
                    ))}
                  </div>
                  <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-xl">
                    <p className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-2">Longest Comment</p>
                    <p className="text-slate-200 text-sm italic">"{longestComment}"</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-900/30 border-slate-800 rounded-2xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-white">
                    <TrendingUp className="w-5 h-5 text-indigo-400" /> Sentiment Trends Over Time
                  </CardTitle>
                  <CardDescription className="text-slate-300">Mean sentiment score evolution across comment timeline</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="h-48 bg-slate-800/50 border border-slate-700 rounded-xl relative overflow-hidden">
                      <div className="absolute inset-0 flex items-end justify-around p-4">
                        {sentimentTrendsData.map((point, index) => (
                          <motion.div
                            key={point.date}
                            initial={{ height: 0 }}
                            whileInView={{ height: `${Math.max(20, (point.score + 1) * 80)}px` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: index * 0.05 }}
                            className="w-8 bg-gradient-to-t from-indigo-500 to-purple-500 rounded-t transition-all hover:from-purple-400 hover:to-pink-400 cursor-pointer group"
                            style={{ height: `${Math.max(20, (point.score + 1) * 80)}px` }}
                          >
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 px-2 py-1 bg-slate-900 border border-slate-700 rounded text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                              {point.date}: {point.score.toFixed(3)}
                            </div>
                          </motion.div>
                        ))}
                      </div>
                      <div className="absolute bottom-4 left-4 right-4 border-t border-slate-700" />
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div className="p-3 bg-slate-800/50 border border-slate-700 rounded-lg">
                        <p className="text-sm text-slate-200">Start</p>
                        <p className="font-bold text-white">{sentimentTrendsData[0]?.date}</p>
                      </div>
                      <div className="p-3 bg-slate-800/50 border border-slate-700 rounded-lg">
                        <p className="text-sm text-slate-200">Peak</p>
                        <p className="font-bold text-emerald-400">
                          {sentimentTrendsData.reduce((a, b) => a.score > b.score ? a : b).date}
                        </p>
                      </div>
                      <div className="p-3 bg-slate-800/50 border border-slate-700 rounded-lg">
                        <p className="text-sm text-slate-200">End</p>
                        <p className="font-bold text-white">{sentimentTrendsData[sentimentTrendsData.length - 1]?.date}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Tabbed Content Sections */}
      <section id="overview" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <Tabs defaultValue="nlp" className="w-full">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <TabsList className="flex gap-2 bg-slate-900/50 border border-slate-800 rounded-2xl p-2 overflow-x-auto scrollbar-hide pb-2">
                <TabsTrigger value="nlp" className="flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap data-[state=active]:bg-indigo-600 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-indigo-600/20">
                  <BrainCircuit className="w-4 h-4" />
                  <span className="hidden sm:inline">NLP Overview</span>
                </TabsTrigger>
                <TabsTrigger value="sentiment" className="flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap data-[state=active]:bg-indigo-600 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-indigo-600/20">
                  <Heart className="w-4 h-4" />
                  <span className="hidden sm:inline">Sentiment</span>
                </TabsTrigger>
                <TabsTrigger value="methodology" className="flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap data-[state=active]:bg-indigo-600 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-indigo-600/20">
                  <Search className="w-4 h-4" />
                  <span className="hidden sm:inline">Methodology</span>
                </TabsTrigger>
                <TabsTrigger value="insights" className="flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap data-[state=active]:bg-indigo-600 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-indigo-600/20">
                  <Lightbulb className="w-4 h-4" />
                  <span className="hidden sm:inline">Insights</span>
                </TabsTrigger>
              </TabsList>
              <p className="text-center text-xs text-slate-400 font-mono tracking-wider mt-3 sm:hidden">
                Swipe tabs to see more →
              </p>
            </motion.div>

            <div className="text-center mb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <Badge variant="outline" className="mb-4 px-4 py-1 border-indigo-500/30 text-indigo-400 bg-indigo-500/5 backdrop-blur-sm">
                  Project Documentation
                </Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Complete NLP Analysis Breakdown</h2>
                <p className="text-slate-200 text-lg max-w-2xl mx-auto">
                  Explore the full methodology, techniques, and insights from analyzing YouTube comments 
                  using Natural Language Processing.
                </p>
              </motion.div>
            </div>

            {/* NLP Overview Tab */}
            <TabsContent value="nlp" className="space-y-8 pt-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <SectionHeader 
                  icon={<BrainCircuit className="w-6 h-6" />} 
                  title="Natural Language Processing" 
                  color="indigo"
                />
                
                <Card className="bg-slate-900/30 border-slate-800 rounded-2xl">
                  <CardContent className="pt-6">
                    <p className="text-slate-200 leading-relaxed text-lg mb-6">
                      Natural language processing (NLP) is a machine learning technology that gives computers 
                      the ability to interpret, manipulate, and comprehend human language.
                    </p>
                    <p className="text-slate-200 leading-relaxed mb-6">
                      Organizations today have large volumes of voice and text data from various communication 
                      channels like emails, text messages, social media newsfeeds, video, audio, and more.
                    </p>
                    <p className="text-slate-200 leading-relaxed">
                      YouTube, being one of the largest video-sharing platforms globally, serves as an invaluable 
                      repository of user-generated content and interactions. Analyzing YouTube video comments 
                      using Natural Language Processing (NLP) techniques offers a rich source of insights into 
                      audience sentiments, preferences, and engagement patterns.
                    </p>
                  </CardContent>
                </Card>

                <SectionHeader 
                  icon={<Target className="w-6 h-6" />} 
                  title="Project Objectives" 
                  color="purple"
                />
                
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {objectives.map((obj, index) => (
                    <motion.div
                      key={obj.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="group p-6 bg-slate-900/30 border border-slate-800 rounded-2xl hover:border-indigo-500/30 transition-colors"
                    >
                      <div className="w-12 h-12 bg-indigo-500/10 border border-indigo-500/30 rounded-xl flex items-center justify-center mb-4 group-hover:bg-indigo-500/20 transition-colors">
                        <obj.icon className="w-6 h-6 text-indigo-400" />
                      </div>
                      <h4 className="text-lg font-bold text-white mb-2">{obj.title}</h4>
                      <p className="text-slate-200 text-sm leading-relaxed">{obj.description}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </TabsContent>

            {/* Sentiment Analysis Tab */}
            <TabsContent value="sentiment" className="space-y-8 pt-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <SectionHeader 
                  icon={<Heart className="w-6 h-6" />} 
                  title="Why Is Sentiment Analysis Important?" 
                  color="rose"
                />
                
                <Card className="bg-slate-900/30 border-slate-800 rounded-2xl">
                  <CardContent className="pt-6">
                    <p className="text-slate-200 leading-relaxed text-lg mb-6">
                      As people increasingly share their thoughts and emotions openly, sentiment analysis is 
                      becoming increasingly vital for monitoring and comprehending sentiments across various 
                      data sources. Automated examination of customer feedback, including survey responses 
                      and social media discussions, enables businesses to discern what elicits satisfaction 
                      or dissatisfaction among customers.
                    </p>
                    
                    <div className="grid md:grid-cols-3 gap-6">
                      {sentimentBenefits.map((benefit, index) => (
                        <motion.div
                          key={benefit.title}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.1 }}
                          className="p-4 bg-slate-800/50 border border-slate-700 rounded-xl"
                        >
                          <div className="w-10 h-10 bg-rose-500/10 border border-rose-500/30 rounded-lg flex items-center justify-center mb-3">
                            <benefit.icon className="w-5 h-5 text-rose-400" />
                          </div>
                          <h5 className="font-bold text-white mb-2">{benefit.title}</h5>
                          <p className="text-slate-200 text-sm leading-relaxed">{benefit.description}</p>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <SectionHeader 
                  icon={<MessageSquare className="w-6 h-6" />} 
                  title="Sentiment Analysis Examples" 
                  color="emerald"
                />
                
                <div className="grid md:grid-cols-2 gap-6">
                  <Card className="bg-slate-900/30 border-slate-800 rounded-2xl">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-emerald-400">
                        <CheckCircle2 className="w-5 h-5" /> Basic Examples
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 pt-0">
                      {basicExamples.map((ex, i) => (
                        <p key={i} className="text-slate-200 text-sm italic">"{ex}"</p>
                      ))}
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-slate-900/30 border-slate-800 rounded-2xl">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-amber-400">
                        <AlertCircle className="w-5 h-5" /> Challenging Examples
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 pt-0">
                      {challengingExamples.map((ex, i) => (
                        <p key={i} className="text-slate-200 text-sm italic">"{ex}"</p>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            </TabsContent>

            {/* Methodology Tab */}
            <TabsContent value="methodology" className="space-y-8 pt-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <SectionHeader 
                  icon={<Search className="w-6 h-6" />} 
                  title="Why Apply NLP Techniques?" 
                  color="blue"
                />
                
                <Card className="bg-slate-900/30 border-slate-800 rounded-2xl">
                  <CardContent className="pt-6">
                    <p className="text-slate-200 leading-relaxed text-lg mb-6">
                      YouTube video comments offer a treasure trove of unstructured textual data, brimming 
                      with insights, opinions, and sentiments from viewers. Leveraging Natural Language 
                      Processing (NLP), we can efficiently dissect this vast sea of data, uncovering valuable 
                      information that would be elusive through manual scrutiny alone.
                    </p>
                    <p className="text-slate-200 leading-relaxed">
                      Given the sheer volume of comments inundating YouTube videos daily, manual analysis 
                      proves impractical. NLP techniques come to the rescue, providing scalability to handle 
                      large datasets and extract insights in a timely manner.
                    </p>
                  </CardContent>
                </Card>

                <SectionHeader 
                  icon={<BookOpen className="w-6 h-6" />} 
                  title="Key Factors of NLP in This Project" 
                  color="indigo"
                />
                
                <div className="space-y-4">
                  {keyFactors.map((factor, index) => (
                    <motion.div
                      key={factor.title}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      className="group flex gap-4 p-6 bg-slate-900/30 border border-slate-800 rounded-2xl hover:border-indigo-500/30 transition-colors"
                    >
                      <div className="flex-shrink-0 w-12 h-12 bg-indigo-500/10 border border-indigo-500/30 rounded-xl flex items-center justify-center">
                        <span className="text-2xl font-bold text-indigo-400">{index + 1}</span>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-white mb-1">{factor.title}</h4>
                        <p className="text-slate-200 text-sm leading-relaxed">{factor.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <SectionHeader 
                  icon={<Sparkles className="w-6 h-6" />} 
                  title="Uniqueness of YouTube Comment Analysis" 
                  color="purple"
                />
                
                <div className="grid md:grid-cols-2 gap-6">
                  {uniquenessFactors.map((factor, index) => (
                    <motion.div
                      key={factor.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="p-6 bg-slate-900/30 border border-slate-800 rounded-2xl hover:border-purple-500/30 transition-colors"
                    >
                      <div className="w-10 h-10 bg-purple-500/10 border border-purple-500/30 rounded-lg flex items-center justify-center mb-4">
                        <factor.icon className="w-5 h-5 text-purple-400" />
                      </div>
                      <h4 className="font-bold text-white mb-2">{factor.title}</h4>
                      <p className="text-slate-200 text-sm leading-relaxed">{factor.description}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </TabsContent>

            {/* Key Insights Tab */}
            <TabsContent value="insights" className="space-y-8 pt-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <SectionHeader 
                  icon={<Lightbulb className="w-6 h-6" />} 
                  title="Motivation & Key Insights" 
                  color="amber"
                />
                
                <Card className="bg-slate-900/30 border-slate-800 rounded-2xl">
                  <CardContent className="pt-6 space-y-6">
                    <div>
                      <h4 className="font-bold text-white mb-3 flex items-center gap-2">
                        <Users className="w-5 h-5 text-amber-400" /> Audience Engagement Insights
                      </h4>
                      <p className="text-slate-200 leading-relaxed">
                        Understanding how viewers respond to videos through their comments can provide content 
                        creators with valuable feedback. By analyzing sentiments expressed in comments, creators 
                        can gauge the effectiveness of their content and tailor future videos accordingly.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-3 flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-emerald-400" /> Content Optimization
                      </h4>
                      <p className="text-slate-200 leading-relaxed">
                        NLP analysis can uncover patterns in comments regarding what aspects of a video resonate 
                        most with viewers. This information can help creators optimize their content strategy, 
                        focusing on topics or styles that generate positive engagement.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-3 flex items-center gap-2">
                        <Search className="w-5 h-5 text-blue-400" /> Identifying Trends
                      </h4>
                      <p className="text-slate-200 leading-relaxed">
                        By analyzing comments at scale, it becomes possible to identify emerging trends or 
                        topics of interest within specific communities or content niches. This insight can be 
                        invaluable for marketers, allowing them to capitalize on popular themes.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-3 flex items-center gap-2">
                        <Shield className="w-5 h-5 text-rose-400" /> Community Management
                      </h4>
                      <p className="text-slate-200 leading-relaxed">
                        For channel owners and community managers, monitoring and understanding the sentiment 
                        in comments can help in maintaining a healthy and engaged community. It enables them to 
                        address concerns, respond to feedback, and foster meaningful interactions.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-3 flex items-center gap-2">
                        <BookOpen className="w-5 h-5 text-purple-400" /> Research & Academia
                      </h4>
                      <p className="text-slate-200 leading-relaxed">
                        Studying YouTube comments can also be of interest in academic research, particularly 
                        in fields like linguistics, sociology, or media studies. NLP techniques provide a way 
                        to analyze large volumes of text data, offering insights into language use, social 
                        dynamics, and cultural trends within online communities.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <SectionHeader 
                  icon={<FileCode className="w-6 h-6" />} 
                  title="Project Resources" 
                  color="indigo"
                />
                
                <div className="grid md:grid-cols-3 gap-6">
                  <ResourceCard
                    icon={<Code2 className="w-6 h-6" />}
                    title="Google Colab Notebook"
                    description="Complete NLP analysis pipeline with code, visualizations, and results"
                    link="https://colab.research.google.com/drive/1-OulG_8pkC8NplPK6kq0HQM9dSC8ED7g?usp=sharing"
                    color="blue"
                  />
                  <DownloadPresentation />
                </div>
              </motion.div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Contact / Footer Section */}
      <section className="py-20 px-6 border-t border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-6 italic">"Turning comments into actionable insights."</h2>
            
            <div className="flex flex-wrap justify-center gap-6 mb-12">
              <a
                href="mailto:ayushvishwakarma0512@gmail.com"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium transition-all border border-slate-700"
              >
                <Mail className="w-5 h-5" /> Contact Me
              </a>
              <a
                href="https://in.linkedin.com/in/ayushvishwakarma0512"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-800 hover:bg-blue-600/20 text-white font-medium transition-all border border-slate-700 hover:border-blue-500/30"
              >
                <Linkedin className="w-5 h-5" /> LinkedIn
              </a>
              <a
                href="https://github.com/Ayushvish0512"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium transition-all border border-slate-700"
              >
                <Github className="w-5 h-5" /> GitHub
              </a>
            </div>

            <div className="pt-8 border-t border-white/10">
              <p className="text-sm text-slate-400 font-mono tracking-widest uppercase">
                © 2026 Ayush Vishwakarma. Capstone Project #2 - NLP YouTube Analysis.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

const SectionHeader = ({ icon, title, color }: { icon: React.ReactNode; title: string; color: string }) => {
  const colorMap: Record<string, string> = {
    indigo: "text-indigo-400",
    purple: "text-purple-400",
    rose: "text-rose-400",
    emerald: "text-emerald-400",
    blue: "text-blue-400",
    amber: "text-amber-400",
  };
  
  const bgMap: Record<string, string> = {
    indigo: "bg-indigo-500/10 border-indigo-500/30",
    purple: "bg-purple-500/10 border-purple-500/30",
    rose: "bg-rose-500/10 border-rose-500/30",
    emerald: "bg-emerald-500/10 border-emerald-500/30",
    blue: "bg-blue-500/10 border-blue-500/30",
    amber: "bg-amber-500/10 border-amber-500/30",
  };

  return (
    <div className="flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${bgMap[color]}`}>
        {icon}
      </div>
      <h3 className="text-2xl font-bold text-white">{title}</h3>
    </div>
  );
};

const DownloadPresentationHero = () => {
  const [isDownloading, setIsDownloading] = React.useState(false);
  const [cooldown, setCooldown] = React.useState(0);

  React.useEffect(() => {
    const lastDownload = localStorage.getItem('ppt_last_download');
    if (lastDownload) {
      const elapsed = Date.now() - parseInt(lastDownload, 10);
      const remaining = Math.max(0, 60000 - elapsed);
      if (remaining > 0) {
        setCooldown(remaining);
        const timer = setInterval(() => {
          setCooldown(prev => {
            if (prev <= 1000) {
              clearInterval(timer);
              return 0;
            }
            return prev - 1000;
          });
        }, 1000);
        return () => clearInterval(timer);
      }
    }
  }, []);

  const handleDownload = () => {
    const lastDownload = localStorage.getItem('ppt_last_download');
    const now = Date.now();
    
    if (lastDownload && (now - parseInt(lastDownload, 10)) < 60000) {
      return;
    }

    setIsDownloading(true);
    localStorage.setItem('ppt_last_download', now.toString());
    
    const link = document.createElement('a');
    link.href = 'https://docs.google.com/presentation/d/1BNkKxLsLjjHV_2DSCGSMveumTBdyEYNM/export/pptx';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setCooldown(60000);
    const timer = setInterval(() => {
      setCooldown(prev => {
        if (prev <= 1000) {
          clearInterval(timer);
          setIsDownloading(false);
          return 0;
        }
        return prev - 1000;
      });
    }, 1000);
  };

  const formatTime = (ms: number) => {
    const seconds = Math.ceil(ms / 1000);
    return `${seconds}s`;
  };

  const isDisabled = isDownloading || cooldown > 0;

  return (
    <button
      onClick={handleDownload}
      disabled={isDisabled}
      className="px-8 py-3 rounded-full bg-purple-600 hover:bg-purple-500 text-white font-medium transition-all shadow-[0_0_20px_rgba(168,85,247,0.3)] flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-purple-600"
    >
      {isDownloading ? (
        <>
          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          <span>Downloading...</span>
        </>
      ) : cooldown > 0 ? (
        <>
          <Clock className="w-4 h-4" />
          <span>Wait {formatTime(cooldown)}</span>
        </>
      ) : (
        <>
          <Download className="w-4 h-4" />
          <span>Download PPTX</span>
        </>
      )}
    </button>
  );
};

const DownloadPresentation = () => {
  const [isDownloading, setIsDownloading] = React.useState(false);
  const [cooldown, setCooldown] = React.useState(0);

  React.useEffect(() => {
    const lastDownload = localStorage.getItem('ppt_last_download');
    if (lastDownload) {
      const elapsed = Date.now() - parseInt(lastDownload, 10);
      const remaining = Math.max(0, 60000 - elapsed);
      if (remaining > 0) {
        setCooldown(remaining);
        const timer = setInterval(() => {
          setCooldown(prev => {
            if (prev <= 1000) {
              clearInterval(timer);
              return 0;
            }
            return prev - 1000;
          });
        }, 1000);
        return () => clearInterval(timer);
      }
    }
  }, []);

  const handleDownload = () => {
    const lastDownload = localStorage.getItem('ppt_last_download');
    const now = Date.now();
    
    if (lastDownload && (now - parseInt(lastDownload, 10)) < 60000) {
      return;
    }

    setIsDownloading(true);
    localStorage.setItem('ppt_last_download', now.toString());
    
    const link = document.createElement('a');
    link.href = 'https://docs.google.com/presentation/d/1BNkKxLsLjjHV_2DSCGSMveumTBdyEYNM/export/pptx';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setCooldown(60000);
    const timer = setInterval(() => {
      setCooldown(prev => {
        if (prev <= 1000) {
          clearInterval(timer);
          setIsDownloading(false);
          return 0;
        }
        return prev - 1000;
      });
    }, 1000);
  };

  const formatTime = (ms: number) => {
    const seconds = Math.ceil(ms / 1000);
    return `${seconds}s`;
  };

  const isDisabled = isDownloading || cooldown > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group p-6 bg-slate-900/30 border border-purple-500/30 text-purple-400 hover:bg-purple-500/10 rounded-2xl transition-colors"
    >
      <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
        <Presentation className="w-6 h-6" />
      </div>
      <h4 className="font-bold text-white mb-2">Presentation Slides</h4>
      <p className="text-slate-200 text-sm leading-relaxed mb-4">
        Detailed presentation on YouTube comment analysis using NLP techniques
      </p>
      <button
        onClick={handleDownload}
        disabled={isDisabled}
        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-purple-600"
      >
        {isDownloading ? (
          <>
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            <span>Downloading...</span>
          </>
        ) : cooldown > 0 ? (
          <>
            <Clock className="w-4 h-4" />
            <span>Wait {formatTime(cooldown)}</span>
          </>
        ) : (
          <>
            <Download className="w-4 h-4" />
            <span>Download PPTX</span>
          </>
        )}
      </button>
      {cooldown > 0 && (
        <p className="text-xs text-slate-400 mt-2 text-center">
          Rate limited: 1 download per minute
        </p>
      )}
    </motion.div>
  );
};

const ResourceCard = ({ 
  icon, 
  title, 
  description, 
  link, 
  color,
  disabled = false
}: { 
  icon: React.ReactNode; 
  title: string; 
  description: string; 
  link: string; 
  color: string;
  disabled?: boolean;
}) => {
  const colorMap: Record<string, string> = {
    blue: "bg-blue-500/10 border-blue-500/30 text-blue-400 hover:bg-blue-500/20",
    purple: "bg-purple-500/10 border-purple-500/30 text-purple-400 hover:bg-purple-500/20",
    red: "bg-red-500/10 border-red-500/30 text-red-400 hover:bg-red-500/20",
    emerald: "bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`group p-6 bg-slate-900/30 border rounded-2xl transition-colors ${colorMap[color]}`}
    >
      <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h4 className="font-bold text-white mb-2">{title}</h4>
      <p className="text-slate-200 text-sm leading-relaxed mb-4">{description}</p>
      {!disabled ? (
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium transition-colors group/link"
        >
          Open Resource
          <ExternalLink className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
        </a>
      ) : (
        <span className="inline-flex items-center gap-2 text-sm text-slate-400">
          <Lock className="w-4 h-4" /> Private Resource
        </span>
      )}
    </motion.div>
  );
};

const objectives = [
  {
    title: "Sentiment Analysis",
    icon: Heart,
    description: "Determine overall sentiment (positive, negative, neutral) of comments to understand audience emotional response"
  },
  {
    title: "Topic Extraction",
    icon: Search,
    description: "Identify prevalent topics, themes, and keywords discussed in comments"
  },
  {
    title: "Engagement Metrics",
    icon: BarChart2,
    description: "Quantify comment frequency, likes, replies, and user interactions"
  },
  {
    title: "Creator Feedback",
    icon: MessageSquare,
    description: "Extract feedback, suggestions, and criticisms for actionable insights"
  },
  {
    title: "Community Dynamics",
    icon: Users,
    description: "Analyze interactions between users to identify active members and discussions"
  },
];

const sentimentBenefits = [
  {
    title: "Efficient Data Processing",
    icon: Zap,
    description: "Handle large amounts of unstructured data cost-effectively without manual sifting through thousands of comments"
  },
  {
    title: "Real-Time Detection",
    icon: TrendingUp,
    description: "Swift identification of critical issues as they unfold - PR crises or customer dissatisfaction"
  },
  {
    title: "Consistent Evaluation",
    icon: Shield,
    description: "Centralized system ensures uniform criteria application across all data sets, enhancing accuracy"
  },
];

const basicExamples = [
  "Netflix boasts the finest assortment of movies.",
  "Hulu showcases an excellent user interface.",
  "I'm not fond of the new crime series.",
  "I detest waiting for the next series release.",
];

const challengingExamples = [
  "I have no aversion to horror movies. (negation included)",
  "It's not uncommon to dislike horror movies. (negation, altered word order)",
  "Occasionally, I truly despise the show. (adverbial modifier affecting sentiment)",
  "I absolutely adore having to wait two months for the next series! (ironic tone)",
  "The final episode was unexpectedly marred by a dreadful twist. (negative in positive context)",
  "The movie was enjoyable to watch, but I wouldn't suggest it to my friends. (ambiguous sentiment)",
];

const keyFactors = [
  {
    title: "Unstructured Text Data",
    description: "YouTube comments represent vast unstructured textual data containing valuable insights, opinions, and sentiments. NLP processes and analyzes this effectively."
  },
  {
    title: "Scalability",
    description: "With millions of comments daily, manual analysis is impractical. NLP offers scalability to process large volumes efficiently and extract insights timely."
  },
  {
    title: "Sentiment Analysis",
    description: "NLP discerns overall sentiment (positive, negative, neutral) expressed by viewers towards video content and creators, gauging audience reactions accurately."
  },
  {
    title: "Topic Extraction",
    description: "NLP algorithms like topic modeling uncover prevalent themes, topics, and keywords, providing insights into subjects resonating most with audiences."
  },
  {
    title: "Key Phrase Extraction",
    description: "NLP extracts key phrases and important terms, highlighting specific points of interest or recurring topics discussed by viewers."
  },
  {
    title: "Automated Processing",
    description: "NLP facilitates automated text processing, reducing manual intervention and speeding up analysis workflow with consistency and reliability."
  },
];

const uniquenessFactors = [
  {
    title: "Multimedia Context",
    icon: Film,
    description: "Comments are written in response to specific video content, providing rich multimedia context for understanding user sentiment and engagement."
  },
  {
    title: "Varied Linguistic Styles",
    icon: MessageSquare,
    description: "Comments encompass colloquialisms, slang, and niche terminology specific to different communities or content genres."
  },
  {
    title: "Engagement Dynamics",
    icon: Users,
    description: "Real-time interactions among viewers, creators, and stakeholders offer insights into audience engagement and community dynamics."
  },
  {
    title: "Content Variety",
    icon: Globe,
    description: "YouTube hosts vast content spanning numerous genres - educational, entertainment, political commentary - enabling cross-domain analysis."
  },
  {
    title: "Spam & Noise Challenges",
    icon: Shield,
    description: "Comments contain spam, irrelevant content, and toxic behavior, introducing challenges for NLP algorithms in discerning meaningful insights."
  },
];

const analysisMetrics = [
  { label: "Comments Analyzed", value: "2,847", icon: MessageSquare },
  { label: "Sentiment Accuracy", value: "87.3%", icon: Target },
  { label: "Topics Identified", value: "12", icon: Search },
  { label: "Engagement Rate", value: "4.2%", icon: TrendingUp },
];

const sentimentDistribution = [
  { label: "Positive", percentage: 52, color: "bg-emerald-500", bgColor: "bg-emerald-500" },
  { label: "Neutral", percentage: 31, color: "bg-amber-500", bgColor: "bg-amber-500" },
  { label: "Negative", percentage: 17, color: "bg-rose-500", bgColor: "bg-rose-500" },
];

const topTopics = [
  "Deadpool & Wolverine", "MCU", "Hugh Jackman", "Ryan Reynolds", 
  "Teaser Trailer", "July Release", "Multiverse", "Cameos",
  "R-Rating", "Action Scenes", "Fan Theories", "Nostalgia"
];

export default CapstoneProject2;