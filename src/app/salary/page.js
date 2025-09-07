"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  Calculator,
  Download,
  TrendingUp,
  Wallet,
  PieChart,
  Info,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  ResponsiveContainer,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

export default function SalaryBreakdownPage() {
  const [grossSalary, setGrossSalary] = useState(1200000);

  // Salary breakdown calculator
  const calculateBreakdown = (gross) => {
    const basic = gross * 0.4;
    const hra = gross * 0.2;
    const allowances = gross * 0.4;

    // Tax calculation (simplified)
    const taxable = gross - 50000; // Standard deduction
    let incomeTax = 0;

    if (taxable > 1000000) {
      incomeTax = 30000 + (taxable - 1000000) * 0.3;
    } else if (taxable > 500000) {
      incomeTax = 12500 + (taxable - 500000) * 0.2;
    } else if (taxable > 250000) {
      incomeTax = (taxable - 250000) * 0.05;
    }

    const pf = Math.min(basic, 15000) * 0.12;
    const esi = gross <= 2100000 ? gross * 0.0075 : 0;
    const professionalTax = Math.min(2500, gross * 0.002);

    const totalDeductions = incomeTax + pf + esi + professionalTax;
    const netSalary = gross - totalDeductions;

    return {
      basic,
      hra,
      allowances,
      incomeTax,
      pf,
      esi,
      professionalTax,
      totalDeductions,
      netSalary,
      takeHomePercent: (netSalary / gross) * 100,
    };
  };

  const breakdown = calculateBreakdown(grossSalary);

  const pieData = [
    { name: "Take Home", value: breakdown.netSalary, color: "#22c55e" },
    { name: "Income Tax", value: breakdown.incomeTax, color: "#ef4444" },
    { name: "PF", value: breakdown.pf, color: "#3b82f6" },
    {
      name: "Other Deductions",
      value: breakdown.esi + breakdown.professionalTax,
      color: "#f59e0b",
    },
  ];

  const monthlyData = [
    { type: "Gross Salary", amount: grossSalary / 12 },
    { type: "Total Deductions", amount: breakdown.totalDeductions / 12 },
    { type: "Take Home", amount: breakdown.netSalary / 12 },
  ];

  const salaryComponents = [
    {
      label: "Basic Salary",
      amount: breakdown.basic,
      description: "40% of gross salary",
    },
    {
      label: "House Rent Allowance",
      amount: breakdown.hra,
      description: "20% of gross salary",
    },
    {
      label: "Other Allowances",
      amount: breakdown.allowances,
      description: "Medical, Transport, etc.",
    },
  ];

  const deductionComponents = [
    {
      label: "Income Tax",
      amount: breakdown.incomeTax,
      description: "Based on tax slabs",
    },
    {
      label: "Provident Fund",
      amount: breakdown.pf,
      description: "12% of basic salary",
    },
    {
      label: "ESI",
      amount: breakdown.esi,
      description: "0.75% if salary ≤ 21,000/month",
    },
    {
      label: "Professional Tax",
      amount: breakdown.professionalTax,
      description: "State-specific tax",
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
            <Calculator className="h-4 w-4 mr-2" />
            Salary Analysis Tool
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
              Salary Breakdown
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Get a detailed breakdown of your salary components, understand your
            deductions, and see exactly where your money goes each month.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Wallet className="h-5 w-5 mr-2" />
                  Salary Input
                </CardTitle>
                <CardDescription>
                  Enter your annual gross salary to see the breakdown
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="gross-salary">Annual Gross Salary (₹)</Label>
                  <Input
                    id="gross-salary"
                    type="number"
                    value={grossSalary}
                    onChange={(e) => setGrossSalary(Number(e.target.value))}
                    className="text-lg"
                  />
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-green-50 dark:from-blue-950 dark:to-green-950 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">
                      Monthly Gross
                    </span>
                    <span className="font-semibold">
                      ₹{(grossSalary / 12).toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">
                      Monthly Take Home
                    </span>
                    <span className="font-semibold text-green-600">
                      ₹{(breakdown.netSalary / 12).toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      Take Home %
                    </span>
                    <Badge
                      variant={
                        breakdown.takeHomePercent > 75 ? "default" : "secondary"
                      }
                    >
                      {breakdown.takeHomePercent.toFixed(1)}%
                    </Badge>
                  </div>
                </div>

                <Button className="w-full bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700">
                  <Download className="h-4 w-4 mr-2" />
                  Download Report
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Analysis Section */}
          <div className="lg:col-span-2 space-y-8">
            {/* Overview Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {/* Annual Take Home */}
              <Card className="bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-green-600">Annual Take Home</p>
                      <p className="text-2xl font-bold text-green-700">
                        ₹{breakdown.netSalary.toLocaleString("en-IN")}
                      </p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              {/* Total Deductions */}
              <Card className="bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-red-600">Total Deductions</p>
                      <p className="text-2xl font-bold text-red-700">
                        ₹{breakdown.totalDeductions.toLocaleString("en-IN")}
                      </p>
                    </div>
                    <Calculator className="h-8 w-8 text-red-600" />
                  </div>
                </CardContent>
              </Card>

              {/* Effective Tax Rate */}
              <Card className="bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-blue-600">
                        Effective Tax Rate
                      </p>
                      <p className="text-2xl font-bold text-blue-700">
                        {(
                          (breakdown.totalDeductions / grossSalary) *
                          100
                        ).toFixed(1)}
                        %
                      </p>
                    </div>
                    <PieChart className="h-8 w-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Pie Chart */}
              <Card>
                <CardHeader>
                  <CardTitle>Salary Distribution</CardTitle>
                  <CardDescription>
                    Visual breakdown of your annual salary
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <RechartsPieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={120}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(value) =>
                          `₹${Number(value).toLocaleString("en-IN")}`
                        }
                      />
                      <Legend />
                    </RechartsPieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Bar Chart */}
              <Card>
                <CardHeader>
                  <CardTitle>Monthly Breakdown</CardTitle>
                  <CardDescription>
                    Monthly gross vs net salary comparison
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={monthlyData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="type" />
                      <YAxis
                        tickFormatter={(value) =>
                          `₹${(value / 1000).toFixed(0)}K`
                        }
                      />
                      <Tooltip
                        formatter={(value) =>
                          `₹${Number(value).toLocaleString("en-IN")}`
                        }
                      />
                      <Bar
                        dataKey="amount"
                        fill="#3b82f6"
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Detailed Breakdown */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
              {/* Salary Components */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center text-green-600">
                    <TrendingUp className="h-5 w-5 mr-2" />
                    Salary Components
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {salaryComponents.map((component, index) => (
                    <motion.div
                      key={component.label}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg"
                    >
                      <div>
                        <p className="font-medium">{component.label}</p>
                        <p className="text-sm text-muted-foreground">
                          {component.description}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">
                          ₹{component.amount.toLocaleString("en-IN")}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          ₹{(component.amount / 12).toLocaleString("en-IN")}/mo
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>

              {/* Deductions */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center text-red-600">
                    <Calculator className="h-5 w-5 mr-2" />
                    Deductions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {deductionComponents.map((deduction, index) => (
                    <motion.div
                      key={deduction.label}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg"
                    >
                      <div>
                        <p className="font-medium">{deduction.label}</p>
                        <p className="text-sm text-muted-foreground">
                          {deduction.description}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">
                          ₹{deduction.amount.toLocaleString("en-IN")}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          ₹{(deduction.amount / 12).toLocaleString("en-IN")}/mo
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>

            {/* Info Note */}
            <Card className="bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
              <CardContent className="p-6">
                <div className="flex items-start space-x-3">
                  <Info className="h-5 w-5 text-blue-600 mt-1" />
                  <div>
                    <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
                      Important Note
                    </h3>
                    <p className="text-blue-700 dark:text-blue-300 text-sm">
                      This calculation is based on standard tax slabs and
                      deduction rates. Actual amounts may vary based on your
                      specific circumstances, exemptions, and company policies.
                      Please consult with a tax professional for personalized
                      advice.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
