export const getDummyResponse = (query, language = 'en') => {
  const lowerQuery = query.toLowerCase();

  // Labour Law
  if (lowerQuery.includes('employer') || lowerQuery.includes('fired') || lowerQuery.includes('termination') || lowerQuery.includes('labour') || lowerQuery.includes('job') || lowerQuery.includes('salary') || lowerQuery.includes('wage')) {
    return {
      answer: language === 'bn' 
        ? "শ্রম আইন ২০০৬ এর ধারা ২৬ অনুযায়ী, নিয়োগকর্তাকে অবশ্যই ১২০ দিনের নোটিস দিতে হবে বা তার বদলে বেতন পরিশোধ করতে হবে। আপনি অবশিষ্ট বেতন, অর্জিত ছুটি এবং প্রতি বছরের সেবার জন্য ৩০ দিনের গ্রাচুইটি পাওয়ার অধিকারী।"
        : "Under Labour Act 2006, Section 26, the employer must give 120 days notice or pay wages in lieu. You are entitled to unpaid wages, earned leave, and gratuity of 30 days per year of service under Section 27.",
      citations: [
        { act: "Labour Act 2006", section: "Section 26", excerpt: "An employer shall not terminate the employment of a worker unless the worker is given a notice of not less than 120 days..." },
        { act: "Labour Act 2006", section: "Section 27", excerpt: "Every worker who has completed one year of continuous service shall be entitled to gratuity..." }
      ],
      pathway: language === 'bn'
        ? "৩০ দিনের মধ্যে শ্রম আদালতে অভিযোগ দায়ের করুন। প্রাথমিক দায়েরের জন্য আইনজীবীর প্রয়োজন নেই।"
        : "File complaint at Labour Court within 30 days. No lawyer required for initial filing.",
      legalAid: [
        { name: "BLAST", phone: "02-9556733", website: "www.blast.org.bd" },
        { name: "Department of Labour", phone: "02-9576455", website: "www.dol.gov.bd" },
        { name: "Bangladesh Bar Council", phone: "02-9559987", website: "www.bangladeshbarcouncil.org" }
      ],
      domain: "labour",
      confidence: 0.94,
      summary: null,
      redFlags: []
    };
  }

  // Family Law
  if (lowerQuery.includes('divorce') || lowerQuery.includes('husband') || lowerQuery.includes('wife') || lowerQuery.includes('marriage') || lowerQuery.includes('dower') || lowerQuery.includes('mahar') || lowerQuery.includes('family')) {
    return {
      answer: language === 'bn'
        ? "মুসলিম পারিবারিক আইন অধ্যাদেশ ১৯৬১ এর ধারা ৭ অনুযায়ী, স্বামী তালাক প্রদান করতে পারেন কিন্তু স্ত্রীকে অবশ্যই নোটিস দিতে হবে। স্ত্রীর অধিকার: মোহরানা (দেন মোহর), খোরপোশ এবং সন্তানের ভরণপোষণ।"
        : "Under Muslim Family Laws Ordinance 1961, Section 7, a husband can give talaq but must notify the wife. Wife's rights include: dower (mahr), maintenance during iddat, and child maintenance.",
      citations: [
        { act: "Muslim Family Laws Ordinance 1961", section: "Section 7", excerpt: "Any man who wishes to divorce his wife shall, as soon as may be after the pronouncement of talaq... give the Union Council notice..." },
        { act: "Muslim Family Laws Ordinance 1961", section: "Section 9", excerpt: "Where any husband has failed to pay maintenance to his wife... the wife may apply to the Chairman..." }
      ],
      pathway: language === 'bn'
        ? "ইউনিয়ন পরিষদ চেয়ারম্যানের কাছে নোটিস পাঠান। আপনার মোহরানা ও খোরপোশের জন্য পারিবারিক আদালতে মামলা করতে পারেন।"
        : "Send notice to Union Parishad Chairman. You can file in Family Court for dower and maintenance claims.",
      legalAid: [
        { name: "BNWLA", phone: "01711-903030", website: "www.bnwla.org" },
        { name: "BLAST", phone: "02-9556733", website: "www.blast.org.bd" }
      ],
      domain: "family",
      confidence: 0.91,
      summary: null,
      redFlags: []
    };
  }

  // Criminal Law
  if (lowerQuery.includes('police') || lowerQuery.includes('arrest') || lowerQuery.includes('crime') || lowerQuery.includes('criminal') || lowerQuery.includes('theft') || lowerQuery.includes('assault') || lowerQuery.includes('fraud')) {
    return {
      answer: language === 'bn'
        ? "দণ্ডবিধি ১৮৬০ এর ধারা ৪৬ অনুযায়ী, গ্রেপ্তারের সময় আপনার অধিকার: গ্রেপ্তারের কারণ জানা, আইনজীবীর সাথে কথা বলা, এবং ২৪ ঘন্টার মধ্যে ম্যাজিস্ট্রেটের সামনে হাজির হওয়া।"
        : "Under Penal Code 1860, Section 46, upon arrest you have rights to: know the reason for arrest, consult a lawyer, and be produced before a Magistrate within 24 hours.",
      citations: [
        { act: "Penal Code 1860", section: "Section 46", excerpt: "Arrest how made. In making an arrest the police officer shall actually touch or confine the body of the person to be arrested..." },
        { act: "Constitution of Bangladesh", section: "Article 33", excerpt: "No person who is arrested shall be detained in custody without being informed... of the grounds for such arrest..." }
      ],
      pathway: language === 'bn'
        ? "নিকটতম থানায় জিডি করুন বা সরাসরি ম্যাজিস্ট্রেটের আদালতে অভিযোগ দায়ের করুন।"
        : "File a GD at the nearest police station or directly file a complaint in the Magistrate's court.",
      legalAid: [
        { name: "Legal Aid Services Trust", phone: "02-9556733", website: "www.blast.org.bd" },
        { name: "Dhaka District Court", phone: "02-9517921", website: "" }
      ],
      domain: "criminal",
      confidence: 0.89,
      summary: null,
      redFlags: []
    };
  }

  // Digital Security
  if (lowerQuery.includes('facebook') || lowerQuery.includes('social media') || lowerQuery.includes('cyber') || lowerQuery.includes('digital') || lowerQuery.includes('online') || lowerQuery.includes('defamation') || lowerQuery.includes('hacking')) {
    return {
      answer: language === 'bn'
        ? "ডিজিটাল নিরাপত্তা আইন ২০১৮ এর ধারা ২৫-২৯ অনুযায়ী, সাইবার বুলিং, ডিজিটাল প্রতারণা এবং অপবাদ ছড়ানো শাস্তিযোগ্য অপরাধ। শাস্তি: ২-১০ বছর কারাদণ্ড এবং/বা জরিমানা।"
        : "Under Digital Security Act 2018, Sections 25-29, cyberbullying, digital fraud, and defamation are punishable offenses. Penalty: 2-10 years imprisonment and/or fines.",
      citations: [
        { act: "Digital Security Act 2018", section: "Section 25", excerpt: "If any person using a digital device... publishes or propagates any information that is offensive or threatens..." },
        { act: "Digital Security Act 2018", section: "Section 29", excerpt: "If any person commits fraud using a digital device... shall be punished with imprisonment..." }
      ],
      pathway: language === 'bn'
        ? "সাইবার ট্রাইব্যুনালে অভিযোগ দায়ের করুন। প্রমাণ সংরক্ষণ করুন (screenshot, URL, timestamp)।"
        : "File complaint at Cyber Tribunal. Preserve evidence (screenshots, URLs, timestamps).",
      legalAid: [
        { name: "Cyber Tribunal Dhaka", phone: "02-9561234", website: "" },
        { name: "Bangladesh Bar Council", phone: "02-9559987", website: "www.bangladeshbarcouncil.org" }
      ],
      domain: "digital",
      confidence: 0.87,
      summary: null,
      redFlags: []
    };
  }

  // Consumer Rights
  if (lowerQuery.includes('consumer') || lowerQuery.includes('product') || lowerQuery.includes('service') || lowerQuery.includes('refund') || lowerQuery.includes('defective') || lowerQuery.includes('shop')) {
    return {
      answer: language === 'bn'
        ? "ভোক্তা অধিকার সংরক্ষণ আইন ২০০৯ অনুযায়ী, ভোক্তার অধিকার: নিরাপদ পণ্য, সঠিক তথ্য, প্রতারণামুক্ত বিপণন এবং ক্ষতিপূরণের অধিকার।"
        : "Under Consumer Rights Protection Act 2009, consumer rights include: safe products, accurate information, fraud-free marketing, and compensation for damages.",
      citations: [
        { act: "Consumer Rights Protection Act 2009", section: "Section 8", excerpt: "No person shall sell or offer to sell any goods which are hazardous to life and safety..." },
        { act: "Consumer Rights Protection Act 2009", section: "Section 15", excerpt: "Any consumer who has been aggrieved by any act of violation... may file a complaint..." }
      ],
      pathway: language === 'bn'
        ? "জাতীয় ভোক্তা অধিকার সংরক্ষণ অধিদপ্তরে (DNCRP) অভিযোগ করুন - হটলাইন ১৬১২৩।"
        : "File complaint with DNCRP - Hotline 16123.",
      legalAid: [
        { name: "DNCRP Hotline", phone: "16123", website: "www.dncrp.gov.bd" }
      ],
      domain: "consumer",
      confidence: 0.85,
      summary: null,
      redFlags: []
    };
  }

  // Contract Law
  if (lowerQuery.includes('contract') || lowerQuery.includes('agreement') || lowerQuery.includes('breach') || lowerQuery.includes('deed') || lowerQuery.includes('bond') || lowerQuery.includes('lease')) {
    return {
      answer: language === 'bn'
        ? "চুক্তি আইন ১৮৭২ অনুযায়ী, একটি বৈধ চুক্তির জন্য প্রয়োজন: প্রস্তাব, গ্রহণযোগ্যতা, বিবেচনা, পক্ষদের যোগ্যতা, এবং বৈধ উদ্দেশ্য। চুক্তি ভঙ্গের ক্ষেত্রে ক্ষতিপূরণের অধিকার রয়েছে।"
        : "Under Contract Act 1872, a valid contract requires: offer, acceptance, consideration, competent parties, and lawful object. Breach entitles the aggrieved party to damages.",
      citations: [
        { act: "Contract Act 1872", section: "Section 10", excerpt: "All agreements are contracts if they are made by the free consent of parties..." },
        { act: "Contract Act 1872", section: "Section 73", excerpt: "When a contract has been broken, the party who suffers by such breach is entitled to receive... compensation..." }
      ],
      pathway: language === 'bn'
        ? "সিভিল আদালতে মামলা করুন। চুক্তির কপি এবং প্রমাণ সংরক্ষণ করুন।"
        : "File suit in Civil Court. Preserve contract copy and evidence.",
      legalAid: [
        { name: "Bangladesh Bar Council", phone: "02-9559987", website: "www.bangladeshbarcouncil.org" },
        { name: "BLAST", phone: "02-9556733", website: "www.blast.org.bd" }
      ],
      domain: "contract",
      confidence: 0.88,
      summary: null,
      redFlags: []
    };
  }

  // Constitution / General
  return {
    answer: language === 'bn'
      ? "বাংলাদেশের সংবিধানের অনুচ্ছেদ ৩২-৩৫ অনুযায়ী, আপনার মৌলিক অধিকার রক্ষিত: জীবন ও ব্যক্তি স্বাধীনতা, আইনের আশ্রয়, এবং ন্যায়বিচারের অধিকার। আপনার প্রশ্নের জন্য আরও বিশদ তথ্যের জন্য অনুগ্রহ করে আরও বিস্তারিত বলুন।"
      : "Under Constitution of Bangladesh, Articles 32-35, your fundamental rights are protected: right to life and personal liberty, protection of law, and right to fair trial. Please provide more details for a specific legal answer.",
    citations: [
      { act: "Constitution of Bangladesh", section: "Article 32", excerpt: "No person shall be deprived of life or personal liberty save in accordance with law..." },
      { act: "Constitution of Bangladesh", section: "Article 35", excerpt: "No person shall be subjected to torture or cruel, inhuman, or degrading punishment or treatment..." }
    ],
    pathway: language === 'bn'
      ? "বিস্তারিত পরামর্শের জন্য নিকটস্থ আইনজীবী বা লিগ্যাল এইড সংস্থার সাথে যোগাযোগ করুন।"
      : "Contact a nearby lawyer or legal aid organization for detailed consultation.",
    legalAid: [
      { name: "BLAST", phone: "02-9556733", website: "www.blast.org.bd" },
      { name: "Bangladesh Bar Council", phone: "02-9559987", website: "www.bangladeshbarcouncil.org" }
    ],
    domain: "general",
    confidence: 0.72,
    summary: null,
    redFlags: []
  };
};

export const dummyChatHistory = [
  { id: 1, title: "Labour termination rights", timestamp: "2026-06-05T10:30:00" },
  { id: 2, title: "Divorce procedure in Bangladesh", timestamp: "2026-06-04T14:20:00" },
  { id: 3, title: "Consumer complaint process", timestamp: "2026-06-03T09:15:00" },
];
