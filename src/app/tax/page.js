"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  Shield,
  Calculator,
  HelpCircle,
  TrendingDown,
  FileText,
  Lightbulb,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function TaxInformationPage() {
  const [selectedRegime, setSelectedRegime] = useState("new");

  const taxSlabs = {
    new: [
      { range: "₹0 - ₹3,00,000", rate: "0%", tax: 0, color: "bg-green-500" },
      {
        range: "₹3,00,001 - ₹6,00,000",
        rate: "5%",
        tax: 15000,
        color: "bg-yellow-500",
      },
      {
        range: "₹6,00,001 - ₹9,00,000",
        rate: "10%",
        tax: 30000,
        color: "bg-orange-500",
      },
      {
        range: "₹9,00,001 - ₹12,00,000",
        rate: "15%",
        tax: 45000,
        color: "bg-red-500",
      },
      {
        range: "₹12,00,001 - ₹15,00,000",
        rate: "20%",
        tax: 60000,
        color: "bg-purple-500",
      },
      {
        range: "₹15,00,001 and above",
        rate: "30%",
        tax: null,
        color: "bg-gray-700",
      },
    ],
    old: [
      { range: "₹0 - ₹2,50,000", rate: "0%", tax: 0, color: "bg-green-500" },
      {
        range: "₹2,50,001 - ₹5,00,000",
        rate: "5%",
        tax: 12500,
        color: "bg-yellow-500",
      },
      {
        range: "₹5,00,001 - ₹10,00,000",
        rate: "20%",
        tax: 100000,
        color: "bg-orange-500",
      },
      {
        range: "₹10,00,001 and above",
        rate: "30%",
        tax: null,
        color: "bg-red-500",
      },
    ],
  };

  const deductions = [
    {
      section: "Section 80C",
      description: "ELSS, PPF, Life Insurance, Home Loan Principal",
      limit: "₹1,50,000",
      benefit: "Up to ₹46,800 tax savings",
      icon: Shield,
    },
    {
      section: "Section 80D",
      description: "Health Insurance Premiums",
      limit: "₹25,000 - ₹75,000",
      benefit: "Up to ₹23,400 tax savings",
      icon: HelpCircle,
    },
    {
      section: "Section 24(b)",
      description: "Home Loan Interest",
      limit: "₹2,00,000",
      benefit: "Up to ₹62,400 tax savings",
      icon: FileText,
    },
    {
      section: "Section 80E",
      description: "Education Loan Interest",
      limit: "No limit",
      benefit: "Full interest amount",
      icon: Calculator,
    },
  ];

  const faqs = [
    {
      question: "What is the difference between Old and New Tax Regime?",
      answer:
        "The New Tax Regime offers lower tax rates but removes most deductions and exemptions. The Old Tax Regime has higher rates but allows various deductions under sections like 80C, 80D, etc. Choose based on your deduction eligibility.",
    },
    {
      question: "How is TDS calculated on salary?",
      answer:
        "TDS is calculated based on your projected annual income, considering all salary components, deductions, and exemptions. Your employer deducts tax monthly and deposits it with the government on your behalf.",
    },
    {
      question: "What is Form 16 and why is it important?",
      answer:
        "Form 16 is a certificate issued by your employer showing your total income, tax deducted, and tax deposited. It's essential for filing your ITR and serves as proof of tax payment.",
    },
    {
      question: "When should I file my Income Tax Return?",
      answer:
        "The due date for ITR filing is usually July 31st for individuals. However, if you need to claim refunds or have complex tax situations, it's better to file early.",
    },
    {
      question: "What happens if I don't file my ITR on time?",
      answer:
        "Late filing attracts penalties: ₹5,000 if income > ₹5 lakhs, ₹1,000 if income ≤ ₹5 lakhs. You also lose the carry forward benefit of losses and may face scrutiny from the IT department.",
    },
    {
      question: "How can I reduce my tax liability legally?",
      answer:
        "You can reduce tax through: 1) Choosing the right tax regime 2) Maximizing deductions under 80C, 80D 3) Investing in tax-saving instruments 4) Planning salary structure with HRA, LTA 5) Making charitable donations under 80G.",
    },
  ];

  const tips = [
    {
      title: "Start Tax Planning Early",
      description:
        "Begin your tax planning at the start of the financial year to maximize benefits.",
      icon: Lightbulb,
      color: "from-blue-500 to-blue-600",
    },
    {
      title: "Keep All Receipts",
      description:
        "Maintain proper documentation for all investments and expenses claimed as deductions.",
      icon: FileText,
      color: "from-green-500 to-green-600",
    },
    {
      title: "Review Salary Structure",
      description:
        "Optimize your CTC structure with HRA, LTA, and other allowances to save tax.",
      icon: Calculator,
      color: "from-purple-500 to-purple-600",
    },
    {
      title: "File Returns on Time",
      description:
        "Always file your ITR before the due date to avoid penalties and complications.",
      icon: TrendingDown,
      color: "from-orange-500 to-orange-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-blue-950 dark:via-slate-900 dark:to-green-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center bg-gradient-to-r from-blue-100 to-green-100 dark:from-blue-900 dark:to-green-900 text-blue-800 dark:text-blue-200 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Shield className="h-4 w-4 mr-2" /> Tax Education Hub
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
              Tax Information
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Understanding income tax doesn&apos;t have to be complicated. Learn
            about tax slabs, deductions, and strategies to optimize your tax
            liability.
          </p>
        </motion.div>

        {/* Tax Regime Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <Card>
            <CardHeader>
              <CardTitle>Choose Your Tax Regime</CardTitle>
              <CardDescription>
                Compare Old vs New tax regime to understand which one works
                better for you
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4 mb-6">
                <Button
                  variant={selectedRegime === "new" ? "default" : "outline"}
                  onClick={() => setSelectedRegime("new")}
                  className={
                    selectedRegime === "new"
                      ? "bg-gradient-to-r from-blue-600 to-green-600"
                      : ""
                  }
                >
                  New Tax Regime (Default)
                </Button>
                <Button
                  variant={selectedRegime === "old" ? "default" : "outline"}
                  onClick={() => setSelectedRegime("old")}
                  className={
                    selectedRegime === "old"
                      ? "bg-gradient-to-r from-blue-600 to-green-600"
                      : ""
                  }
                >
                  Old Tax Regime
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {taxSlabs[selectedRegime].map((slab, index) => (
                  <motion.div
                    key={slab.range}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white dark:bg-slate-800 p-4 rounded-lg border border-slate-200 dark:border-slate-700"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">{slab.range}</span>
                      <Badge variant="secondary">{slab.rate}</Badge>
                    </div>
                    <div
                      className={`h-2 rounded-full ${slab.color} mb-2`}
                    ></div>
                    {slab.tax && (
                      <p className="text-xs text-muted-foreground">
                        Max tax: ₹{slab.tax.toLocaleString("en-IN")}
                      </p>
                    )}
                  </motion.div>
                ))}
              </div>
              {selectedRegime === "old" && (
                <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                  <p className="text-sm text-blue-700 dark:text-blue-300">
                    <strong>Note:</strong> Old regime allows deductions under
                    various sections like 80C, 80D, 24(b), etc. Standard
                    deduction of ₹50,000 is also available.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Deductions Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-12"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Popular Tax Deductions</h2>
            <p className="text-muted-foreground">
              Maximize your tax savings with these common deduction sections
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {deductions.map((deduction, index) => {
              const Icon = deduction.icon;
              return (
                <motion.div
                  key={deduction.section}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center space-x-3">
                        <div className="bg-gradient-to-r from-blue-500 to-green-500 p-2 rounded-lg">
                          <Icon className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">
                            {deduction.section}
                          </CardTitle>
                          <CardDescription>
                            {deduction.description}
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-muted-foreground">
                            Deduction Limit
                          </span>
                          <Badge variant="outline">{deduction.limit}</Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-muted-foreground">
                            Tax Benefit
                          </span>
                          <span className="text-sm font-semibold text-green-600">
                            {deduction.benefit}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Tax Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-12"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Smart Tax Tips</h2>
            <p className="text-muted-foreground">
              Expert advice to help you save more on taxes
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tips.map((tip, index) => {
              const Icon = tip.icon;
              return (
                <motion.div
                  key={tip.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <Card className="h-full hover:shadow-lg transition-all duration-300 group-hover:-translate-y-2">
                    <CardContent className="p-6 text-center">
                      <div
                        className={`w-12 h-12 mx-auto mb-4 rounded-full bg-gradient-to-r ${tip.color} p-3 group-hover:scale-110 transition-transform`}
                      >
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="font-semibold mb-2">{tip.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {tip.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground">
              Get answers to common tax-related questions
            </p>
          </div>
          <Card>
            <CardContent className="p-6">
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left hover:text-blue-600">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <Card className="bg-gradient-to-r from-blue-600 to-green-600 text-white">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">
                Need Personalized Tax Advice?
              </h3>
              <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
                Every individual&apos;s tax situation is unique. Consider
                consulting with a qualified tax professional for personalized
                strategies and compliance guidance.
              </p>
              <Button
                variant="secondary"
                size="lg"
                className="bg-white text-blue-600 hover:bg-blue-50"
              >
                Find Tax Experts
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
