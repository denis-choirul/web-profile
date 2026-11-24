export type Education = {
  /** short form for the web */
  degree: string;
  /** full form for the CV */
  resumeDegree: string;
  school: string;
  period: string;
};

export const education: Education[] = [
  {
    degree: "B.Tech, Informatics",
    resumeDegree: "Bachelor of Technology (B.Tech.), Informatics",
    school: "Universitas AMIKOM Yogyakarta",
    period: "Jul 2020 - Aug 2022",
  },
  {
    degree: "Associate's Degree, Informatics",
    resumeDegree: "Associate's Degree, Informatics",
    school: "Universitas AMIKOM Yogyakarta",
    period: "Sep 2017 - May 2020",
  },
];
