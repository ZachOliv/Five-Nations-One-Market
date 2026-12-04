export interface VehiclePhoto {
  src: string
  alt: string
  author: string
  source: string
  license: string
  licenseUrl?: string
  original?: string
}

export const MODEL_T_PHOTO: VehiclePhoto = {
  src: "/images/vehicles/1920s-ford.jpg",
  alt: "1923 Ford Model T",
  author: "Oleg Yunakov",
  source: "https://commons.wikimedia.org/wiki/File:1923_Ford_Model_T_-_01.jpg",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
}
