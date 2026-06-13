export type ModuleId = 'phase1' | 'phase2' | 'phase3' | 'phase4';

export interface QuizOption {
  id: string;
  text: string;
  isCorrect: boolean;
  feedback: string;
}

export interface QuizScenario {
  id: string;
  scenario: string;
  question: string;
  options: QuizOption[];
}

export interface CourseModule {
  id: ModuleId;
  title: string;
  description: string;
  content: string;
  quizzes: QuizScenario[];
}

export const curriculum: CourseModule[] = [
  {
    id: 'phase1',
    title: 'পর্যায় ১: খারাপ অভ্যাস দূর করা',
    description: 'দক্ষতার বিভ্রম, হাইলাইট করার ত্রুটি এবং প্যাসিভ রিডিংয়ের বিপদ চিহ্নিত করা।',
    content: 'আপনি কি ভাবছেন যে আপনি যা পড়ছেন তা মনে থাকছে? আসলে তা নয়। আমরা কীভাবে নিজেদের বোকা বানাই তা শিখুন...',
    quizzes: [
      {
        id: 'q1-1',
        scenario: 'সারার দুই দিন পর পরীক্ষা এবং সে মাত্র বই পড়া শেষ করেছে।',
        question: 'তার এখন সবচেয়ে কার্যকর পদক্ষেপ কী হওয়া উচিত?',
        options: [
          {
            id: 'opt1',
            text: 'বইটি আবার প্রথম থেকে পড়া',
            isCorrect: false,
            feedback: 'এটি প্যাসিভ রিডিং। এটি আপনাকে মনে করার বিভ্রম দেয়, কিন্তু দীর্ঘস্থায়ী স্মৃতি তৈরি করে না।'
          },
          {
            id: 'opt2',
            text: 'গুরুত্বপূর্ণ লাইনগুলো হাইলাইট করা',
            isCorrect: false,
            feedback: 'হাইলাইট করা মস্তিষ্ককে সক্রিয়ভাবে কাজ করতে সাহায্য করে না। এটি একটি নিষ্ক্রিয় পদ্ধতি।'
          },
          {
            id: 'opt3',
            text: 'বই বন্ধ করে যা মনে আছে তা লিখে ফেলা (Brain-dump)',
            isCorrect: true,
            feedback: 'সঠিক! এটি আপনার স্মৃতি থেকে তথ্য পুনরুদ্ধার করতে সাহায্য করে, যা শেখার সবচেয়ে কার্যকর পদ্ধতি।'
          }
        ]
      }
    ]
  },
  {
    id: 'phase2',
    title: 'পর্যায় ২: জ্ঞানীয় ভিত্তি',
    description: 'কার্যকরী মেমরি (Working Memory) বনাম দীর্ঘমেয়াদী স্মৃতি (Long-term Memory) বোঝা এবং জ্ঞানীয় চাপ (Cognitive Load) পরিচালনা করা।',
    content: 'আমাদের মস্তিষ্ক কীভাবে তথ্য প্রক্রিয়া করে এবং কেন আমরা একই সাথে অনেক কিছু শিখতে পারি না তা জানুন...',
    quizzes: [
      {
        id: 'q2-1',
        scenario: 'রহিম একসাথে ৩টি ভিন্ন বিষয়ে পড়ার চেষ্টা করছে।',
        question: 'এর ফলে তার মস্তিষ্কে কী প্রভাব পড়বে?',
        options: [
          {
            id: 'opt1',
            text: 'সে দ্রুত শিখতে পারবে',
            isCorrect: false,
            feedback: 'ভুল। মাল্টিটাস্কিং মস্তিষ্কের জন্য ক্ষতিকর।'
          },
          {
            id: 'opt2',
            text: 'তার কগনিটিভ লোড (Cognitive Load) বেড়ে যাবে এবং সে কিছুই মনে রাখতে পারবে না',
            isCorrect: true,
            feedback: 'সঠিক! আমাদের ওয়ার্কিং মেমরি একসাথে খুব বেশি তথ্য ধারণ করতে পারে না।'
          }
        ]
      }
    ]
  },
  {
    id: 'phase3',
    title: 'পর্যায় ৩: এনকোডিং প্রক্রিয়া',
    description: 'কীভাবে তথ্য প্রক্রিয়া করতে হয় যাতে তা মনে থাকে (ব্রেন-ডাম্পিং, প্রি-স্টাডিং এবং ধারণার মধ্যে সম্পর্ক তৈরি করা)।',
    content: 'নতুন তথ্যের সাথে পুরনো তথ্যের সংযোগ স্থাপন কীভাবে শেখার প্রক্রিয়াকে ত্বরান্বিত করে তা আবিষ্কার করুন...',
    quizzes: []
  },
  {
    id: 'phase4',
    title: 'পর্যায় ৪: উন্নত মেটা-লার্নিং',
    description: 'মাইন্ড-ম্যাপিং, স্পেসড রিট্রিভাল প্র্যাকটিস (Spaced Retrieval Practice) এবং সেলফ-ইনকোয়ারি (Self-inquiry)।',
    content: 'আপনার নিজের শেখার প্রক্রিয়া নিয়ে চিন্তা করতে শিখুন এবং আরও কার্যকর পদ্ধতি প্রয়োগ করুন...',
    quizzes: []
  }
];
