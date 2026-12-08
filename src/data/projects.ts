import { Project } from "@/types/project";

// Approved Client Portfolio Projects.
export const PROJECTS: Project[] = [
  {
    id: "speedmoneyplus-customer-app",
    title: "SpeedMoneyPlus — Customer App",
    slug: "speedmoneyplus-customer-app",
    category: "software",
    categoryLabel: "Mobile Application",
    image: "/images/projects/speedmoneyplus/customer-app.png",
    imageAlt: "SpeedMoneyPlus customer mobile app logo",
    overview:
      "A loan app for SpeedMoneyPlus customers. They can apply, pay EMIs and check their loan status from their phone.",
    customerRequirements:
      "A secure, customer-facing loan application that covers sign-up, identity onboarding, loan application and repayment in a single mobile experience.",
    technologiesUsed: [
      "Flutter",
      "Riverpod",
      "Firebase Auth",
      "Cloud Firestore",
      "Firebase Cloud Messaging",
      "Razorpay",
    ],
    implementationDetails:
      "Built with Flutter and Riverpod using go_router navigation. Includes phone/email OTP authentication, onboarding with camera and face detection, biometric session lock, loan applications, statements, inbox, push notifications, support and Razorpay online payments, backed by Firebase and a Node.js gateway.",
    gallery: [],
    verifiedOutcomes: [
      "OTP-based authentication with device binding",
      "Biometric session lock for secure access",
      "Online EMI payments via Razorpay",
      "Push notifications and in-app inbox",
    ],
    relatedSolutions: [],
    published: true,
  },
];
