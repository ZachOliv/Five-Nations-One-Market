import type { Campaign } from "./timeline-data"
import type { SuppliedResearch } from "./campaign-research"

const entries = [
  {
    "id": "ford-coupelet",
    "periodId": "1910s",
    "brand": "Ford",
    "date": "1914",
    "slogan": "Model T Sedans and Coupelets",
    "analysis": "Ford’s 1914 advertisement brings two body styles into view under the same Model T name. “Sedans and Coupelets” gives the reader a choice inside a familiar line. The word “and” matters because the ad can present variety without giving up the recognition that comes with the Model T. The Henry Ford identifies the coupelet as Ford’s first convertible coupe. In that context, naming the style gives readers a way to talk about a relatively unfamiliar option. Ford’s 1910 ad had made price and ease of operation easy to grasp. This ad asks the next question a shopper might have asked: which version of the car would suit the way I want to use it?",
    "background": "Ford’s October 1914 advertisement introduced readers to Model T sedans and coupelets. The museum notes that the coupelet was Ford’s first convertible coupe model.",
    "rhetoric": "The model name comes before the two body-style names. That sequence introduces readers to new choices through a designation they may already know.",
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
    "analysis": "“First Pictures of the New Ford Car” gives the 1927 Model A announcement the sound of a news headline. “First” makes seeing the illustrations feel timely. “New” asks readers to look for a difference from the Ford they already know. The headline keeps the company name in view while leaving the job of revealing the model to the pictures and the copy. That approach makes sense beside the earlier “Universal Car” appeal. The older line presented the Model T as an established answer to a wide range of needs. The Model A announcement uses that familiarity to create curiosity about its replacement. The exhibit dates the ad to December 1927, when Ford was introducing its 1928 model.",
    "background": "The December 1, 1927 ad introduced readers to the Model A, which Ford offered for the 1928 model year.",
    "rhetoric": "The phrase “First Pictures” promises an early look. The archive distinguishes the dated announcement from the model year of the car it introduces.",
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
    "analysis": "Ford’s 1939 V-8 ad singles out braking in a line that a reader can grasp before reaching the specifications. “Big” turns a measure of size into an everyday word, while “hydraulic” gives the claim a technical basis. The copy follows with drum and lining comparisons that invite the reader to judge Ford against other low-priced cars. As The Henry Ford notes, other manufacturers had already adopted hydraulic brakes. The point of the headline is to draw attention to how Ford says its implementation compares. Beside the earlier V-8 promise of a “new thrill,” this ad shows how the same model name could support an appeal about control as well as excitement.",
    "background": "The Henry Ford notes that Ford adopted hydraulic brakes for 1939, several years after some competitors.",
    "rhetoric": "The exclamation point turns a component into an announcement. The copy changes pace by asking readers to consider measurements after the headline has caught their attention.",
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
    "analysis": "“Woman’s Place is in the Ford!” changes the ending of a familiar saying about where women belong. The surprise works because readers can supply the expected ending for themselves. Replacing it with “in the Ford” makes the driver’s seat sound like a place a woman can claim. The copy then gives that mobility a particular purpose through the everyday trips involved in caring for a family. The Henry Ford places the ad against pressure on women to return to homemaking after wartime employment. In that setting, the joke makes room for a woman to drive while tying her independence to work the household already expected her to do.",
    "background": "The Henry Ford reads the ad in the context of women’s wartime employment and the postwar pressure to return to homemaking.",
    "rhetoric": "The exclamation point makes a borrowed saying sound like a confident reversal. The headline uses the singular “Woman” to generalize about the person it addresses.",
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
    "analysis": "The Lansing dealer’s 1966 ad calls the Corona “The No Problem Car!” before telling readers to compare its craftsmanship and finish with those of European sedans. “No problem” leaves the source of worry open. A reader might think about the price, the unfamiliar badge, or the experience of owning an import. The dealership answers those doubts through different parts of the page, including a picture of the sedan, a claim about sales growth, and an invitation to test-drive it. The comparison gives shoppers a practical task. They can look at the finish themselves. For a local dealer selling an unfamiliar make, the line turns a broad promise of reassurance into a reason to visit.",
    "background": "The ad ran in the Michigan State News on October 5, 1966, inviting readers to test-drive the 1967 Corona in Lansing.",
    "rhetoric": "The exclamation point adds confidence to an otherwise conversational phrase. The dealer’s command to “compare” shifts from speaking for the buyer to asking the buyer to judge.",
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
