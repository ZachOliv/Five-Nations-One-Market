import type { Campaign } from "./timeline-data"
import type { SuppliedResearch } from "./campaign-research"

const entries = [
  {
    "id": "ford-coupelet",
    "periodId": "1910s",
    "brand": "Ford",
    "date": "1914",
    "slogan": "Model T Sedans and Coupelets",
    "analysis": "Ford’s 1914 advertisement gives the sedan and coupelet their own place within the Model T line. Naming the body styles moves the reader from a general question about buying a Ford to a more specific choice about which Ford would suit them. That is a different kind of accessibility from the 1910 ad’s bold prices. It asks shoppers to picture a Ford that fits their preferences while keeping the familiar Model T name in view.",
    "background": "Ford’s October 1914 advertisement introduced readers to Model T sedans and coupelets. The museum notes that the coupelet was Ford’s first convertible coupe model.",
    "rhetoric": "Naming the body styles gives readers a reason to distinguish between cars built on the same Model T platform.",
    "imagery": "The black-and-white print ad presents the body styles as the focus of the offer.",
    "targetAudience": "Model T shoppers weighing different body styles.",
    "strategy": "The Model T was a recognizable product. Showing more body choices broadened the reasons a buyer might consider it.",
    "significance": "The ad complicates the idea that early Ford advertising relied on price alone. It also presented distinct choices within the Model T line.",
    "limitations": "A surviving announcement documents Ford’s offer, but it does not track how many customers chose either body style because of the advertisement.",
    "device": "Product naming",
    "interpretation": "Choice within the Model T line",
    "artifact": {
      "label": "The Henry Ford, 1914 original print advertisement",
      "url": "https://www.thehenryford.org/collections/explore/artifact/356204"
    }
  },
  {
    "id": "ford-model-a",
    "periodId": "1920s",
    "brand": "Ford",
    "date": "1927",
    "slogan": "First Pictures of the New Ford Car",
    "analysis": "“First Pictures of the New Ford Car” gives the Model A the tone of a news announcement. The headline offers readers an early look and makes the illustrations carry part of the argument: buyers can see that the new model deserves a fresh comparison. Alongside the earlier Model T’s “Universal Car” slogan, the ad shows how Ford used the recognition it had already earned to attract attention to a replacement.",
    "background": "The December 1, 1927 ad introduced readers to the Model A, which Ford offered for the 1928 model year.",
    "rhetoric": "“First pictures” borrows the language of news. It asks readers to look at what Ford has changed.",
    "imagery": "The print layout uses vehicle illustrations to introduce the new car.",
    "targetAudience": "Readers familiar with Ford and curious about the replacement for the Model T.",
    "strategy": "The launch used the strength of the Ford name to attract attention to a visibly different product.",
    "significance": "The announcement marks a change in the way the exhibit’s Ford ads present the product: from an established universal car to a new model worth examining.",
    "limitations": "The announcement shows how Ford presented the launch. It cannot tell us which features led readers to consider the car.",
    "device": "Reveal headline",
    "interpretation": "Curiosity about a replacement model",
    "artifact": {
      "label": "The Henry Ford, 1927 original print advertisement",
      "url": "https://www.thehenryford.org/collections/explore/artifact/523660"
    }
  },
  {
    "id": "ford-hydraulic",
    "periodId": "1930s",
    "brand": "Ford",
    "date": "1939",
    "slogan": "Ford V-8 Has Big Hydraulic Brakes!",
    "analysis": "Ford’s 1939 V-8 ad uses “big” and an exclamation point to make hydraulic brakes sound immediately important. It follows that broad claim with comparisons of drum diameter and brake lining area, giving readers specific details to weigh against other low-priced cars. Compared with the earlier promise of a “new thrill,” this V-8 ad makes the appeal more concrete by asking shoppers to pay attention to the equipment that helps the car stop.",
    "background": "The Henry Ford notes that Ford adopted hydraulic brakes for 1939, several years after some competitors.",
    "rhetoric": "The exclamation and the word “big” turn a technical feature into a memorable claim. The ad compares drum size and lining area with other low-priced cars.",
    "imagery": "The bold headline foregrounds the brakes, with comparative technical claims immediately below.",
    "targetAudience": "Drivers comparing the equipment offered on low-priced cars.",
    "strategy": "Ford presented the size of the new brakes as a way to distinguish its implementation of a technology already available from competitors.",
    "significance": "The ad adds engineering competition to the exhibit’s picture of 1930s Ford advertising, alongside the earlier V-8 launch’s appeal to driving excitement.",
    "limitations": "The dimensions printed in the ad are advertiser claims. They do not independently demonstrate stopping performance or customer response.",
    "device": "Technical comparison",
    "interpretation": "Braking as a reason to choose Ford",
    "artifact": {
      "label": "The Henry Ford, 1939 original print advertisement",
      "url": "https://www.thehenryford.org/collections/explore/artifact/366323?AssetId=THF104027"
    }
  },
  {
    "id": "ford-womans-place",
    "periodId": "1940s",
    "brand": "Ford",
    "date": "1949",
    "slogan": "Woman’s Place is in the Ford!",
    "analysis": "“Woman’s Place is in the Ford!” reworks a familiar saying by putting a woman in the driver’s seat. The copy ties that mobility to the recurring trips involved in caring for a family, giving the car a practical role in the household. Read alongside “There’s a Ford in Your Future,” the ad makes Ford’s broad postwar promise more specific and shows how closely its idea of freedom could coexist with restrictive expectations about women’s work.",
    "background": "The Henry Ford reads the ad in the context of women’s wartime employment and the postwar pressure to return to homemaking.",
    "rhetoric": "The headline plays on a familiar saying about women’s place. It puts a woman in the driver’s seat while the copy frames that mobility around family responsibilities.",
    "imagery": "The magazine layout pairs a prominent headline with copy about the car’s role in daily family life.",
    "targetAudience": "Women responsible for household travel and families making vehicle purchases.",
    "strategy": "Ford makes frequent household trips a reason to want its car and addresses the person expected to make those trips.",
    "significance": "The ad records a tension in postwar advertising: a car could expand a woman’s mobility while the campaign still invoked restrictive expectations about her work.",
    "limitations": "The advertisement shows the gender roles Ford chose to appeal to. It cannot establish how women interpreted those roles or how the ad influenced household decisions.",
    "device": "Reworked saying",
    "interpretation": "Mobility within postwar gender expectations",
    "artifact": {
      "label": "The Henry Ford, 1949 original print advertisement",
      "url": "https://www.thehenryford.org/collections/explore/artifact/138412"
    }
  },
  {
    "id": "toyota-corona",
    "periodId": "1964",
    "brand": "Toyota",
    "date": "1966",
    "slogan": "The No Problem Car!",
    "analysis": "The Lansing dealer’s “No Problem Car” line offers reassurance before the copy asks readers to compare the Corona’s craftsmanship and finish with European sedans. The side-view image, prominent growth claim, and invitation to test-drive give readers several reasons to stop and investigate. Price matters in this pitch, but the comparison also gives buyers permission to expect good workmanship from an affordable import.",
    "background": "The ad ran in the Michigan State News on October 5, 1966, inviting readers to test-drive the 1967 Corona in Lansing.",
    "rhetoric": "“The No Problem Car” promises reassurance without naming a specific problem. The command “compare” then asks readers to assess workmanship and finish for themselves.",
    "imagery": "A side-view image of the sedan sits between a large sales-growth headline and a price-and-quality comparison.",
    "targetAudience": "Readers in the Lansing area shopping for a sedan and considering import brands.",
    "strategy": "The dealer positions the Corona as an affordable alternative to pricier European sedans while asking shoppers to judge it on craftsmanship.",
    "significance": "This local ad shows Toyota dealers presenting value alongside quality before the exhibit’s later 1970s small-car message.",
    "limitations": "The growth figure in the ad is a promotional claim. The ad gives no underlying sales totals and cannot establish whether the comparison persuaded readers.",
    "device": "Reassurance and direct address",
    "interpretation": "An affordable sedan presented through quality",
    "artifact": {
      "label": "Michigan State News, October 5, 1966, p. 8",
      "url": "https://archive.lib.msu.edu/DMC/state_news/1966/state_news_19661005/state_news_19661005.pdf#page=8"
    }
  }
] satisfies (Omit<Campaign, "market" | "positioning"> & {
  rhetoric: string
  significance: string
  limitations: string
  device: string
  interpretation: string
})[]

export const ERA_CAMPAIGNS: Campaign[] = entries.map((entry) => ({
  id: entry.id,
  periodId: entry.periodId,
  brand: entry.brand,
  date: entry.date,
  market: "U.S.",
  slogan: entry.slogan,
  background: entry.background,
  analysis: entry.rhetoric,
  imagery: entry.imagery,
  targetAudience: entry.targetAudience,
  positioning: entry.interpretation,
  strategy: entry.strategy,
  artifact: entry.artifact,
}))

export const ERA_CAMPAIGN_RESEARCH: Record<string, SuppliedResearch> = Object.fromEntries(
  entries.map((entry) => [entry.id, {
    analysis: entry.analysis,
    themes: entry.interpretation,
    background: entry.background,
    rhetoric: entry.rhetoric,
    imagery: entry.imagery,
    audience: entry.targetAudience,
    strategy: entry.strategy,
    evidence: "",
    significance: entry.significance,
    limitations: entry.limitations,
    artifact: entry.artifact,
    scholarship: [],
  }]),
)

export const ERA_SLOGANS = entries.map(({ id, device, interpretation }) => ({ id, device, interpretation }))
