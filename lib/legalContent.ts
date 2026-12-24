// Auto-generated from the source .docx legal documents.
// Internal drafting notes ("Legal notice", "LEGAL REVIEW REQUIRED",
// "Sources and references") were stripped; em dashes normalised to " - ".

export type LegalBlock =
  | { type: "h2"; id?: string; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "callout"; paras: string[] }
  | { type: "table"; head: string[]; rows: string[][] };

export type LegalDoc = {
  title: string;
  subtitle: string;
  updated: string;
  blocks: LegalBlock[];
};

export const termsOfService: LegalDoc = {
  "title": "Terms of Service",
  "subtitle": "Junoon Wellness LLC",
  "updated": "Last updated: December 24, 2026",
  "blocks": [
    {
      "type": "h2",
      "text": "1. Agreement to Terms"
    },
    {
      "type": "p",
      "text": "These Terms of Service (\"Terms\") form a legally binding agreement between you (\"you\" or \"User\") and Junoon Wellness LLC (\"Junoon,\" \"we,\" \"us,\" or \"our\") governing your access to and use of the Junoon mobile application (the \"App\") and all related services (collectively, the \"Services\")."
    },
    {
      "type": "p",
      "text": "By downloading, installing, or using the App, you confirm that you have read, understood, and agree to be bound by these Terms and our Privacy Policy, which is incorporated herein by reference. If you do not agree to these Terms, do not download or use the App."
    },
    {
      "type": "p",
      "text": "App Store Acknowledgement: You acknowledge that these Terms are between you and Junoon only, and not with Apple, Inc. (\"Apple\") or Google LLC (\"Google\"). Neither Apple nor Google is responsible for the App or its content. Neither has any obligation whatsoever to furnish any maintenance and support services with respect to the App."
    },
    {
      "type": "h2",
      "text": "2. Eligibility"
    },
    {
      "type": "p",
      "text": "You must be 18 or older to use Junoon. The App asks for your age when you set up your account. Your age is what you tell us; we do not check ID. If you are under 18, you may not create an account or use the App, and if we learn that an account belongs to someone under 18, we will delete it (see our Privacy Policy, Section 14)."
    },
    {
      "type": "p",
      "text": "By using the App, you represent and warrant that:"
    },
    {
      "type": "ul",
      "items": [
        "You are 18 or older",
        "You have the legal capacity to enter into a binding agreement",
        "Your use of the App does not violate any applicable law or regulation",
        "You are not located in a country subject to a US government embargo or designated as a \"terrorist supporting\" country",
        "You are not listed on any US government list of prohibited or restricted parties"
      ]
    },
    {
      "type": "p",
      "text": "If you do not meet these requirements, you must not access or use the App."
    },
    {
      "type": "h2",
      "text": "3. Account Registration"
    },
    {
      "type": "h3",
      "text": "3.1 Creating an Account"
    },
    {
      "type": "p",
      "text": "Certain features of the App require you to create an account. You may register using an email address and password, or, where available, Sign in with Apple or Sign in with Google. When creating an account, you agree to provide accurate, current, and complete information and to keep that information updated."
    },
    {
      "type": "h3",
      "text": "3.2 Account Security"
    },
    {
      "type": "p",
      "text": "You are responsible for maintaining the confidentiality of your account credentials and for all activity that occurs under your account. You agree to:"
    },
    {
      "type": "ul",
      "items": [
        "Choose a strong password and not share it with any third party",
        "Notify us immediately at admin@junoonwellness.com if you become aware of any unauthorised use of your account or any other breach of security",
        "Ensure you log out of your account at the end of each session on shared devices"
      ]
    },
    {
      "type": "p",
      "text": "We are not liable for any loss or damage arising from your failure to comply with these requirements."
    },
    {
      "type": "h3",
      "text": "3.3 Guest Mode"
    },
    {
      "type": "p",
      "text": "You may access limited features of the App without creating an account (\"Guest Mode\"). Guest Mode functionality is provided without guarantee and may be changed or removed at any time. Account-gated features such as saving progress, personalised coaching, and weekly plans require a registered account."
    },
    {
      "type": "h3",
      "text": "3.4 Account Deletion"
    },
    {
      "type": "p",
      "text": "You may delete your account at any time in the App: on iPhone, via Settings > Account > Delete Account; on Android, via Settings > Delete account; on the web, via Account > Delete account. See our Privacy Policy (Section 10) for details on data deletion."
    },
    {
      "type": "h2",
      "text": "4. Subscriptions and Billing"
    },
    {
      "type": "h3",
      "text": "4.1 Free and Paid Features"
    },
    {
      "type": "p",
      "text": "The App offers both free features and premium features available through a paid subscription. Free features may be used without charge. Premium subscription features require an active paid subscription."
    },
    {
      "type": "h3",
      "text": "4.2 Subscription Plans"
    },
    {
      "type": "p",
      "text": "Junoon currently offers a Monthly subscription. The standard price is $8.99/month. Current pricing is always displayed at the time of purchase."
    },
    {
      "type": "p",
      "text": "Founding price: if you subscribe by March 1, 2027, you pay $4.99/month instead, and you keep that price for life, meaning for as long as your subscription continues without ending. If it ends and you subscribe again after March 1, 2027, the standard price applies. Prices in other countries may differ and are shown before you pay."
    },
    {
      "type": "h3",
      "text": "4.3 How You Pay"
    },
    {
      "type": "p",
      "text": "On iPhone and Android, purchases of premium subscriptions are processed through the app store you used: Apple's App Store, using Apple's in-app purchase system (StoreKit), or Google Play, using Google Play's billing system. By making a purchase, you also agree to that app store's terms (Apple's Media Services Terms and Conditions or the Google Play Terms of Service)."
    },
    {
      "type": "p",
      "text": "On the web, you pay Junoon directly by card, and our payment provider, Stripe, processes the payment. We do not see or keep your full card number."
    },
    {
      "type": "p",
      "text": "Important billing terms:"
    },
    {
      "type": "ul",
      "items": [
        "Payment will be charged to your Apple ID account or, if you subscribe through Google Play, your Google account at confirmation of purchase. If you subscribe on the web, your card is charged when you subscribe",
        "Subscriptions automatically renew unless auto-renewal is turned off at least 24 hours before the end of the current subscription period",
        "Your Apple ID account will be charged for renewal within 24 hours prior to the end of the current period at the then-current subscription rate; if you subscribed through Google Play, your Google account will be charged for renewal at the then-current subscription rate; if you subscribed on the web, your card is charged each month on the day your period renews",
        "You may manage and cancel your subscription at any time through your Apple ID account settings (iOS Settings > [Your Name] > Subscriptions) or, if you subscribed through Google Play, in Google Play > Subscriptions. If you subscribed on the web, sign in and go to Account > Membership > Cancel membership",
        "If you cancel, your subscription will not renew, and you will retain access until the end of the period you paid for"
      ]
    },
    {
      "type": "h3",
      "text": "4.4 Free Trials"
    },
    {
      "type": "p",
      "text": "Your first two weeks are free. Junoon gives them to you itself; they are not an app store free trial, and you will not be charged when they end unless you subscribe. Where an app store free trial is offered, it begins on the date of subscription and ends at the expiration of the stated trial period. At the end of that free trial, you will automatically be charged the applicable subscription fee unless you cancel before the trial period ends."
    },
    {
      "type": "h3",
      "text": "4.5 Refunds"
    },
    {
      "type": "p",
      "text": "If you subscribed on iPhone or Android, refunds are processed by the app store you used (Apple's App Store or Google Play) in accordance with that app store's refund policy. Junoon cannot refund those purchases itself. To request a refund from Apple, visit reportaproblem.apple.com. To request a refund for a Google Play purchase, ask through Google Play."
    },
    {
      "type": "p",
      "text": "If you subscribed on the web, email admin@junoonwellness.com within 14 days of a charge and we will refund that charge. After that, we do not refund part of a month, unless the law where you live says we must."
    },
    {
      "type": "h3",
      "text": "4.6 Price Changes"
    },
    {
      "type": "p",
      "text": "We may change subscription pricing at any time, but we will not raise the founding price for a member who is keeping it under Section 4.2. Price changes will be notified to you in advance through the App and/or via email. Your continued subscription after a price change constitutes acceptance of the new price. Any rules of the app store you used on price changes also apply."
    },
    {
      "type": "h3",
      "text": "4.7 Restore Purchases"
    },
    {
      "type": "p",
      "text": "If you have previously purchased a subscription and need to restore it on a new device, use the \"Restore Purchases\" function in the App. This connects to the app store you used and restores any active subscriptions associated with your Apple ID or Google account."
    },
    {
      "type": "h2",
      "text": "5. Licences"
    },
    {
      "type": "h3",
      "text": "5.1 Licence Grant to You"
    },
    {
      "type": "p",
      "text": "Subject to your compliance with these Terms, Junoon grants you a limited, non-exclusive, non-transferable, non-sublicensable, revocable licence to download, install, and use the App on any Apple-branded or Android device that you own or control, or in a web browser, solely for your personal, non-commercial use, as permitted by the rules of the app store you used (for Apple, the Usage Rules set forth in Apple's Media Services Terms and Conditions; for Google Play, the Google Play Terms of Service)."
    },
    {
      "type": "h3",
      "text": "5.2 Restrictions"
    },
    {
      "type": "p",
      "text": "You may not:"
    },
    {
      "type": "ul",
      "items": [
        "Copy, modify, adapt, translate, reverse engineer, disassemble, decompile, or create derivative works based on the App or its content",
        "Remove, alter, or obscure any proprietary notices in the App",
        "Use the App for any commercial purpose or for any public display (commercial or non-commercial)",
        "Transfer, sublicence, or otherwise make the App available to any third party",
        "Use the App in any manner that could damage, disable, overburden, or impair our servers or networks",
        "Attempt to gain unauthorised access to any part of the App or its related systems"
      ]
    },
    {
      "type": "h3",
      "text": "5.3 App Store Terms"
    },
    {
      "type": "p",
      "text": "The licence granted under Section 5.1 is further limited to use on devices owned or controlled by you and as permitted by the rules of the app store you used, as described in Section 5.1."
    },
    {
      "type": "h2",
      "text": "6. User Content"
    },
    {
      "type": "h3",
      "text": "6.1 Your Coach Messages"
    },
    {
      "type": "p",
      "text": "You may submit messages, text, and other content through the AI coach interface (\"User Content\"). You retain ownership of User Content you submit. By submitting User Content, you grant Junoon a worldwide, non-exclusive, royalty-free licence to use, store, process, and transmit your User Content solely for the purpose of operating and improving the Services."
    },
    {
      "type": "h3",
      "text": "6.2 Content Standards"
    },
    {
      "type": "p",
      "text": "You agree not to submit User Content that:"
    },
    {
      "type": "ul",
      "items": [
        "Is unlawful, harmful, threatening, abusive, harassing, defamatory, or otherwise objectionable",
        "Infringes any third party's intellectual property rights",
        "Contains personal information of third parties without their consent",
        "Constitutes spam or unsolicited commercial communications",
        "Attempts to elicit harmful, illegal, or dangerous information from the AI coach",
        "Impersonates any person or entity"
      ]
    },
    {
      "type": "h3",
      "text": "6.3 Content Moderation"
    },
    {
      "type": "p",
      "text": "We reserve the right to review, flag, restrict, or remove User Content that violates these Terms. If your use of the coach is flagged for safety concerns, we may restrict your access to the AI coach and notify you through the App. We are not obligated to store, maintain, or return any User Content."
    },
    {
      "type": "h2",
      "text": "7. Health, Wellness, and Medical Disclaimer"
    },
    {
      "type": "h3",
      "text": "7.1 Not Medical Advice"
    },
    {
      "type": "callout",
      "paras": [
        "THE APP AND ALL CONTENT PROVIDED THROUGH IT, INCLUDING AI COACH RESPONSES, WELLNESS PLANS, ARTICLES, AND VIDEOS, ARE FOR GENERAL INFORMATIONAL AND WELLNESS PURPOSES ONLY. THEY DO NOT CONSTITUTE MEDICAL ADVICE, DIAGNOSIS, OR TREATMENT, AND ARE NOT A SUBSTITUTE FOR PROFESSIONAL MEDICAL ADVICE."
      ]
    },
    {
      "type": "p",
      "text": "Always seek the advice of your physician, physical therapist, or other qualified healthcare provider before beginning any exercise programme, making changes to your diet, or if you have questions regarding any medical condition. Never disregard professional medical advice or delay seeking it because of something you have read or received through the App."
    },
    {
      "type": "h3",
      "text": "7.2 AI Coach Limitations"
    },
    {
      "type": "p",
      "text": "The AI coaching feature uses artificial intelligence to generate personalised wellness recommendations. You acknowledge that:"
    },
    {
      "type": "ul",
      "items": [
        "Coach responses are generated by an AI system and may not always be accurate, complete, or appropriate for your specific situation",
        "The AI coach is not a licensed medical professional, therapist, psychologist, dietitian, or personal trainer",
        "Junoon makes no representation that the AI coach's output is equivalent to or a substitute for professional advice from any licensed healthcare provider",
        "The AI coach should not be used in any situation requiring urgent professional attention"
      ]
    },
    {
      "type": "h3",
      "text": "7.3 Physical Activity Risk"
    },
    {
      "type": "p",
      "text": "Physical activity, including yoga and movement exercises, carries inherent risk of injury. By using the App and following workout or movement guidance, you voluntarily assume all risks of injury. You represent that you are in adequate physical condition to participate in the activities the App recommends, or that you have consulted a healthcare professional where appropriate."
    },
    {
      "type": "h3",
      "text": "7.4 Postpartum and Medical Conditions"
    },
    {
      "type": "p",
      "text": "If you are pregnant, postpartum, recovering from surgery, or have a medical condition that may be affected by physical activity, you must consult a qualified healthcare professional before using the App for exercise guidance. You assume full responsibility for ensuring that your use of the App is safe given your individual health circumstances."
    },
    {
      "type": "h2",
      "text": "8. AI-Generated Content"
    },
    {
      "type": "p",
      "text": "You acknowledge and agree that:"
    },
    {
      "type": "ul",
      "items": [
        "Certain content in the App is generated by artificial intelligence",
        "AI-generated content may occasionally be inaccurate, misleading, or outdated",
        "Junoon reviews AI systems to maintain quality but does not guarantee the accuracy or completeness of AI-generated outputs",
        "You should apply your own judgement when acting on any AI-generated recommendation",
        "You must not rely solely on AI-generated content for decisions that could significantly affect your health, safety, or wellbeing"
      ]
    },
    {
      "type": "h2",
      "text": "9. Intellectual Property"
    },
    {
      "type": "h3",
      "text": "9.1 Junoon's Rights"
    },
    {
      "type": "p",
      "text": "The App, its content (excluding User Content), features, functionality, design, logos, trademarks, service marks, and all underlying technology are owned by Junoon or its licensors and are protected by copyright, trademark, patent, and other intellectual property laws. Nothing in these Terms transfers any intellectual property rights to you other than the limited licence in Section 5.1."
    },
    {
      "type": "h3",
      "text": "9.2 Feedback"
    },
    {
      "type": "p",
      "text": "If you submit suggestions, feedback, or ideas about the App (\"Feedback\"), you grant Junoon a perpetual, irrevocable, worldwide, royalty-free licence to use that Feedback for any purpose without compensation or attribution to you."
    },
    {
      "type": "h2",
      "text": "10. Privacy and Health Data"
    },
    {
      "type": "p",
      "text": "Your use of the App is also governed by our Privacy Policy, which is incorporated into these Terms by reference. You consent to the collection and use of your information as described in our Privacy Policy, including the optional use of Apple Health or Health Connect data to personalise your coaching experience."
    },
    {
      "type": "h2",
      "text": "11. Prohibited Uses"
    },
    {
      "type": "p",
      "text": "In addition to the restrictions in Section 5.2, you agree not to:"
    },
    {
      "type": "ul",
      "items": [
        "Use the App to engage in any illegal activity",
        "Probe, scan, or test the vulnerability of the App or our systems",
        "Use automated scripts, bots, or scrapers to access or interact with the App",
        "Interfere with or disrupt the integrity or performance of the App",
        "Attempt to impersonate another user or gain access to another user's account",
        "Use the App in any way that violates these Terms, our Privacy Policy, or the rules of the app store you used"
      ]
    },
    {
      "type": "h2",
      "text": "12. Third-Party Services and Content"
    },
    {
      "type": "p",
      "text": "The App integrates with or links to third-party services including Apple HealthKit, Health Connect, the payment systems of Apple's App Store and Google Play, Stripe for payments on the web, and Anthropic's AI infrastructure. These third-party services are governed by their own terms and privacy policies, and Junoon is not responsible for the practices of third-party services."
    },
    {
      "type": "p",
      "text": "Teacher-produced video content and articles available in the App are provided by independent wellness practitioners. Junoon makes reasonable efforts to ensure content quality but does not independently verify all professional credentials of content creators. Content does not constitute endorsement of any specific healthcare approach."
    },
    {
      "type": "h2",
      "text": "13. Disclaimers of Warranties"
    },
    {
      "type": "p",
      "text": "THE APP AND SERVICES ARE PROVIDED \"AS IS\" AND \"AS AVAILABLE\" WITHOUT WARRANTY OF ANY KIND. TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, JUNOON AND ITS OFFICERS, DIRECTORS, EMPLOYEES, AGENTS, PARTNERS, SUPPLIERS, AND LICENSORS EXPRESSLY DISCLAIM ALL WARRANTIES, EXPRESS OR IMPLIED, INCLUDING:"
    },
    {
      "type": "ul",
      "items": [
        "IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT",
        "WARRANTIES THAT THE APP WILL BE UNINTERRUPTED, ERROR-FREE, OR FREE OF VIRUSES OR OTHER HARMFUL COMPONENTS",
        "WARRANTIES REGARDING THE ACCURACY, RELIABILITY, OR COMPLETENESS OF ANY CONTENT, INCLUDING AI-GENERATED CONTENT",
        "WARRANTIES THAT DEFECTS WILL BE CORRECTED"
      ]
    },
    {
      "type": "p",
      "text": "Some jurisdictions do not allow the exclusion of implied warranties, so the above exclusions may not apply to you in full."
    },
    {
      "type": "h2",
      "text": "14. Limitation of Liability"
    },
    {
      "type": "p",
      "text": "TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT SHALL JUNOON, ITS OFFICERS, DIRECTORS, EMPLOYEES, AGENTS, OR LICENSORS BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, PUNITIVE, OR EXEMPLARY DAMAGES, INCLUDING BUT NOT LIMITED TO:"
    },
    {
      "type": "ul",
      "items": [
        "PERSONAL INJURY OR BODILY HARM ARISING FROM YOUR USE OF THE APP OR ANY PHYSICAL ACTIVITY UNDERTAKEN IN RELIANCE ON THE APP",
        "LOSS OF DATA, REVENUE, PROFITS, OR GOODWILL",
        "RELIANCE ON AI-GENERATED CONTENT THAT IS INACCURATE OR INAPPROPRIATE FOR YOUR SITUATION",
        "DAMAGE TO DEVICES OR SYSTEMS"
      ]
    },
    {
      "type": "p",
      "text": "IN JURISDICTIONS THAT LIMIT LIABILITY, JUNOON'S TOTAL LIABILITY TO YOU FOR ANY CLAIMS ARISING OUT OF OR RELATING TO THESE TERMS OR THE APP SHALL NOT EXCEED THE GREATER OF (A) THE AMOUNT YOU PAID TO JUNOON IN THE 12 MONTHS PRECEDING THE CLAIM OR (B) USD $50.00."
    },
    {
      "type": "p",
      "text": "NOTHING IN THESE TERMS LIMITS LIABILITY FOR FRAUD, FRAUDULENT MISREPRESENTATION, DEATH OR PERSONAL INJURY CAUSED BY NEGLIGENCE, OR ANY LIABILITY THAT CANNOT BE LIMITED BY LAW IN YOUR JURISDICTION."
    },
    {
      "type": "p",
      "text": "App Store Liability: Neither Apple nor Google has any warranty obligation whatsoever with respect to the App, and any other claims, losses, liabilities, damages, costs, or expenses attributable to any failure to conform to any warranty are Junoon's responsibility alone."
    },
    {
      "type": "h2",
      "text": "15. Indemnification"
    },
    {
      "type": "p",
      "text": "You agree to defend, indemnify, and hold harmless Junoon and its officers, directors, employees, agents, and licensors from and against any claims, liabilities, damages, losses, and expenses (including reasonable legal fees) arising out of or relating to:"
    },
    {
      "type": "ul",
      "items": [
        "Your violation of these Terms",
        "Your User Content",
        "Your use of the App in violation of applicable law",
        "Your negligence or wilful misconduct"
      ]
    },
    {
      "type": "h2",
      "text": "16. Apple-Specific Terms"
    },
    {
      "type": "p",
      "text": "The following terms apply specifically, and only, to your use of the App on Apple devices, as required by Apple's App Store guidelines:"
    },
    {
      "type": "p",
      "text": "Product Claims: Junoon, not Apple, is responsible for addressing any claims by you or any third party relating to the App or your possession and/or use of the App, including (i) product liability claims; (ii) any claim that the App fails to conform to any applicable legal or regulatory requirement; and (iii) claims arising under consumer protection, privacy, or similar legislation."
    },
    {
      "type": "p",
      "text": "Intellectual Property: In the event of a third-party claim that the App or your possession and use of the App infringes that third party's intellectual property rights, Junoon, not Apple, will be solely responsible for the investigation, defence, settlement and discharge of any such intellectual property infringement claim."
    },
    {
      "type": "p",
      "text": "Third-Party Beneficiary: You acknowledge and agree that Apple and Apple's subsidiaries are third-party beneficiaries of these Terms, and that, upon your acceptance of these Terms, Apple will have the right (and will be deemed to have accepted the right) to enforce these Terms against you as a third-party beneficiary thereof."
    },
    {
      "type": "h2",
      "text": "17. Termination"
    },
    {
      "type": "h3",
      "text": "17.1 Termination by You"
    },
    {
      "type": "p",
      "text": "You may stop using the App at any time. To close your account, see Section 3.4 and our Privacy Policy (Section 10)."
    },
    {
      "type": "h3",
      "text": "17.2 Termination by Junoon"
    },
    {
      "type": "p",
      "text": "We may suspend or terminate your access to the App at any time, with or without notice, if:"
    },
    {
      "type": "ul",
      "items": [
        "We reasonably believe you have violated these Terms",
        "We are required to do so by law",
        "Continued provision of the App is no longer commercially viable in our reasonable judgement"
      ]
    },
    {
      "type": "p",
      "text": "Upon termination, the licence granted in Section 5.1 will automatically expire."
    },
    {
      "type": "h3",
      "text": "17.3 Effect of Termination"
    },
    {
      "type": "p",
      "text": "Sections 7, 8, 9, 13, 14, 15, 19, 20, and 21 of these Terms shall survive termination. Upon termination of a paid subscription, access to premium features will continue until the end of the paid subscription period, after which access will revert to free features only."
    },
    {
      "type": "h2",
      "text": "18. Changes to These Terms"
    },
    {
      "type": "p",
      "text": "We may modify these Terms at any time. If we make material changes, we will provide at least 14 days' advance notice by posting a notice in the App and, where we have your email address, by sending you an email. Your continued use of the App after the effective date of the revised Terms constitutes your acceptance. If you do not agree to the revised Terms, you must stop using the App."
    },
    {
      "type": "h2",
      "text": "19. Governing Law and Dispute Resolution"
    },
    {
      "type": "p",
      "text": "These Terms are governed by the laws of the State of Delaware, without regard to its conflict of law principles."
    },
    {
      "type": "p",
      "text": "Informal Resolution: Before filing a formal dispute, you agree to attempt to resolve any dispute by contacting us at admin@junoonwellness.com. We will attempt to resolve disputes informally within 30 days."
    },
    {
      "type": "p",
      "text": "Binding Arbitration: If a dispute cannot be resolved informally, you and Junoon agree that any dispute, claim, or controversy arising out of or relating to these Terms, the App, or the Services that is not resolved informally shall be resolved exclusively by final and binding individual arbitration, rather than in court, except as expressly set out in this Section. This agreement to arbitrate is governed by the Federal Arbitration Act (9 U.S.C. § 1 et seq.) and evidences a transaction involving interstate commerce."
    },
    {
      "type": "p",
      "text": "Arbitration Procedure: The arbitration will be administered by the American Arbitration Association (AAA) under its Consumer Arbitration Rules in effect at the time the arbitration is commenced, as modified by these Terms. The AAA Rules are available at adr.org. The arbitration may be conducted, at your election, through the submission of documents, by telephone or video conference, or in person in the county where you reside or at another mutually agreed location. The arbitrator will have exclusive authority to resolve any dispute relating to the interpretation, applicability, enforceability, or formation of this agreement to arbitrate. The arbitrator's award will be final and binding, and judgment on the award may be entered in any court of competent jurisdiction."
    },
    {
      "type": "p",
      "text": "Arbitration Fees: For any arbitration you initiate, you are responsible only for the consumer filing fee specified by the AAA Consumer Arbitration Rules, and Junoon will pay all remaining AAA administrative fees and the arbitrator's fees and expenses. Each party will bear its own attorneys' fees and costs, except where the arbitrator is authorised by applicable law to award them to a prevailing party."
    },
    {
      "type": "p",
      "text": "Your Right to Opt Out of Arbitration: You may opt out of this agreement to arbitrate within 30 days after you first accept these Terms by sending written notice to admin@junoonwellness.com with the subject line \"Arbitration Opt-Out\" and including your name and the email address associated with your account. If you opt out, neither you nor Junoon will be required to arbitrate, and disputes will instead be resolved in the courts identified in the Jurisdiction provision below. Opting out of arbitration has no effect on any other provision of these Terms."
    },
    {
      "type": "p",
      "text": "Small Claims and Individual Basis: Notwithstanding the foregoing, either party may bring an individual claim in a small claims court of competent jurisdiction if the claim qualifies. All arbitrations will proceed on an individual basis only. The arbitrator may award declaratory or injunctive relief only in favor of the individual party seeking relief and only to the extent necessary to provide relief warranted by that party's individual claim."
    },
    {
      "type": "p",
      "text": "Exceptions: Nothing in this Section prevents either party from seeking injunctive or other equitable relief in a court of competent jurisdiction where necessary to prevent irreparable harm."
    },
    {
      "type": "p",
      "text": "Jurisdiction: For any disputes not subject to arbitration, you consent to the exclusive jurisdiction of the courts located in Delaware."
    },
    {
      "type": "h2",
      "text": "20. Class Action Waiver"
    },
    {
      "type": "p",
      "text": "To the maximum extent permitted by applicable law, you and Junoon agree that each party may bring claims against the other only in your or its individual capacity, and not as a plaintiff or class member in any purported class, collective, consolidated, private attorney general, or representative proceeding. The arbitrator may not consolidate or join the claims of more than one person and may not otherwise preside over any form of a representative or class proceeding."
    },
    {
      "type": "p",
      "text": "You and Junoon also waive any right to a trial by jury for any dispute that proceeds in court rather than arbitration, to the extent permitted by law."
    },
    {
      "type": "p",
      "text": "If a court or arbitrator decides that this Class Action Waiver is unenforceable as to a particular claim or request for relief, then that claim or request for relief (and only that claim or request) will be severed and may be brought in a court of competent jurisdiction, while the remainder of this Class Action Waiver and the agreement to arbitrate will remain in full force and effect. Some jurisdictions do not permit class action or representative action waivers in consumer contracts, in which case this Section may not apply to you to the extent prohibited by law."
    },
    {
      "type": "h2",
      "text": "21. General"
    },
    {
      "type": "p",
      "text": "Entire Agreement: These Terms (together with the Privacy Policy) constitute the entire agreement between you and Junoon regarding the App and supersede all prior agreements."
    },
    {
      "type": "p",
      "text": "Severability: If any provision of these Terms is held to be invalid or unenforceable, that provision will be modified to the minimum extent necessary to make it enforceable, and the remaining provisions will remain in full force."
    },
    {
      "type": "p",
      "text": "No Waiver: Junoon's failure to enforce any right or provision of these Terms will not be considered a waiver of those rights."
    },
    {
      "type": "p",
      "text": "Assignment: You may not assign or transfer your rights or obligations under these Terms. Junoon may assign its rights and obligations without restriction."
    },
    {
      "type": "p",
      "text": "No Agency: Nothing in these Terms creates any partnership, joint venture, agency, franchise, or employment relationship between you and Junoon."
    },
    {
      "type": "p",
      "text": "Force Majeure: Junoon will not be liable for any delay or failure to perform resulting from causes outside its reasonable control."
    },
    {
      "type": "p",
      "text": "Notices: Notices to Junoon must be sent to admin@junoonwellness.com. Notices to you will be sent to the email address associated with your account."
    },
    {
      "type": "h2",
      "text": "22. Contact Information"
    },
    {
      "type": "p",
      "text": "For questions about these Terms:"
    },
    {
      "type": "p",
      "text": "Email: admin@junoonwellness.com"
    },
    {
      "type": "p",
      "text": "Mailing address: 611 South Dupont Highway, Suite 102, Dover, Delaware"
    },
    {
      "type": "p",
      "text": "For issues or claims related to the App Store or Google Play: admin@junoonwellness.com"
    }
  ]
};

