import type { VehiclePhoto } from "./vehicle-photos"

function campaignImage(id: string, alt: string, source: string, author: string): VehiclePhoto {
  return { src: "/images/campaigns/" + id + ".jpg", alt, source, author, license: "All rights reserved" }
}

export const CAMPAIGN_IMAGES: Partial<Record<string, VehiclePhoto>> = {
  "ford-coupelet": campaignImage("ford-coupelet", "Original print ad: Model T Sedans and Coupelets", "https://www.thehenryford.org/collections/explore/artifact/356204", "Ford Motor Company / The Henry Ford"),
  "ford-model-a": campaignImage("ford-model-a", "Original print ad: First Pictures of the New Ford Car", "https://www.thehenryford.org/collections/explore/artifact/523660", "Ford Motor Company / The Henry Ford"),
  "ford-hydraulic": campaignImage("ford-hydraulic", "Original print ad: Ford V-8 Has Big Hydraulic Brakes!", "https://www.thehenryford.org/collections/explore/artifact/366323?AssetId=THF104027", "Ford Motor Company / The Henry Ford"),
  "ford-womans-place": campaignImage("ford-womans-place", "Original print ad: Woman’s Place is in the Ford!", "https://www.thehenryford.org/collections/explore/artifact/138412", "Ford Motor Company / The Henry Ford"),
  "toyota-corona": campaignImage("toyota-corona", "Original print ad: The No Problem Car!", "https://archive.lib.msu.edu/DMC/state_news/1966/state_news_19661005/state_news_19661005.pdf#page=8", "Wheels of Lansing / Michigan State University Libraries"),
  "ford-speaks": campaignImage("ford-speaks", "The Henry Ford, original 1910 advertisement", "https://www.thehenryford.org/collections/explore/artifact/367729", "Ford Motor Company / The Henry Ford"),
  "toyota-love": campaignImage("toyota-love", "Kaimuki Toyota’s original ad, June 27–July 3, 1991", "https://media-cdn.dvidshub.net/pubs/pdf_20989.pdf#page=22", "Kaimuki Toyota / DVIDS"),
  "bmw-z3": campaignImage("bmw-z3", "1995 Neiman Marcus Z3 catalog ad, reproduced in the Harvard Business School case", "https://07406587332620955088.googlegroups.com/attach/ed240149120e9333/Launching%20the%20BMW%20Z3%20Roadster.pdf?part=0.1&vt=AF4Y-qXrXV3PfFmTB6A5xQaKd5LQVotQyq2rBFTOYBx-07b2Q52bbtcyk0Nnu0s0nfijTGEUSr8kGg9-OKL5hvcFeLR0Xy4jnMH-luHb_f_YN-Fv2pyn1rs#page=16", "Neiman Marcus / Harvard Business School case"),
  "bmw-ultimate": campaignImage("bmw-ultimate", "BMW’s June 1975 Road & Track advertisement", "https://newsroom.bmwgroup.com/americas/chapter-6-the-ultimate-ad-slogan-bmw-becomes-the-ultimate-driving-machine", "BMW archive"),
  "bmw-hire": campaignImage("bmw-hire", "Thumbnail from the BMW Films compilation of The Hire", "https://www.youtube.com/watch?v=yBRsMPltvV8", "BMW Films"),
  "bmw-zeus": campaignImage("bmw-zeus", "BMW’s Zeus & Hera Super Bowl commercial thumbnail", "https://www.youtube.com/watch?v=nUC1QA5gRcU", "BMW"),
  "volvo-drive": campaignImage("volvo-drive", "Period illustration from Volvo’s 1993 U.S. lineup brochure", "https://www.auto-brochures.com/makes/Volvo/Volvo_US%20FullLine_1993.pdf#page=1", "Volvo Cars"),
  "volvo-eva": campaignImage("volvo-eva", "Thumbnail from Volvo’s Equal Vehicles for All campaign film", "https://www.youtube.com/watch?v=M47fd7MMMds", "Volvo Cars"),
  "volvo-million": campaignImage("volvo-million", "A girl reads an early objection to seat belts in A Million More", "https://www.youtube.com/watch?v=nz0ObkBf9Qs", "Volvo Cars"),
  "hyundai-sense": campaignImage("hyundai-sense", "Hyundai’s Cars that make sense print advertisement", "https://files.eric.ed.gov/fulltext/ED292718.pdf#page=171", "Hyundai / ERIC"),
  "hyundai-assurance": campaignImage("hyundai-assurance", "Hyundai Assurance’s 2009 Super Bowl commercial thumbnail", "https://www.youtube.com/watch?v=PO7SS5ujVg4", "Hyundai"),
  "hyundai-evolution": campaignImage("hyundai-evolution", "Jason Bateman in Hyundai’s History of Evolution commercial", "https://www.innoceanusa.com/work-old/ioniq-5-evolution-tvc", "Hyundai / INNOCEAN USA"),
  "hyundai-next": campaignImage("hyundai-next", "Thumbnail from Hyundai’s Next Starts Now World Cup film", "https://www.youtube.com/watch?v=iyY8PwBnxy4", "Hyundai"),
}
