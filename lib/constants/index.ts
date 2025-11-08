const TABLE_HEADERS = [
  "Company",
  "Industry",
  "E",
  "S",
  "G",
  "YOY Change",
  "Last Assessment",
];
const companiesData = [
  {
    company: "xxx",
    industry: "xxx",
    E: "92%",
    S: "80%",
    G: "84%",
    YoYChange: "+8%",
    lastAssessment: "2 Apr 2025",
  },
  {
    company: "xxx",
    industry: "Technology",
    E: "78%",
    S: "68%",
    G: "70%",
    YoYChange: "+12%",
    lastAssessment: "12 Apr 2025",
  },
  {
    company: "xxxx",
    industry: "Manufacturing",
    E: "66%",
    S: "60%",
    G: "64%",
    YoYChange: "+4%",
    lastAssessment: "22 Mar 2025",
  },
  {
    company: "Retail xxx",
    industry: "Retail",
    E: "58%",
    S: "70%",
    G: "60%",
    YoYChange: "+15%",
    lastAssessment: "5 Apr 2025",
  },
  {
    company: "Logistics Plus",
    industry: "Transportation",
    E: "51%",
    S: "62%",
    G: "65%",
    YoYChange: "-2%",
    lastAssessment: "30 Mar 2025",
  },
  {
    company: "Finservices Group",
    industry: "Finance",
    E: "52%",
    S: "65%",
    G: "62%",
    YoYChange: "-3%",
    lastAssessment: "20 Mar 2025",
  },
];

  const calcMyMethod = [
    { method: "Fuel-Based", value: 100 },
    { method: "Distance-Based", value: 80 },
    { method: "Spend-Based", value: 60 },
  ];
  const vehicleType = [
  { label: "USA", value: 400, color: "#4C6EF5" }, 
  { label: "India", value: 300, color: "#FAB005" }, 
  { label: "Japan", value: 300, color: "#20C997" },  
  { label: "Other", value: 200, color: "#868E96" },
  ];
  const totalEmission = [
    {
      date: "Mar 22",
      Apples: 2890,
      Oranges: 2338,
      Tomatoes: 2452,
    },
    {
      date: "Mar 23",
      Apples: 2756,
      Oranges: 2103,
      Tomatoes: 2402,
    },
    {
      date: "Mar 24",
      Apples: 3322,
      Oranges: 986,
      Tomatoes: 1821,
    },
    {
      date: "Mar 25",
      Apples: 3470,
      Oranges: 2108,
      Tomatoes: 2809,
    },
  ];

  const esgData = [
    {
      category: "ESMS",
      "Compliance Score": 50,
      "Industry Average": 33,
    },
    {
      category: "Labour & Working Conditions",
      "Compliance Score": 40,
      "Industry Average": 50,
    },
    {
      category: "Resource Efficiency",
      "Compliance Score": 30,
      "Industry Average": 50,
    },
    {
      category: "Community Impact",
      "Compliance Score": 33,
      "Industry Average": 50,
    },
    {
      category: "Land & Biodiversity",
      "Compliance Score": 38,
      "Industry Average": 10,
    },
    {
      category: "Indigenous & Cultural",
      "Compliance Score": 44,
      "Industry Average": 45,
    },
    {
      category: "OCF Requirements",
      "Compliance Score": 49,
      "Industry Average": 17,
    },
    {
      category: "Monitoring & Reporting",
      "Compliance Score": 42,
      "Industry Average": 22,
    },
  ];


  const methods = [
    {
      name: "Fuel-Based Method",
      methodType: "fuel based method",
      description: "Best when fuel consumption data is available"
    },
    {
      name: "Distance-Based Method",
      description: "Best when mass & transport distance is available",
      methodType: "distance based method"
    },
    {
      name: "Spend-Based Method",
      description: "Best when only financial data is available"
      , methodType: "spend based method"
    }
  ];

  const upStreamMethods = [
    {
      name: "Site-Specific Method",
      methodType: "site specific method",
      description: "Best when energy and refrigerant for storage facilities is available"
    },
    {
      name: "Average-Data Method",
      methodType: "average data method",
      description: "Best when only storage and time data is available"
    }
  ];


  const statusItems = [
    { color: "bg-purple-400", label: "Partially Implemented" , value: 33},
    { color: "bg-red-300", label: "Initial Planning" , value: 17},
    { color: "bg-cyan-400", label: "Not Started" ,value: 25},
    { color: "bg-orange-300", label: "In Development", value: 12},
    { color: "bg-blue-500", label: "Fully Implemented", value: 45},
  ];

  export { TABLE_HEADERS, companiesData, calcMyMethod, vehicleType, totalEmission, esgData, methods, upStreamMethods, statusItems };