export const privacyPolicy: LegalDoc = {
  "title": "Privacy Policy",
  "subtitle": "Junoon Wellness LLC",
  "updated": "Last updated: December 20, 2026",
  "blocks": [
    {
      "type": "h2",
      "text": "What changed on December 19, 2026"
    },
    {
      "type": "p",
      "text": "We updated this policy for Junoon on Android and on the web. It now says what Google handles on Android (payments, Sign in with Google and notifications), and how to delete your account on the web. We did not change what we collect on iPhone."
    },
    {
      "type": "h2",
      "text": "What changed on December 16, 2026"
    },
    {
      "type": "p",
      "text": "We corrected what we keep from the nightly reflection. Besides the short notes you send, we keep the written words of the conversation with your account, and delete them when you delete your account. We never keep your voice (Sections 3.7 and 7)."
    },
    {
      "type": "p",
      "text": "We made this policy say where Junoon on Android differs from iPhone. The tool from Meta that measures our ads is in the iPhone app only (Sections 3.8 and 9.3). When your phone cannot turn your speech into text by itself, the speech service set on your phone does it (Section 3.7). We also now list the notification token we keep for your device (Section 3.2). Nothing changed in what we collect on iPhone."
    },
    {
      "type": "h2",
      "text": "What changed on December 14, 2026"
    },
    {
      "type": "p",
      "text": "We added Health Connect, which Junoon uses on Android phones in the way it uses Apple Health on iPhone (Section 3.3a). Nothing changed for members on iPhone. Section 10 now also says where Delete account is on Android, and how to ask us to delete your account without the App."
    },
    {
      "type": "h2",
      "text": "What changed on November 11, 2026"
    },
    {
      "type": "p",
      "text": "We added one paragraph to Section 10 (Account Deletion). It says that if you had a paid subscription, a bare record of it stays after you delete your account, what that record holds, and why. Nothing else changed."
    },
    {
      "type": "h2",
      "text": "What changed on November 1, 2026"
    },
    {
      "type": "p",
      "text": "We updated this policy for the new version of Junoon. In short:"
    },
    {
      "type": "ul",
      "items": [
        "Junoon is for adults. You must be 18 or older to use it (Sections 2 and 14).",
        "Your calendar. If you allow it, the titles and times of your next seven days go to your coach with each message you send, so it can plan around your day. We do not save them (Section 3.6).",
        "Apple Health. A short summary goes to our AI provider to shape your plan. It is never sold or used for ads. We now say exactly what we keep and for how long (Sections 3.3 and 7).",
        "What the coach remembers, and how you can see, change or delete it (Section 3.4). How we handle health and safety information you share (Section 3.5).",
        "Talking instead of typing, and the nightly reflection. Our servers never receive your voice. From the nightly reflection we keep the short notes you send and the written words of the conversation (Section 3.7).",
        "Ad measurement. The App sends nothing to Meta unless you tap Allow when it asks about tracking (Section 3.8).",
        "How we tell you about changes like this one (Section 16)."
      ]
    },
    {
      "type": "h2",
      "text": "1. Who We Are"
    },
    {
      "type": "p",
      "text": "Junoon Wellness LLC (\"Junoon,\" \"we,\" \"us,\" or \"our\") operates the Junoon mobile application (the \"App\"), our website at junoonwellness.com, and related services (collectively, the \"Services\"). We are the data controller for personal information collected through the App and our website."
    },
    {
      "type": "p",
      "text": "Contact us at: admin@junoonwellness.com"
    },
    {
      "type": "p",
      "text": "Mailing address: 611 South Dupont Highway, Suite 102, Dover, Delaware"
    },
    {
      "type": "h2",
      "text": "2. Who This Policy Applies To"
    },
    {
      "type": "p",
      "text": "This Privacy Policy applies to all users of the Junoon App, including users who access the App without creating an account (\"Guest Mode\"). By using the App, you agree to the collection and use of information in accordance with this Policy."
    },
    {
      "type": "p",
      "text": "This Policy also applies to visitors to our website at junoonwellness.com, including people who join our waitlist, subscribe to our newsletter, or contact us through the website, whether or not they use the App."
    },
    {
      "type": "p",
      "text": "Junoon is for adults. You must be 18 or older to use Junoon. See Section 14 (Age Limit and Children's Privacy) for details."
    },
    {
      "type": "h2",
      "text": "3. Information We Collect"
    },
    {
      "type": "p",
      "text": "We collect information you provide directly, information generated by your use of the App, and - with your explicit permission - health data from Apple Health or Health Connect."
    },
    {
      "type": "h3",
      "text": "3.1 Information You Provide"
    },
    {
      "type": "p",
      "text": "Account and identity information:"
    },
    {
      "type": "ul",
      "items": [
        "Full name",
        "Email address",
        "Password (stored in hashed form; we never store your plaintext password)",
        "WhatsApp phone number (optional, used for service communications)",
        "Timezone"
      ]
    },
    {
      "type": "p",
      "text": "Wellness profile (collected during onboarding):"
    },
    {
      "type": "ul",
      "items": [
        "Gender",
        "Age",
        "Height and weight (optional)",
        "Wellness goals and focus areas (habits, movement, mental health)",
        "Stress baseline",
        "Existing yoga or meditation practice level",
        "Dietary restrictions or preferences",
        "Physical considerations or limitations (including postpartum, joint pain, chronic fatigue)",
        "Available time per day for practice",
        "Preferred time of day for practice",
        "30-day personal goal"
      ]
    },
    {
      "type": "p",
      "text": "Coach interactions:"
    },
    {
      "type": "ul",
      "items": [
        "Messages you send to the coach, and the coach's replies",
        "Your answers to the short questions the coach asks to get to know you (for example, your usual times, what helps you, how you'd like Junoon to show up)",
        "Your feedback after a session (how helpful it was and how it felt), and whether you practised",
        "Your reactions to what the coach suggests (accepted, changed, skipped)",
        "The short notes you send from your nightly reflection, and the written words of that conversation (Section 3.7)"
      ]
    },
    {
      "type": "p",
      "text": "Profile updates:"
    },
    {
      "type": "ul",
      "items": [
        "Changes to your name, timezone, or profile settings at any time"
      ]
    },
    {
      "type": "h3",
      "text": "3.2 Information Generated by Your Use of the App"
    },
    {
      "type": "p",
      "text": "Practice activity:"
    },
    {
      "type": "ul",
      "items": [
        "Videos watched and time spent watching each video",
        "Videos and articles you save or bookmark",
        "Teachers you follow",
        "Weekly plan items you complete, skip, or swap",
        "Progress snapshots across practice pillars"
      ]
    },
    {
      "type": "p",
      "text": "Subscription records:"
    },
    {
      "type": "ul",
      "items": [
        "Your plan, whether it is active, and the app store's transaction numbers or purchase reference. Payments are handled by the app store you used (Apple's App Store or Google Play), not by us."
      ]
    },
    {
      "type": "p",
      "text": "Technical and device information:"
    },
    {
      "type": "ul",
      "items": [
        "Session authentication tokens (stored locally on your device)",
        "App preferences stored locally (saved content, onboarding state)",
        "Standard server logs (IP address, request timestamps, error reports)",
        "A notification token for your device, so that we can send you notifications (Section 13)"
      ]
    },
    {
      "type": "h3",
      "text": "3.3 Health Information from Apple Health (with your permission)"
    },
    {
      "type": "p",
      "text": "If you grant permission, the App reads the following data types from Apple Health to personalise your coaching experience:"
    },
    {
      "type": "ul",
      "items": [
        "Step count: to understand your baseline daily activity",
        "Resting heart rate: to understand cardiovascular recovery",
        "Heart rate variability (HRV): to understand stress and recovery signals",
        "Exercise time: to understand your existing movement habits",
        "Active energy: to understand how much you move in a day",
        "Dietary energy: to understand how much energy you take in from food, for nutrition suggestions",
        "Sleep analysis: to understand your rest and recovery",
        "Mindful session data: to understand your existing mindfulness practice",
        "Workout history: to contextualise your overall fitness activity"
      ]
    },
    {
      "type": "p",
      "text": "The App also writes the following data to Apple Health when you complete a practice session:"
    },
    {
      "type": "ul",
      "items": [
        "Workout records: to log completed Junoon yoga and movement sessions",
        "Mindful session records: to log completed Junoon meditation and breathwork sessions"
      ]
    },
    {
      "type": "callout",
      "paras": [
        "Important: Health data read from Apple Health is used only to personalise your coaching. A short summary (for example, hours slept last night and steps today) goes to our AI provider, Anthropic, so the coach can shape your plan and answer you (Section 5). We also store daily summaries linked to your account (hours slept, steps, number and minutes of workouts, resting heart rate, heart rate variability, mindful minutes, active energy and dietary energy), not the raw records from Apple Health, so the coach can notice patterns such as a run of short nights. We keep these daily summaries while your account is active and delete them when you delete your account. We never sell your health data, never use it for advertising, and never send it to Meta.",
        "Granting or denying health permissions is voluntary. The App functions without health data access; granting access improves the personalisation of your coaching plan."
      ]
    },
    {
      "type": "h3",
      "text": "3.3a Health Information from Health Connect on Android (with your permission)"
    },
    {
      "type": "p",
      "text": "If you use Junoon on Android and grant permission, the App reads the following data types from Health Connect to personalise your coaching experience:"
    },
    {
      "type": "ul",
      "items": [
        "Steps: to understand your baseline daily activity",
        "Resting heart rate: to understand cardiovascular recovery",
        "Heart rate variability (HRV): to understand stress and recovery signals",
        "Sleep: to understand your rest and recovery",
        "Mindfulness sessions: to understand your existing mindfulness practice",
        "Exercise sessions: to contextualise your overall fitness activity"
      ]
    },
    {
      "type": "p",
      "text": "The App also writes the following data to Health Connect when you complete a class:"
    },
    {
      "type": "ul",
      "items": [
        "Exercise sessions: to log completed Junoon classes",
        "Mindfulness sessions: to log completed Junoon meditation and breathwork classes"
      ]
    },
    {
      "type": "callout",
      "paras": [
        "Important: health data read from Health Connect is used only to personalise your coaching. We use it, send a short summary of it to our AI provider, store daily summaries of it and delete them in the same way as Section 3.3 describes for Apple Health. We never sell your health data, never use it for advertising, and never send it to Meta.",
        "Granting or denying these permissions is voluntary, and you can change them at any time in Health Connect's settings on your phone. The App functions without health data access."
      ]
    },
    {
      "type": "h3",
      "text": "3.4 What Junoon remembers about you"
    },
    {
      "type": "p",
      "text": "To personalise your practice, the coach keeps a picture of you built from what you tell it and what you do in the App: for example, the times that suit you, the practices that have helped, your sleep and energy patterns, and your routines."
    },
    {
      "type": "ul",
      "items": [
        "You can see it. The \"What Junoon knows\" page in the App shows the main things the coach has learned, grouped by where it came from (what you told us, what we noticed, your nightly reflections, and what is true for you right now). You can change your own answers there and delete anything else.",
        "You can ask the coach to forget. Saying \"forget that\" straight after telling the coach something, or deleting it on the \"What Junoon knows\" page, stops the coach using it and stops it learning it again from your conversation. A note the coach already wrote about an earlier day may still mention it. The message you sent stays in your conversation history.",
        "What we choose not to keep. We screen details of sensitive life events you mention in conversation (for example, a family member in hospital) out of what the coach remembers; the coach responds in the moment. The message itself stays in your conversation history. We do not ask about your family or relationships; if you mention practical facts about your practice (for example, someone who exercises with you), the coach may remember them."
      ]
    },
    {
      "type": "h3",
      "text": "3.5 Health and safety information you share"
    },
    {
      "type": "p",
      "text": "If you tell the coach about a health matter, we keep only what is needed to keep your practice safe:"
    },
    {
      "type": "ul",
      "items": [
        "Never medication. We do not store details of medication you mention.",
        "Safety flags, only with your yes. For conditions that change which practices are safe (for example, pregnancy, high blood pressure or a recent injury), we save a short safety flag (the condition or body area, a level, and the date) only after you confirm it with one tap. The flag is used to keep unsuitable practices out of your plan. You can see and delete it on the \"What Junoon knows\" page.",
        "\"Going gentle\" notes. If you tell us something hurts, the App may go gentle for a few days and tells you so. This note holds no medical detail, ends on its own, and you can delete it.",
        "If you are under a doctor's care, we may note that fact so the coach can defer to your doctor, but not the details."
      ]
    },
    {
      "type": "h3",
      "text": "3.6 Your calendar (with your permission)"
    },
    {
      "type": "p",
      "text": "If you allow calendar access, and say yes when the App asks whether your coach may read your week, the App reads your calendar on your phone to plan practice around your day."
    },
    {
      "type": "p",
      "text": "Each time you send your coach a message, and when your weekly plan is made, the App sends the titles, dates, start and end times, whether each event lasts all day, and whether you are busy or free, for your events in the next seven days. Titles are shortened to 60 characters. Our AI provider, Anthropic, receives this with your message so the coach can answer you (Section 5). We do not save your calendar information. We do not send attendees, notes or locations."
    },
    {
      "type": "p",
      "text": "If the coach mentions one of your events in a reply, that reply is kept in your conversation like any other message."
    },
    {
      "type": "p",
      "text": "Junoon can also add the practices and habits you choose to your calendar. Events that Junoon added are left out of what we send."
    },
    {
      "type": "p",
      "text": "You can turn calendar access off at any time in your device Settings. The App then stops sending calendar information."
    },
    {
      "type": "h3",
      "text": "3.7 Talking instead of typing, and the nightly reflection"
    },
    {
      "type": "p",
      "text": "Talking instead of typing. You can answer some questions out loud, for example in your check-in and your nightly reflection. Your speech is turned into text on your phone where your phone can do that. Where it cannot, your phone's speech service does it, under that service's own privacy policy: Apple's on iPhone, and on Android the speech service set on your phone (for example, Google's). In the web app, your browser's speech service turns your speech into text, under that service's own privacy policy (for example, Google's in Chrome and Apple's in Safari). In every case, the words appear as text you can edit before you send them. Junoon's servers receive only the text you send, never the audio, and we do not keep recordings. On iPhone, each time you use it we keep a small technical note: whether your phone or Apple's service listened, your phone model, your iOS version and your language setting. It holds no audio and no words."
    },
    {
      "type": "p",
      "text": "The nightly reflection. In the evening you can talk or type about your day. What you say or type is sent to our servers and to our AI provider, Anthropic, which turns it into a few short notes. You can edit or delete the notes before you send them. We keep the notes you send. We also keep the written words of the conversation: the questions, your answers as text and the coach's replies. We never keep your voice. The notes appear on the \"What Junoon knows\" page (Section 3.4), where you can delete them. If you ask the coach to forget something, we blank it in the kept words too. For safety, see Section 5."
    },
    {
      "type": "h3",
      "text": "3.8 Measuring which ads bring people to the App"
    },
    {
      "type": "p",
      "text": "On iPhone, the App includes a tool from Meta Platforms, Inc. that helps us measure which of our ads on Facebook and Instagram bring people to Junoon. The Android app does not include this tool. Junoon shows no ads inside the App."
    },
    {
      "type": "ul",
      "items": [
        "Nothing goes to Meta unless you allow it. After you sign up on iPhone, the App asks whether you allow tracking. Until you tap Allow, the Meta tool is not started and the App sends Meta nothing. If you choose Ask App Not to Track, the App sends Meta nothing.",
        "If you tap Allow, the App tells Meta that you created an account, and the Meta tool reports its own standard events, such as app opens and the start of a trial or a subscription. Meta also receives your device's advertising ID, so it can match these events to an ad.",
        "We never send Meta your Apple Health or Health Connect data, your calendar, your coach messages or your reflection notes.",
        "You can change your choice at any time in iOS Settings, Privacy and Security, Tracking."
      ]
    },
    {
      "type": "h3",
      "text": "3.9 Cookies, Analytics and Tracking on Our Website"
    },
    {
      "type": "p",
      "text": "We use Vercel Web Analytics to understand how many people visit our website. This tool is cookieless: it does not set any cookie on your device, does not collect personal information, and does not track you across other websites. No consent is required for this because nothing is stored on your device and no individual is identified."
    },
    {
      "type": "p",
      "text": "When you visit our website, we may use the Meta Pixel, a tool from Meta Platforms, Inc. (\"Meta\"), to help us understand how our website is used and to measure the results of our advertising on Facebook and Instagram. The Meta Pixel sets a cookie in your browser and sends Meta the fact that you visited our page. If you join our waitlist or newsletter, it also sends Meta the fact that a signup happened - never your email address or any other personal information. We use this information to measure how our ads perform and to show our ads to people who may be interested in Junoon on Meta's platforms."
    },
    {
      "type": "p",
      "text": "If you join our waitlist or newsletter, we collect your email address (and, if you provide them, your first name and phone number) and send them to beehiiv, Inc., our email and waitlist provider, to manage your subscription and send you updates. When you create a Junoon account, we also add your first name and email address to this list (and your phone number only if you agreed to WhatsApp updates). You can unsubscribe at any time using the link in any email you receive from us."
    },
    {
      "type": "p",
      "text": "If you send us a message through our contact form, your name, email address, and message are sent as an email to admin@junoonwellness.com through our email-sending service. We use this only to respond to you."
    },
    {
      "type": "p",
      "text": "Your choices: You can control or delete cookies at any time through your browser settings. If the Meta Pixel is active, you can also manage how Meta uses information about you for ads through Meta's Ad Preferences settings. Every email we send you includes an unsubscribe link."
    },
    {
      "type": "h2",
      "text": "4. How We Use Your Information"
    },
    {
      "type": "p",
      "text": "We use the information we collect for the following purposes, each of which has a lawful basis under applicable law:"
    },
    {
      "type": "table",
      "head": [
        "Purpose",
        "Lawful basis (GDPR)"
      ],
      "rows": [
        [
          "Creating and managing your account",
          "Performance of contract"
        ],
        [
          "Delivering the AI coaching service, your daily plan, and content recommendations",
          "Performance of contract"
        ],
        [
          "Personalising your practice plan based on your wellness profile and health data",
          "Performance of contract / Legitimate interests"
        ],
        [
          "Remembering what helps you and planning around your schedule (Sections 3.4 and 3.6)",
          "Performance of contract / Consent (calendar, Apple Health or Health Connect)"
        ],
        [
          "Keeping unsuitable practices out of your plan when you share a health condition (Section 3.5)",
          "Explicit consent"
        ],
        [
          "Turning your speech into text, and the nightly reflection (Section 3.7)",
          "Performance of contract"
        ],
        [
          "Processing subscription payments through Apple's App Store or Google Play",
          "Performance of contract"
        ],
        [
          "Sending service communications (password resets, account notices)",
          "Performance of contract / Legal obligation"
        ],
        [
          "Content moderation and safety (detecting harmful or abusive coach interactions)",
          "Legitimate interests"
        ],
        [
          "Responding to safety concerns, including showing crisis helplines",
          "Vital interests / Legitimate interests"
        ],
        [
          "Improving the App and fixing bugs",
          "Legitimate interests"
        ],
        [
          "Measuring which ads bring people to the App, only if you allow tracking (Section 3.8)",
          "Consent"
        ],
        [
          "Complying with legal obligations",
          "Legal obligation"
        ],
        [
          "Communicating with you about major policy changes",
          "Legal obligation / Legitimate interests"
        ]
      ]
    },
    {
      "type": "p",
      "text": "Members of the Junoon team (currently our founders and core team) can see your name, contact details, join date and the answers you gave when you joined, so we can support you, check how Junoon is working for you, and improve the app; you can ask us not to contact you at any time through the option when you join or by emailing admin@junoonwellness.com."
    },
    {
      "type": "p",
      "text": "We do not sell your personal information for money, and we never use your health information (including Apple Health or Health Connect data and the content of your coach conversations) for advertising or share it with advertising partners. We do use the Meta Pixel on our website, and a Meta tool in the App if you allow tracking, to measure our advertising, as described in Sections 3.8 and 3.9. Where the law gives you an opt-out or consent choice over that use, we will provide it."
    },
    {
      "type": "h2",
      "text": "5. Artificial Intelligence and Your Coach Conversations"
    },
    {
      "type": "p",
      "text": "The Junoon coach is powered by a large language model (LLM) provided by Anthropic, PBC. When you send a message to your coach, that message, along with relevant context from your wellness profile, your health summary and, if you allow it, your calendar for the next seven days (Section 3.6), is transmitted to Anthropic's API to generate a coaching response. The same goes for what you say or type in the nightly reflection (Section 3.7)."
    },
    {
      "type": "p",
      "text": "What this means for you:"
    },
    {
      "type": "ul",
      "items": [
        "Your coach messages are processed by Anthropic's infrastructure in the United States",
        "Anthropic acts as a data processor on our behalf, bound by a data processing agreement",
        "Anthropic's use of data sent via API is governed by their API usage policy, which prohibits using API data to train models without consent",
        "We do not send your email or account details to Anthropic with your messages, and we do not attach an account identifier. Your first name can appear in the conversation we send, for example in a line where the coach greets you by name, and anything you type goes as you typed it.",
        "You should not share sensitive personal information (financial details, government ID numbers, passwords) in coach messages",
        "Some decisions in the App, such as when to send a reminder and which practices are safe for you, are made by fixed rules rather than the AI model. The AI may choose from those practices and writes many of the words.",
        "If you or a message you send suggests someone may be at risk of harm, the App may show crisis helplines and set safety guidance instead of an AI-written reply.",
        "If a message in the chat or in your nightly reflection suggests you may be at risk of harm, we keep that message and a safety note, and a member of our team may be told so that someone can respond.",
        "Some of the coach's lines are spoken aloud. The sound is made by an outside text-to-speech service. We send it only the words of the line to be spoken, not your messages."
      ]
    },
    {
      "type": "p",
      "text": "Anthropic's privacy policy is available at: https://www.anthropic.com/privacy"
    },
    {
      "type": "h2",
      "text": "6. How We Share Your Information"
    },
    {
      "type": "p",
      "text": "We share personal information only in the following circumstances:"
    },
    {
      "type": "p",
      "text": "Service providers (data processors): We use Supabase, Inc. as our database and authentication provider. Supabase stores your account data, wellness profile, coach conversation history, and practice activity on our behalf. Supabase acts as a data processor bound by a Data Processing Agreement. For more information: https://supabase.com/privacy"
    },
    {
      "type": "p",
      "text": "Apple, Inc.: If you use Sign in with Apple or make purchases through the App Store, Apple processes your identity and payment information pursuant to Apple's own Privacy Policy."
    },
    {
      "type": "p",
      "text": "Google LLC: If you use Sign in with Google or make purchases through Google Play, Google processes your identity and payment information pursuant to Google's own Privacy Policy. When you buy through Google Play, we give Google a random ID for your Junoon account so that the purchase can be matched to you. On Android, we also use Google's Firebase Cloud Messaging to deliver notifications; the App gets a notification token from Google when it opens."
    },
    {
      "type": "p",
      "text": "Email and waitlist provider (beehiiv): If you join our waitlist, subscribe to updates through our website, or create a Junoon account, we collect your email address and process it using beehiiv, Inc. to manage our waitlist and send newsletters and product updates. beehiiv acts as a data processor on our behalf. You can unsubscribe at any time using the link in any email. For more information: https://www.beehiiv.com/privacy"
    },
    {
      "type": "p",
      "text": "AI provider (Anthropic, PBC): receives your coach messages and the context described in Section 5, including your health summary and, if you allow it, your calendar for the next seven days, to write the coach's replies. Anthropic acts as a data processor on our behalf."
    },
    {
      "type": "p",
      "text": "Text-to-speech service: receives the words of the coach's spoken lines so it can turn them into sound (Section 5)."
    },
    {
      "type": "p",
      "text": "Meta Platforms, Inc.: receives website-visit information from the Meta Pixel (Section 3.9) and, only if you tap Allow when the App asks about tracking, app events and your advertising ID (Section 3.8)."
    },
    {
      "type": "p",
      "text": "Legal requirements: We may disclose personal information if required to do so by law, court order, or governmental authority, or if we believe in good faith that such disclosure is necessary to protect the rights, property, or safety of Junoon, our users, or the public."
    },
    {
      "type": "p",
      "text": "Business transfers: If Junoon is involved in a merger, acquisition, or sale of assets, your personal information may be transferred as part of that transaction. We will notify you via prominent notice in the App or by email before your personal information is transferred and becomes subject to a different Privacy Policy."
    },
    {
      "type": "p",
      "text": "We do not sell your personal information for money. We do share limited information with Meta Platforms, Inc. for advertising measurement, as described in Sections 3.8 and 3.9. This never includes your health data, your calendar, the content of your coach conversations or your reflection notes. If our sharing practices change in any other way, we will update this Policy and notify you in advance."
    },
    {
      "type": "h2",
      "text": "7. Data Retention"
    },
    {
      "type": "p",
      "text": "We keep personal information only for as long as necessary for the purposes described in this Policy. The actual period depends on the type of information, the purpose for which it was collected, and our legal, security, and operational obligations."
    },
    {
      "type": "ul",
      "items": [
        "Account data, coach conversation history, and practice activity: kept while your account is active, then deleted or anonymised after your account is closed, unless we need to retain it longer to meet legal obligations, resolve disputes, or enforce our agreements.",
        "What the coach remembers (Section 3.4): kept while your account is active. When you delete it on the \"What Junoon knows\" page or ask the coach to forget it, the coach stops using it. We keep a private record of it, used only so it is not learned again, until you delete your account.",
        "Safety flags (Section 3.5): kept while your account is active so your practice stays safe. When you delete one, it stops being used. \"Going gentle\" notes end on their own after a few days.",
        "Notes the coach writes about each day that has ended (Section 3.4): kept while your account is active and deleted with your account. The coach reads only the most recent few.",
        "Calendar information (Section 3.6): not kept. It is used to answer you and then it is gone.",
        "Nightly reflection notes (Section 3.7): the coach uses them for up to 14 days (notes about tomorrow for 2 days). The notes you sent stay with your account until you delete your account; you can delete tonight's from the reflection screen. The written words of the conversation also stay with your account until you delete your account. We never keep your voice. A message kept for safety is described in Section 5.",
        "Talk-to-type technical notes (Section 3.7): kept while your account is active. They hold no audio and no words.",
        "Health data summaries (Sections 3.3 and 3.3a): daily summaries are kept while your account is active and deleted when you delete your account.",
        "Server logs: kept for a limited period for security and debugging, then deleted or anonymised.",
        "Backups: residual copies in backups are removed on our routine backup-rotation cycle."
      ]
    },
    {
      "type": "p",
      "text": "When you delete your account, we will delete or anonymise your personal information from our active systems without undue delay, subject to legal retention obligations."
    },
    {
      "type": "h2",
      "text": "8. Data Security"
    },
    {
      "type": "p",
      "text": "We implement appropriate technical and organisational measures to protect your personal information against unauthorised access, alteration, disclosure, or destruction, including:"
    },
    {
      "type": "ul",
      "items": [
        "All data transmitted between the App and our servers is encrypted using TLS",
        "Passwords are hashed using industry-standard cryptographic methods; we cannot retrieve your plaintext password",
        "Authentication tokens are stored securely on-device",
        "Access to production databases is restricted to authorised personnel only"
      ]
    },
    {
      "type": "p",
      "text": "No method of transmission over the internet or electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your personal information, we cannot guarantee absolute security. In the event of a data breach that affects your personal information, we will notify you in accordance with applicable law."
    },
    {
      "type": "h2",
      "text": "9. Your Rights"
    },
    {
      "type": "p",
      "text": "Depending on where you live, you have certain rights regarding your personal information."
    },
    {
      "type": "h3",
      "text": "9.1 All Users"
    },
    {
      "type": "p",
      "text": "Regardless of where you live, you have the following rights with respect to your personal information, which you can exercise within the App or by contacting us at admin@junoonwellness.com:"
    },
    {
      "type": "ul",
      "items": [
        "Access: Request a copy of the personal information we hold about you, and review your account and wellness profile at any time in the App.",
        "Correction: Update or correct inaccurate or incomplete information, including your name, timezone, and wellness profile, through your account settings or by contacting us.",
        "Deletion: Delete your account and associated personal information at any time in the App or without it, as described in Section 10.",
        "Withdraw consent: Where processing is based on your consent, withdraw it at any time, for example by revoking Apple Health, Health Connect, calendar or tracking access in your device settings or turning off push notifications, without affecting the lawfulness of processing before withdrawal.",
        "Object or restrict: Ask us to stop or limit certain processing of your information by contacting us.",
        "Complaint: Raise a concern about how we handle your information by contacting us; you may also have the right to complain to your local data protection or consumer protection authority."
      ]
    },
    {
      "type": "h3",
      "text": "9.2 European Economic Area, United Kingdom, and Switzerland (GDPR)"
    },
    {
      "type": "p",
      "text": "If you are located in the EEA, UK, or Switzerland, you have additional rights under the General Data Protection Regulation (EU) 2016/679 and equivalent UK and Swiss law:"
    },
    {
      "type": "ul",
      "items": [
        "Right of access (Article 15): obtain confirmation of whether we process your personal data and a copy of that data.",
        "Right to rectification (Article 16): have inaccurate personal data corrected and incomplete data completed.",
        "Right to erasure (Article 17): have your personal data deleted in the circumstances provided by law (the \"right to be forgotten\").",
        "Right to restriction of processing (Article 18): have the processing of your personal data restricted in certain circumstances.",
        "Right to data portability (Article 20): receive the personal data you provided to us in a structured, commonly used, machine-readable format and have it transmitted to another controller where technically feasible.",
        "Right to object (Article 21): object to processing carried out on the basis of our legitimate interests.",
        "Rights regarding automated decision-making (Article 22): not be subject to a decision based solely on automated processing that produces legal or similarly significant effects concerning you.",
        "Right to withdraw consent (Article 7(3)): withdraw any consent you have given, at any time.",
        "Right to lodge a complaint (Article 77): lodge a complaint with your local supervisory authority."
      ]
    },
    {
      "type": "p",
      "text": "We rely on a lawful basis for each processing activity as described in Section 4. The legal basis for transferring personal information from the EEA to the United States is Standard Contractual Clauses."
    },
    {
      "type": "h3",
      "text": "9.3 California Residents (CCPA/CPRA)"
    },
    {
      "type": "p",
      "text": "California residents have the following rights under the CCPA as amended by the CPRA:"
    },
    {
      "type": "ul",
      "items": [
        "Right to know and access (Cal. Civ. Code §§ 1798.100, 1798.110, 1798.115): request that we disclose the categories and specific pieces of personal information we have collected about you, the sources, the business or commercial purposes for collecting it, and the categories of third parties with whom we share it.",
        "Right to delete (Cal. Civ. Code § 1798.105): request deletion of personal information we collected from you, subject to certain exceptions.",
        "Right to correct (Cal. Civ. Code § 1798.106): request that we correct inaccurate personal information we maintain about you.",
        "Right to opt out of sale or sharing (Cal. Civ. Code § 1798.120): we do not sell your personal information for money. We share limited information with Meta to measure our advertising: website visits through the Meta Pixel and, only if you tap Allow when the App asks about tracking on iPhone, app events and your advertising ID. California law may treat that as \"sharing\" for cross-context behavioral advertising. You can opt out by choosing Ask App Not to Track, or by turning off tracking in iOS Settings, Privacy and Security, Tracking, and by blocking cookies in your browser. You can also write to admin@junoonwellness.com and we will honor your request.",
        "Right to limit use of sensitive personal information (Cal. Civ. Code § 1798.121): direct us to limit the use of your sensitive personal information to what is necessary to provide the Services. We use your health and fitness data only to deliver and personalise your coaching, and not for any other purpose.",
        "Right to non-discrimination (Cal. Civ. Code § 1798.125): we will not discriminate against you for exercising any of your CCPA rights."
      ]
    },
    {
      "type": "p",
      "text": "Categories of personal information collected under CCPA: Identifiers (name, email, phone, and your device advertising ID only if you allow tracking); personal information (account data, wellness profile); commercial information (your subscription plan and status); sensitive personal information (health and fitness data with your consent); internet/electronic network activity (app usage data); inferences drawn to create a wellness profile."
    },
    {
      "type": "p",
      "text": "To exercise any of these rights, contact us at admin@junoonwellness.com or use the in-app account tools. Because Junoon operates exclusively online and interacts with you directly through the App, email and our in-app tools are the designated methods for submitting requests; we do not maintain a toll-free telephone number. We will respond within 45 days (extendable by an additional 45 days where necessary)."
    },
    {
      "type": "p",
      "text": "To make a request, we may need to verify your identity. We will not require you to create an account solely to exercise your rights."
    },
    {
      "type": "p",
      "text": "Authorised agents may submit requests on your behalf with proof of authorisation."
    },
    {
      "type": "h2",
      "id": "delete-account",
      "text": "10. Account Deletion"
    },
    {
      "type": "p",
      "text": "You may request deletion of your Junoon account and associated personal information at any time. To delete your account:"
    },
    {
      "type": "ul",
      "items": [
        "On iPhone: Settings > Account > Delete Account",
        "On Android: Settings > Delete account, at the bottom",
        "On the web: Account > Delete account",
        "Without the app: email admin@junoonwellness.com from the address on your account, with the subject Delete my account."
      ]
    },
    {
      "type": "p",
      "text": "When you delete your account we delete your profile, your coach conversation, what the coach remembers, your reflection notes and reflection conversations, your Apple Health or Health Connect summaries and your practice activity. A few technical records are kept without your name or email (for example, video playback attempts, subscription attempts, the app store's subscription notices, a bare record of a paid subscription (see the next paragraph), coach usage counts, moments when the coach had no suitable practice to suggest, practice milestones and one-time internal safety copies of scores and saved items). Some of these still carry a random internal ID or the app store's purchase reference, and we no longer hold an account that ID belongs to."
    },
    {
      "type": "p",
      "text": "If you had a paid subscription, we keep a bare record of it after you delete your account: the plan, the app store's purchase reference, whether it was a test or live purchase, the start and end dates, and its status. It is marked \"account deleted\" and holds no name, email or account ID. We keep it so our subscription numbers stay correct and so the app store's later notices about that purchase, such as a renewal or an end date, can be recorded. The app store can still connect its purchase reference to your Apple ID or Google account, and if you later create a new Junoon account with the same Apple ID, we may match that record to your new account. Deleting your account does not cancel your subscription; you cancel that in your Apple ID settings or, if you subscribed through Google Play, in Google Play > Subscriptions."
    },
    {
      "type": "p",
      "text": "We will process deletion requests without undue delay and within the timeframes required by applicable law. Residual copies may persist in backups until they are removed on our routine backup-rotation cycle, and we may retain information required by law (such as transaction records) for the period required by applicable regulation."
    },
    {
      "type": "p",
      "text": "If you are on our email list, your name and email stay on it until you unsubscribe; deleting your account does not remove them yet."
    },
    {
      "type": "h2",
      "text": "11. International Data Transfers"
    },
    {
      "type": "p",
      "text": "Junoon is based in the United States. If you access the App from outside the United States, your personal information will be transferred to and processed in the United States, where data protection laws may differ from those in your country."
    },
    {
      "type": "p",
      "text": "For transfers from the EEA, UK, or Switzerland, we rely on Standard Contractual Clauses as the appropriate transfer mechanism."
    },
    {
      "type": "p",
      "text": "By using the App, you acknowledge and agree to the transfer of your information to the United States as described in this Privacy Policy."
    },
    {
      "type": "h2",
      "text": "12. Third-Party Links and Services"
    },
    {
      "type": "p",
      "text": "The App may contain links to third-party websites or services (such as teacher profiles or referenced articles). This Privacy Policy does not apply to those third-party services. We encourage you to review the privacy policies of any third-party services you access through the App."
    },
    {
      "type": "h2",
      "text": "13. Push Notifications"
    },
    {
      "type": "p",
      "text": "If you grant permission, we may send push notifications to your device for reminders, plan updates, and coaching prompts. You may opt out of push notifications at any time in your device's notification settings for Junoon (on iPhone, Settings > Notifications > Junoon)."
    },
    {
      "type": "h2",
      "text": "14. Age Limit and Children's Privacy"
    },
    {
      "type": "p",
      "text": "You must be 18 or older to use Junoon. The App asks for your age when you set up your account. If you enter an age under 18, the App stops the sign-up and deletes the account, and we keep no personal details. If we learn that an account belongs to someone under 18, we delete it."
    },
    {
      "type": "p",
      "text": "We do not knowingly collect personal information from anyone under 18. If you are a parent or guardian and believe your child has an account or has given us information, please contact us at admin@junoonwellness.com and we will delete it promptly."
    },
    {
      "type": "h2",
      "text": "15. Medical and Health Disclaimer"
    },
    {
      "type": "callout",
      "paras": [
        "Junoon is a wellness and lifestyle application. It is not a medical device, is not intended to diagnose, treat, cure, or prevent any disease or medical condition, and does not constitute medical advice. The AI coaching content is for general informational and wellness purposes only.",
        "The health data we read from Apple Health or Health Connect is used to personalise wellness recommendations - not to make medical assessments. Nothing in the App should be construed as a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.",
        "If you have a serious medical condition, physical limitation, or are pregnant or postpartum, consult a qualified healthcare professional before beginning any exercise or wellness programme. The coach will never advise on medication or a medical decision, and will always defer to your doctor."
      ]
    },
    {
      "type": "h2",
      "text": "16. Changes to This Privacy Policy"
    },
    {
      "type": "p",
      "text": "We may update this Privacy Policy from time to time. When we make a material change, we will put a short, dated \"What changed\" note at the top of this page, update the \"Last updated\" date, and email the members who have an account. We do this when the change is published, and before it takes effect where we can. Where the law requires a longer notice period, we will give it. We may also tell you in the App."
    },
    {
      "type": "p",
      "text": "If you do not agree with a change, you can delete your account at any time (Section 10). Your continued use of the App after a revised Policy is published means you accept the changes."
    },
    {
      "type": "h2",
      "text": "17. Contact Us"
    },
    {
      "type": "p",
      "text": "For privacy-related questions, requests, or complaints:"
    },
    {
      "type": "p",
      "text": "Email: admin@junoonwellness.com"
    },
    {
      "type": "p",
      "text": "Mailing address: 611 South Dupont Highway, Suite 102, Dover, Delaware"
    },
    {
      "type": "p",
      "text": "We will respond to all privacy-related inquiries within 30 days."
    }
  ]
};
