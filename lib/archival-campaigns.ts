import type { Campaign } from "./timeline-data"
import type { SuppliedResearch } from "./campaign-research"

export const ARCHIVAL_CAMPAIGNS: Campaign[] = [
  {
    "id": "ford-speaks",
    "periodId": "1910s",
    "brand": "Ford",
    "date": "1910",
    "market": "U.S.",
    "slogan": "When Ford Speaks, the World Listens",
    "positioning": "Value through price and ease of operation",
    "analysis": "The headline personifies Ford as a speaker the whole world heeds. That sweeping claim draws readers into copy that gives them concrete specifications to consider.",
    "background": "The Henry Ford dates this Model T advertisement to November 23, 1910. The museum places it in a period when automobile ads often emphasized reliability, ease of operation, and value.",
    "imagery": "The black-and-white print layout sets the model names and prices in oversized type above smaller columns of explanatory copy.",
    "targetAudience": "Readers weighing the price of a car and whether it would be practical to operate.",
    "strategy": "Ford makes the purchase feel more approachable by putting the price and ease of use at the center of the pitch.",
    "artifact": {
      "label": "The Henry Ford, original 1910 advertisement",
      "url": "https://www.thehenryford.org/collections/explore/artifact/367729"
    },
    "secondary": {
      "label": "Eli, Hausman, and Rhode, The Model T (2025)",
      "url": "https://doi.org/10.1017/S0022050725000014"
    }
  },
  {
    "id": "toyota-love",
    "periodId": "1990s",
    "brand": "Toyota",
    "date": "1991",
    "market": "U.S.",
    "slogan": "I Love What You Do for Me",
    "positioning": "A national brand promise in a local sales ad",
    "analysis": "The use of “I” lets the brand speak in the customer’s voice. “For me” leaves room for buyers to imagine the kind of help or value that matters to them.",
    "background": "The June 27–July 3, 1991 issue carries a Hawaii dealership promotion timed to the July Fourth holiday. It preserves one local use of Toyota’s national slogan.",
    "imagery": "Employee portraits flank boxed listings for used vehicles. The Toyota emblem and slogan sit below the grid.",
    "targetAudience": "Local shoppers comparing used vehicles and looking for a dealership they can visit during the promotion.",
    "strategy": "The dealer combines short-term sale prices with a recognizable national slogan. Because the listings include several makes, the promise of customer satisfaction can apply to the dealership as well as to Toyota vehicles.",
    "artifact": {
      "label": "Kaimuki Toyota’s original ad, June 27–July 3, 1991",
      "url": "https://media-cdn.dvidshub.net/pubs/pdf_20989.pdf#page=22"
    }
  },
  {
    "id": "bmw-z3",
    "periodId": "1990s",
    "brand": "BMW",
    "date": "1995–96",
    "market": "U.S.",
    "slogan": "James Bond’s BMW",
    "positioning": "A roadster introduced through a film and a catalog tie-in",
    "analysis": "Calling it “James Bond’s BMW” borrows the character’s identity and implies that the buyer can share part of his experience. The catalog also distinguishes the purchasable car from its film counterpart by playing with the idea of Bond’s gadgets.",
    "background": "BMW built the Z3 in Spartanburg, South Carolina. GoldenEye gave the roadster its public debut in 1995, ahead of its spring 1996 retail launch.",
    "imagery": "The catalog ad presents the roadster alongside copy that identifies it with the film and describes the limited-edition offer.",
    "targetAudience": "Prospective premium roadster buyers, Bond fans, and shoppers browsing the Neiman Marcus Christmas catalog.",
    "strategy": "BMW used a film appearance to introduce the car and reinforced it through a limited-edition retail offer, dealer screenings, and related publicity.",
    "artifact": {
      "label": "1995 Neiman Marcus Z3 catalog ad, reproduced in the Harvard Business School case",
      "url": "https://07406587332620955088.googlegroups.com/attach/ed240149120e9333/Launching%20the%20BMW%20Z3%20Roadster.pdf?part=0.1&vt=AF4Y-qXrXV3PfFmTB6A5xQaKd5LQVotQyq2rBFTOYBx-07b2Q52bbtcyk0Nnu0s0nfijTGEUSr8kGg9-OKL5hvcFeLR0Xy4jnMH-luHb_f_YN-Fv2pyn1rs#page=16"
    },
    "secondary": {
      "label": "Harvard Business School, Launching the BMW Z3 Roadster",
      "url": "https://store.hbr.org/product/launching-the-bmw-z3-roadster/597002"
    },
    "sources": [
      {
        "label": "BMW North America, history of the Z3 launch",
        "url": "https://newsroom.bmwgroup.com/americas/bmw-na-50th-anniversary--50-stories-for-50-years--chapter-20-the-z3-roadster-phenomenon-freedom-and-fun-from-spartanburg/"
      }
    ]
  }
]

