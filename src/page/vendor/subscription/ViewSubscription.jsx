import { CreditCard, ShoppingCart, ArrowLeft, TrendingUp, CalendarDays, Zap, CreditCard as CreditCardIcon, RefreshCw, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// Helper function to format dates in the desired format (e.g., "7 august 2026 5:30")
const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  const date = new Date(dateString);
  const day = date.getDate();
  const month = date.toLocaleString('en-US', { month: 'long' });
  const year = date.getFullYear();
  const hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, '0');
  return `${day} ${month} ${year} ${hours}:${minutes}`;
};

const tabs = [
  { id: "subscriptions", label: "My Subscriptions", icon: CreditCard },
  { id: "purchase", label: "Purchase Plan", icon: ShoppingCart },
];

const Index = () => {
  const [activeTab, setActiveTab] = useState("subscriptions");
  const [selectedPlan, setSelectedPlan] = useState(null);

  const handlePlanClick = (plan) => {
    setSelectedPlan(plan);
    localStorage.setItem('currentSubscriptionId', plan.id);
  };

  const handleBack = () => {
    setSelectedPlan(null);
  };

  const handleUpgrade = () => {
    setSelectedPlan(null);
    setActiveTab("purchase");
  };

  return (
   <div className="min-h-screen bg-gray-50">
  <div className="mx-auto max-w-5xl px-3 py-4 sm:px-6 sm:py-5 lg:px-8">
    {/* Tabs */}
    {!selectedPlan && (
      <div className="mx-auto mb-6 w-full max-w-md sm:mb-8">
        <div className="grid grid-cols-2 gap-1 rounded-lg bg-gray-200 p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center cursor-pointer justify-center gap-1.5 sm:gap-2 rounded-md px-2 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-white text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <tab.icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
              <span className="truncate">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>
    )}

    {/* Back button when viewing plan details */}
    {selectedPlan && (
      <div className="mb-6">
        <button
          onClick={handleBack}
          className="flex items-center gap-2 text-sm cursor-pointer text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Subscriptions
        </button>
      </div>
    )}

    {/* Content */}
    {activeTab === "subscriptions" && !selectedPlan && <MySubscriptions onPlanClick={handlePlanClick} />}
    {activeTab === "subscriptions" && selectedPlan && <PlanDetailView plan={selectedPlan} onUpgrade={handleUpgrade} />}
    {activeTab === "purchase" && <VendorSubscriptionPage />}
  </div>
</div>
  );
};

export default Index;


