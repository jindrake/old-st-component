import ResultItem from "./components/ResultItem";
import "./styles.css";
import { IResultItem } from "./types/ResultItem";
import { ETagType } from "./types/Tag";

export default function App() {
  const results: IResultItem[] = [
    {
      pmid: "123456",
      description: "A pandemic of acute respiratory distress syndrome-role of lung transplant in coronavirus disease-2019-associated respiratory failure",
      summary: "Summary: Aliquam pulvinar vestibulum blandit. Donec sed nisl libero. Fusce dignissim luctus sem eu dapibus. Pellentesque vulputate quam a quam volutpat, sed ullamcorper erat commodo. Vestibulum sit amet ipsum vitae mauris mattis vulputate lacinia nec neque. Aenean quis consectetur nisi, ac interdum elit.",
      isAiExcluded: true,
      abstractScreening: [
        {
          type: ETagType.clinical_trial,
          value: "Yes"
        },
        {
          type: ETagType.disease,
          value: "Yes"
        },
        {
          type: ETagType.intervention,
          value: "Yes"
        },
        {
          type: ETagType.outcome,
          value: "Yes"
        },
        {
          type: ETagType.treatment,
          value: "No"
        }
      ],
      fullTextReview: [
        {
          type: ETagType.clinical_trial,
          value: "Yes"
        },
        {
          type: ETagType.disease,
          value: "Yes"
        },
        {
          type: ETagType.intervention,
          value: "Yes"
        },
        {
          type: ETagType.outcome,
          value: "Yes"
        },
        {
          type: ETagType.treatment,
          value: "No"
        }
      ]
    },
    {
      pmid: "789012",
      description: "Effects of exercise therapy on cardiovascular outcomes in patients with heart failure",
      summary: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      isAiExcluded: false,
      abstractScreening: [
        {
          type: ETagType.clinical_trial,
          value: "No"
        },
        {
          type: ETagType.disease,
          value: "Yes"
        },
        {
          type: ETagType.intervention,
          value: "Yes"
        }
      ],
      fullTextReview: [
        {
          type: ETagType.clinical_trial,
          value: "No"
        },
        {
          type: ETagType.disease,
          value: "Yes"
        },
        {
          type: ETagType.intervention,
          value: "Yes"
        },
        {
          type: ETagType.outcome,
          value: "No"
        }
      ]
    },
    {
      pmid: "345678",
      description: "Systematic review of immunotherapy approaches in oncology",
      isAiExcluded: true,
      abstractScreening: [
        {
          type: ETagType.treatment,
          value: "Yes"
        },
        {
          type: ETagType.outcome,
          value: "Yes"
        }
      ]
    },
    {
      pmid: "901234",
      description: "Machine learning applications in diagnostic radiology: a comprehensive analysis",
      summary: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
      isAiExcluded: false,
      abstractScreening: [
        {
          type: ETagType.clinical_trial,
          value: "Yes"
        },
        {
          type: ETagType.disease,
          value: "No"
        },
        {
          type: ETagType.intervention,
          value: "Yes"
        },
        {
          type: ETagType.outcome,
          value: "Yes"
        },
        {
          type: ETagType.treatment,
          value: "No"
        }
      ],
      fullTextReview: [
        {
          type: ETagType.disease,
          value: "No"
        },
        {
          type: ETagType.intervention,
          value: "Yes"
        }
      ]
    },
    {
      pmid: "567890",
      description: "Comparative effectiveness of telemedicine vs traditional care delivery models",
      summary: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
      isAiExcluded: false,
      fullTextReview: [
        {
          type: ETagType.clinical_trial,
          value: "Yes"
        },
        {
          type: ETagType.disease,
          value: "Yes"
        },
        {
          type: ETagType.intervention,
          value: "Yes"
        },
        {
          type: ETagType.outcome,
          value: "Yes"
        },
        {
          type: ETagType.treatment,
          value: "Yes"
        }
      ]
    }
  ];
  
  return (
    <div className="App gap-[16px] py-[24px]">
      {results.map((item) => (
        <ResultItem key={item.pmid} {...item} />
      ))}
    </div>
  );
}
