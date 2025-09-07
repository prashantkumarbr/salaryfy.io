"use client";

import { motion } from "framer-motion"; // ✅ correct import for framer-motion
import {
  BookOpen,
  TrendingUp,
  DollarSign,
  PiggyBank,
  Target,
  Clock,
  ArrowRight,
  Star,
  User,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"; // adjust path if different
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ImageWithFallback } from "@/components/image/ImageWithFallback"; // adjust path

export default function FinancialEducationPage() {
  const categories = [
    {
      title: "Basics of Salary",
      description:
        "Understanding salary components, CTC breakdown, and take-home calculations",
      icon: DollarSign,
      articles: 12,
      color: "from-blue-500 to-blue-600",
      topics: [
        "Gross vs Net Salary",
        "CTC Components",
        "Salary Negotiation",
        "Annual Increments",
      ],
    },
    {
      title: "Taxation 101",
      description:
        "Complete guide to income tax, deductions, and filing returns",
      icon: BookOpen,
      articles: 18,
      color: "from-green-500 to-green-600",
      topics: ["Tax Slabs", "Section 80C", "ITR Filing", "TDS Explained"],
    },
    {
      title: "Investment Strategies",
      description:
        "Learn about various investment options and portfolio building",
      icon: TrendingUp,
      articles: 25,
      color: "from-purple-500 to-purple-600",
      topics: [
        "Mutual Funds",
        "SIP Planning",
        "Stock Market Basics",
        "Risk Management",
      ],
    },
    {
      title: "Budgeting & Savings",
      description: "Master the art of budgeting and building an emergency fund",
      icon: PiggyBank,
      articles: 15,
      color: "from-orange-500 to-orange-600",
      topics: [
        "50-30-20 Rule",
        "Emergency Fund",
        "Expense Tracking",
        "Debt Management",
      ],
    },
  ];

  const featuredArticles = [
    {
      title: "Complete Guide to Salary Structure in India",
      excerpt:
        "Understanding every component of your salary slip and how it affects your take-home pay.",
      category: "Salary Basics",
      readTime: "8 min read",
      difficulty: "Beginner",
      rating: 4.8,
      author: "Financial Expert Team",
      image:
        "https://images.unsplash.com/photo-1612198273689-b437f53152ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
    {
      title: "Tax Saving Strategies for Young Professionals",
      excerpt:
        "Smart ways to reduce your tax liability legally while building wealth for the future.",
      category: "Tax Planning",
      readTime: "12 min read",
      difficulty: "Intermediate",
      rating: 4.9,
      author: "CA Amit Sharma",
      image:
        "https://images.unsplash.com/photo-1707779491435-000c45820db2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
    {
      title: "Building Your First Investment Portfolio",
      excerpt:
        "Step-by-step guide to creating a diversified investment portfolio that matches your goals.",
      category: "Investments",
      readTime: "15 min read",
      difficulty: "Intermediate",
      rating: 4.7,
      author: "Investment Advisor",
      image:
        "https://images.unsplash.com/photo-1709715357520-5e1047a2b691?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
  ];

  const quickTips = [
    {
      tip: "Start investing early",
      description:
        "Even ₹1,000/month from age 25 can grow to ₹1.5 crores by retirement due to compound interest.",
      icon: Clock,
    },
    {
      tip: "Automate your savings",
      description:
        "Set up automatic transfers to savings accounts to ensure consistent wealth building.",
      icon: Target,
    },
    {
      tip: "Review annually",
      description:
        "Review your financial goals, investments, and insurance coverage at least once a year.",
      icon: TrendingUp,
    },
    {
      tip: "Emergency fund first",
      description:
        "Build 6-12 months of expenses as emergency fund before aggressive investing.",
      icon: PiggyBank,
    },
  ];

  const difficultyColors = {
    Beginner:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    Intermediate:
      "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
    Advanced: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-blue-950 dark:via-slate-900 dark:to-green-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* ✅ Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center bg-gradient-to-r from-blue-100 to-green-100 dark:from-blue-900 dark:to-green-900 text-blue-800 dark:text-blue-200 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <BookOpen className="h-4 w-4 mr-2" />
            Financial Learning Hub
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
              Financial Education
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Master personal finance with our comprehensive guides, tutorials,
            and expert insights.
          </p>
        </motion.div>

        {/* ✅ Quick Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <Card className="bg-gradient-to-r from-blue-600 to-green-600 text-white">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold mb-6 text-center">
                Quick Financial Tips
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {quickTips.map((tip, i) => {
                  const Icon = tip.icon;
                  return (
                    <motion.div
                      key={tip.tip}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                      className="bg-white/10 backdrop-blur-sm rounded-lg p-4 hover:bg-white/20 transition-colors"
                    >
                      <Icon className="h-6 w-6 mb-3 text-blue-100" />
                      <h3 className="font-semibold mb-2">{tip.tip}</h3>
                      <p className="text-sm text-blue-100">{tip.description}</p>
                    </motion.div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* ✅ Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-16"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Learning Categories</h2>
            <p className="text-muted-foreground">
              Choose your area of interest and start your financial journey
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {categories.map((c, i) => {
              const Icon = c.icon;
              return (
                <motion.div
                  key={c.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="group cursor-pointer"
                >
                  <Card className="h-full hover:shadow-xl transition-all duration-300 group-hover:-translate-y-2 border-2 border-transparent hover:border-blue-200 dark:hover:border-blue-800">
                    <CardHeader>
                      <div className="flex items-center justify-between mb-4">
                        <div
                          className={`w-12 h-12 rounded-lg bg-gradient-to-r ${c.color} p-3 group-hover:scale-110 transition-transform`}
                        >
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <Badge variant="secondary">{c.articles} articles</Badge>
                      </div>
                      <CardTitle className="text-xl mb-2">{c.title}</CardTitle>
                      <CardDescription className="text-base">
                        {c.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <h4 className="font-medium text-sm text-muted-foreground">
                          Key Topics:
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {c.topics.map((t) => (
                            <Badge
                              key={t}
                              variant="outline"
                              className="text-xs"
                            >
                              {t}
                            </Badge>
                          ))}
                        </div>
                        <Button className="w-full mt-4 group-hover:bg-blue-600 transition-colors">
                          Explore Category
                          <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* ✅ Featured Articles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-16"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Featured Articles</h2>
            <p className="text-muted-foreground">
              Hand-picked articles to boost your financial knowledge
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {featuredArticles.map((a, i) => (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 group-hover:-translate-y-2 overflow-hidden">
                  <div className="relative h-48 overflow-hidden">
                    <ImageWithFallback
                      src={a.image}
                      alt={a.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-white/90 text-gray-800 hover:bg-white">
                        {a.category}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>{a.readTime}</span>
                      </div>
                      <Badge className={difficultyColors[a.difficulty]}>
                        {a.difficulty}
                      </Badge>
                    </div>
                    <h3 className="font-bold text-lg mb-3 group-hover:text-blue-600 transition-colors">
                      {a.title}
                    </h3>
                    <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                      {a.excerpt}
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <User className="h-4 w-4" />
                        <span>{a.author}</span>
                      </div>
                      <div className="flex items-center space-x-1 text-sm">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">{a.rating}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ✅ Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mb-12"
        >
          <Card className="bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-blue-950 border-blue-200 dark:border-blue-800">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">
                Stay Updated with Financial Insights
              </h3>
              <p className="text-muted-foreground mb-6">
                Get weekly tips, market updates, and exclusive guides delivered
                to your inbox.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <Button className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 px-8">
                  Subscribe
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-3">
                No spam, unsubscribe anytime.
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* ✅ Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center"
        >
          <Card className="bg-gradient-to-r from-blue-600 to-green-600 text-white">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">
                Ready to Start Your Financial Journey?
              </h3>
              <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
                Knowledge is the first step towards financial freedom.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="bg-white text-blue-600 hover:bg-blue-50">
                  <BookOpen className="h-5 w-5 mr-2" />
                  Browse All Articles
                </Button>
                <Button className="border-white text-white hover:bg-white/10">
                  Join Community
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