export const MySubscriptions = ({ onPlanClick }) => {
  const { data, isLoading } = useViewSubscriptionListQuery();
  // console.log("Dd", data)

  // Update localStorage with credits from subscription data
  useEffect(() => {
    if (data?.data?.credits) {
      const userData = JSON.parse(localStorage.getItem('user') || '{}');
      userData.remaining_credits = data?.data?.credits;
      localStorage.setItem('user', JSON.stringify(userData));

      // Dispatch custom event to notify AuthProvider of localStorage change
      window.dispatchEvent(new CustomEvent('localStorageUserUpdate'));
    }
  }, [data]);

  if (isLoading) {
    return <Loader />
  }



  const subscriptions = data?.data?.plans?.map((sub) => ({
    id: sub.plan_id,
    name: sub.name,
    status: sub.status,
    country:sub?.country,
    currency:sub?.price?.currency,
    price: sub.price.amount,
    interval: sub.price.billing_cycle,
    usage: sub.usage.percentage,
    usageLabel: `Credits used (${sub?.usage?.used}/${sub?.usage?.total} ${sub?.usage?.unit})`,
    startDate: formatDate(sub.timeline.started_at),
    nextBilling: formatDate(sub.timeline.next_billing_date),
    lastUpdated: formatDate(sub.last_updated),
    raw: sub,
  }))


  const headerDetail = [
    { icon: Zap, label: "Active Plans", value: data?.data?.summary?.active_plans ?? 0, color: "green" },
    { icon: CreditCard, label: "Monthly Spend", value: `${data?.data?.summary?.monthly_spend ?? 0} ${data?.data?.summary?.currency}`, color: "red" },
    { icon: RefreshCw, label: "Next Renewal", value: formatDate(data?.data?.summary?.next_renewal), color: "blue" },
  ]

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <p className="text-sm  text-blue-900">{`Sending a test link costs ${data?.data?.credits_per_test_link??0} credit. Your available credits will be reduced accordingly.`}</p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {headerDetail?.map((stat) => (
          <div
            key={stat.label}
            onClick={stat.label === "Active Plans" && subscriptions?.length > 0 ? () => {
              localStorage.setItem('currentSubscriptionId', subscriptions[0].id);
              onPlanClick(subscriptions[0]);
            } : undefined}
            className={`rounded-lg border border-gray-100 bg-white p-5 shadow-sm ${stat.label === "Active Plans" && subscriptions?.length > 0 ? 'cursor-pointer hover:shadow-md hover:border-green-300 transition-all duration-200' : ''}`}
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className={`flex h-10 w-10 items-center justify-center rounded-lg bg-${stat.color}-600`}>
                  <stat.icon className={`h-5 w-5 text-white`} />
                </div>
                <div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className="text-xl font-bold text-gray-500">{stat.value}</p>
                </div>
              </div>
              {stat.label === "Active Plans" && subscriptions?.length > 0 && (
                <ChevronRight className="h-5 w-5 text-gray-400" />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Plan Detail View Component
export const PlanDetailView = ({ plan, onUpgrade }) => {
  const navigate = useNavigate();
  const usagePercentage = plan.raw?.usage?.percentage || 0;
  const usedCredits = plan.raw?.usage?.used || 0;
  const totalCredits = plan.raw?.usage?.total || 0;
  const unit = plan.raw?.usage?.unit || 'credits';

  const handleViewCreditHistory = () => {
    localStorage.setItem('currentSubscriptionId', plan.id);
    navigate('/vendor/credit-consumption-history');
  };

  return (
    <div className="space-y-6">
      {/* Plan Header Card */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="bg-linear-to-r from-green-50 to-emerald-50 p-6 sm:p-8 border-b border-green-100">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">{plan.name}</h2>
                <span className="inline-flex items-center rounded-full bg-green-100 border border-green-200 px-3 py-1 text-xs font-semibold text-green-700">
                  Active
                </span>
              </div>
              <p className="text-sm text-gray-600">
                {plan.country === 'global' ? 'Global Plan' : `${plan.country} Plan`}
              </p>
            </div>
            <div className="text-right">
              <div className="flex items-baseline justify-end gap-1">
                <span className="text-3xl sm:text-4xl font-bold text-gray-900">
                  {plan.currency} {plan.price}
                </span>
                <span className="text-sm text-gray-600">/{plan.interval}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Plan Details */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Usage Progress */}
          <div
            className="bg-gray-50 rounded-lg p-5 cursor-pointer hover:bg-gray-100 transition-colors"
            onClick={handleViewCreditHistory}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-yellow-500" />
                <span className="text-sm font-semibold text-gray-700">Credit Usage</span>
                <ChevronRight className="h-4 w-4 text-gray-400" />
              </div>
              <span className="text-sm font-medium text-gray-900">{usagePercentage}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5 mb-2">
              <div
                className="bg-linear-to-r from-green-500 to-emerald-500 h-2.5 rounded-full transition-all duration-300"
                style={{ width: `${usagePercentage}%` }}
              ></div>
            </div>
            <p className="text-xs text-gray-500">
              {usedCredits} of {totalCredits} {unit} used
            </p>
            <p className="text-xs text-indigo-600 mt-2 hover:underline">
              Click to view consumption history
            </p>
          </div>

          {/* Timeline Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
              <div className="p-2 bg-blue-100 rounded-lg">
                <CalendarDays className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide">Started On</p>
                <p className="text-sm font-semibold text-gray-900 mt-1">{plan.startDate}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
              <div className="p-2 bg-purple-100 rounded-lg">
                <TrendingUp className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide">Next Billing</p>
                <p className="text-sm font-semibold text-gray-900 mt-1">{plan.nextBilling}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
              <div className="p-2 bg-orange-100 rounded-lg">
                <RefreshCw className="h-5 w-5 text-orange-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide">Last Updated</p>
                <p className="text-sm font-semibold text-gray-900 mt-1">{plan.lastUpdated}</p>
              </div>
            </div>
          </div>

          {/* Upgrade Button */}
          <div className="pt-4 border-t border-gray-200">
            <button
              onClick={onUpgrade}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-linear-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg"
            >
              <CreditCardIcon className="h-5 w-5" />
              Upgrade Plan
            </button>
            <p className="text-xs text-gray-500 mt-2 text-center sm:text-left">
              Upgrade to get more credits and features
            </p>
          </div>
        </div>
      </div>

      {/* Additional Info Card */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Plan Details</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <span className="text-sm text-gray-600">Plan ID</span>
            <span className="text-sm font-medium text-gray-900 font-mono">{plan.id}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <span className="text-sm text-gray-600">Billing Cycle</span>
            <span className="text-sm font-medium text-gray-900 capitalize">{plan.interval}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <span className="text-sm text-gray-600">Currency</span>
            <span className="text-sm font-medium text-gray-900">{plan.currency}</span>
          </div>
          <div className="flex justify-between items-center py-2">
            <span className="text-sm text-gray-600">Status</span>
            <span className="text-sm font-medium text-green-600 capitalize">{plan.status}</span>
          </div>
        </div>
      </div>
    </div>
  );
};


// import SubscriptionCard from "./SubscriptionCard";

const plans = [
  {
    name: "Starter",
    price: 9,
    interval: "month",
    features: [
      "Up to 5 projects",
      "Email support",
      "1 GB storage",
      "Basic analytics",
      "Community access",
    ],
  },
  {
    name: "Pro",
    price: 29,
    interval: "month",
    isPopular: true,
    isCurrentPlan: true,
    features: [
      "Unlimited projects",
      "Priority support",
      "100 GB storage",
      "Advanced analytics",
      "Custom integrations",
      "API access",
    ],
  },
  {
    name: "Enterprise",
    price: 99,
    interval: "month",
    features: [
      "Everything in Pro",
      "Dedicated account manager",
      "Unlimited storage",
      "Custom SLAs",
      "SSO & SAML",
      "On-premise deployment",
      "24/7 phone support",
    ],
  },
];

export const PurchaseSubscription = () => {
  const [billingInterval, setBillingInterval] = useState("month");
  let basePrice = 4
  const getPrice = () =>
    billingInterval === "year" ? Math.round(basePrice * 10) : basePrice;

  return (
    <div className="space-y-8">
      {/* Billing Toggle */}
      <div className="flex items-center justify-center gap-3">
        <button
          onClick={() => setBillingInterval("month")}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${billingInterval === "month"
            ? "bg-primary text-primary-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground"
            }`}
        >
          Monthly
        </button>
        <button
          onClick={() => setBillingInterval("year")}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${billingInterval === "year"
            ? "bg-primary text-primary-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground"
            }`}
        >
          Yearly
          <span className="ml-1.5 rounded-full bg-accent/20 px-2 py-0.5 text-xs font-semibold text-accent">
            Save 17%
          </span>
        </button>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <SubscriptionCard
            key={plan.name}
            name={plan.name}
            price={getPrice(plan.price)}
            interval={billingInterval === "year" ? "year" : "mo"}
            features={plan.features}
            isPopular={plan.isPopular}
            isCurrentPlan={plan.isCurrentPlan}
            onSelect={() => alert(`Selected ${plan.name} plan!`)}
          />
        ))}
      </div>

      {/* Trust */}
      <p className="text-center text-sm text-muted-foreground">
        All plans include a 14-day free trial. Cancel anytime, no questions asked.
      </p>
    </div>
  );
};

//  default PurchaseSubscription;

import { Check } from "lucide-react";
import VendorSubscriptionPage from "./Subscription";
import Loader from "../../../libs/Loader";
import { useViewSubscriptionListQuery } from "../../../redux/services/vendorApi";


export const SubscriptionCard = ({
  name,
  price,
  interval,
  features,
  isPopular = false,
  isCurrentPlan = false,
  onSelect,
}) => {
  return (
    <div
      className={`relative flex flex-col rounded-lg border bg-card shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${isPopular
        ? "border-primary shadow-md ring-2 ring-primary/20"
        : "border-border"
        }`}
    >
      {isPopular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="inline-flex items-center rounded-full bg-primary px-4 py-1 text-xs font-semibold tracking-wide uppercase text-primary-foreground">
            Most Popular
          </span>
        </div>
      )}

      {/* Header */}
      <div className="pb-2 pt-8 px-6 text-center">
        <h3 className="text-lg font-semibold text-foreground">{name}</h3>
        <div className="mt-4 flex items-baseline justify-center gap-1">
          <span className="text-4xl font-bold tracking-tight text-foreground">
            ${price}
          </span>
          <span className="text-sm text-muted-foreground">/{interval}</span>
        </div>
      </div>

      {/* Features */}
      <div className="flex-1 px-6 pt-4">
        <ul className="space-y-3">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-3 text-sm">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span className="text-muted-foreground">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Footer */}
      <div className="px-6 pt-4 pb-8">
        <button
          onClick={onSelect}
          className={`w-full rounded-md px-4 py-2.5 text-sm font-medium transition-colors ${isPopular
            ? "bg-primary text-primary-foreground hover:bg-primary/90"
            : "border border-border bg-card text-foreground hover:bg-muted"
            }`}
        >
          {isCurrentPlan ? "Current Plan" : "Get Started"}
        </button>
      </div>
    </div>
  );
};