export const ARCHIVAL_RESEARCH: Record<string, SuppliedResearch> = {
  "ford-speaks": {
    "analysis": "The headline “When Ford Speaks, the World Listens” turns a company into a speaker and gives it an audience as large as “the World.” The balanced clauses make attention sound like an automatic response. Under that sweeping claim, the ad gets specific. It touts simple operation, light weight, and strong construction, while large type makes the prices easy to find. A reader can take in the confident headline and still judge the offer by practical details. Read beside the later “Universal Car” line, the ad shows Ford making two related claims. One asks readers to listen to a name that already sounds authoritative. The other asks them to imagine that the car could fit into their own lives.",
    "themes": "Affordability, ease of use, product credibility.",
    "background": "The Henry Ford dates this Model T advertisement to November 23, 1910. The museum places it in a period when automobile ads often emphasized reliability, ease of operation, and value.",
    "rhetoric": "The verbs “speaks” and “listens” personify both Ford and its audience. The short line moves from one named speaker to an entire world of listeners.",
    "imagery": "The black-and-white print layout sets the model names and prices in oversized type above smaller columns of explanatory copy.",
    "audience": "Readers weighing the price of a car and whether it would be practical to operate.",
    "strategy": "Ford makes the purchase feel more approachable by putting the price and ease of use at the center of the pitch.",
    "evidence": "",
    "significance": "The ad offers an earlier example of the practical appeal that Ford would later condense into “the Universal Car.”",
    "limitations": "The surviving print ad establishes what Ford wanted to communicate. It does not reveal how many readers saw it or whether it changed purchase decisions.",
    "artifact": {
      "label": "The Henry Ford, original 1910 advertisement",
      "url": "https://www.thehenryford.org/collections/explore/artifact/367729"
    },
    "scholarship": []
  },
  "toyota-love": {
    "analysis": "In Kaimuki Toyota’s 1991 newspaper ad, “I Love What You Do for Me” appears below a grid of used cars and prices. The line reads like something a satisfied customer might say. Its first-person voice makes the brand’s claim sound personal, even though the words come from the advertiser. Employee portraits bring that claim down to the scale of a local dealership. The display includes used vehicles from more than one make, so “what you do for me” can point to the help a buyer gets at the dealership as well as to a Toyota vehicle. The holiday promotion gives readers a specific occasion to act on a national slogan that leaves the promised benefit open.",
    "themes": "Customer satisfaction, personal service, local retail advertising.",
    "background": "The June 27–July 3, 1991 issue carries a Hawaii dealership promotion timed to the July Fourth holiday. It preserves one local use of Toyota’s national slogan.",
    "rhetoric": "The phrase “what you do” leaves the favor unstated. A shopper can fill in that blank with help comparing cars, advice from staff, or a price that fits a budget.",
    "imagery": "Employee portraits flank boxed listings for used vehicles. The Toyota emblem and slogan sit below the grid.",
    "audience": "Local shoppers comparing used vehicles and looking for a dealership they can visit during the promotion.",
    "strategy": "The dealer combines short-term sale prices with a recognizable national slogan. Because the listings include several makes, the promise of customer satisfaction can apply to the dealership as well as to Toyota vehicles.",
    "evidence": "",
    "significance": "This ad shows how dealers carried a national slogan into everyday retail advertising, alongside prices and neighborhood sales staff.",
    "limitations": "The newspaper page is one local execution. It does not show how consistently the slogan appeared across dealerships or how readers responded to the promotion.",
    "artifact": {
      "label": "Kaimuki Toyota’s original ad, June 27–July 3, 1991",
      "url": "https://media-cdn.dvidshub.net/pubs/pdf_20989.pdf#page=22"
    },
    "scholarship": []
  },
  "bmw-z3": {
    "analysis": "BMW introduced the Z3 to film audiences through GoldenEye in 1995, before its U.S. retail launch the following spring. The Neiman Marcus Christmas catalog extended the introduction with a limited-edition roadster tied to the film. The possessive in “James Bond’s BMW” identifies the car through a fictional owner. Readers who know Bond can supply the associations of stylish danger and adventure without a list of performance claims. As BMW recalls, the catalog version carried 007 details while leaving out the film car’s gadgets. That distinction helped turn a prop into something buyers could actually order. The catalog linked BMW’s promise of driving pleasure to the chance to own a recognizable piece of a story.",
    "themes": "Product placement, celebrity association, exclusivity, driving pleasure.",
    "background": "BMW built the Z3 in Spartanburg, South Carolina. GoldenEye gave the roadster its public debut in 1995, ahead of its spring 1996 retail launch.",
    "rhetoric": "The possessive gives the car a role in the story before the model name does. The catalog’s limited edition gives that borrowed identity a concrete retail form.",
    "imagery": "The catalog ad presents the roadster alongside copy that identifies it with the film and describes the limited-edition offer.",
    "audience": "Prospective premium roadster buyers, Bond fans, and shoppers browsing the Neiman Marcus Christmas catalog.",
    "strategy": "BMW used a film appearance to introduce the car and reinforced it through a limited-edition retail offer, dealer screenings, and related publicity.",
    "evidence": "",
    "significance": "The launch connects BMW’s performance identity with entertainment and offers an earlier example of the approach the company later took further with The Hire.",
    "limitations": "The case and BMW’s retrospective document several promotions running together. They cannot isolate the effect of the film placement, catalog ad, or dealer screenings on buyer response.",
    "artifact": {
      "label": "1995 Neiman Marcus Z3 catalog ad, reproduced in the Harvard Business School case",
      "url": "https://07406587332620955088.googlegroups.com/attach/ed240149120e9333/Launching%20the%20BMW%20Z3%20Roadster.pdf?part=0.1&vt=AF4Y-qXrXV3PfFmTB6A5xQaKd5LQVotQyq2rBFTOYBx-07b2Q52bbtcyk0Nnu0s0nfijTGEUSr8kGg9-OKL5hvcFeLR0Xy4jnMH-luHb_f_YN-Fv2pyn1rs#page=16"
    },
    "scholarship": []
  }
}

export const ARCHIVAL_SLOGANS = [
  {
    "id": "ford-speaks",
    "device": "Personification",
    "interpretation": "Ford as a voice of authority"
  },
  {
    "id": "toyota-love",
    "device": "First-person testimonial voice",
    "interpretation": "Customer satisfaction and personal service"
  },
  {
    "id": "bmw-z3",
    "device": "Character association",
    "interpretation": "Exclusivity and adventure"
  }
]
