export interface QuizQuestion {
  countryName: string;
  countryCode: string; // ISO 3166-1 alpha-2 code
  options: string[];
}

export interface Country {
  name: string;
  code: string;
}
