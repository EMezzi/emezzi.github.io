import {
  FaBalanceScale,
  FaBookOpen,
  FaBrain,
  FaChartLine,
  FaComments,
  FaDatabase,
  FaFlask,
  FaHeart,
  FaLanguage,
  FaPlane,
  FaShieldAlt,
  FaTools,
  FaUtensils,
} from "react-icons/fa";
import { SiPytorch } from "react-icons/si";
import bedrock from "../../Assets/TechIcons/Bedrock.svg";
import claude from "../../Assets/TechIcons/Claude.svg";
import gemini from "../../Assets/TechIcons/Gemini.svg";
import github from "../../Assets/TechIcons/GitHub.svg";
import huggingFace from "../../Assets/TechIcons/HuggingFace.svg";
import langChain from "../../Assets/TechIcons/LangChain.svg";
import neo4j from "../../Assets/TechIcons/Neo4j.svg";
import openAI from "../../Assets/TechIcons/OpenAI.svg";
import pandas from "../../Assets/TechIcons/Pandas.svg";
import postgresql from "../../Assets/TechIcons/PostgreSQL.svg";
import pycharm from "../../Assets/TechIcons/PyCharm.svg";
import python from "../../Assets/TechIcons/Python.svg";
import r from "../../Assets/TechIcons/R.svg";
import spark from "../../Assets/TechIcons/Spark.svg";
import vertexAI from "../../Assets/TechIcons/VertexAI.svg";
import vLLM from "../../Assets/TechIcons/vLLM.svg";
import webstorm from "../../Assets/TechIcons/WebStorm.svg";

// Content of the graph on the About page. Each category is a group, each item
// a node inside it. Items with a `text` can be pressed to show it. Research
// labels are matched with the `topics` of the papers in
// Projects/publications.js.
// The order sets the places in the graph: top left, top right, bottom left,
// bottom right.
const categories = [
  {
    id: "research",
    label: "Research",
    icon: FaFlask,
    items: [
      {
        label: "Neuro-symbolic AI",
        oneLine: true,
        icon: FaBrain,
        text: "Pairing foundation models with explicit symbolic logic for complex multimodal retrieval and reasoning.",
      },
      {
        label: "Large Language Models",
        oneLine: true,
        icon: FaComments,
        text: "Improving how LLMs reason, and evaluating how reliable they are, how they fail, and how their output can be attributed.",
      },
      {
        label: "Threat Intelligence",
        icon: FaShieldAlt,
        text: "Benchmarking the failure modes of LLMs in cyber threat intelligence, and retrieving satellite and aerial images from complex text queries.",
      },
      {
        label: "Uncertainty Quantification",
        icon: FaChartLine,
        text: "Formalizing how errors and uncertainty propagate across multi-step AI pipelines, and using uncertainty quantification to guide the reasoning process of LLMs.",
      },
      {
        label: "AI & Law",
        icon: FaBalanceScale,
        text: "IP law and technical attribution in generative AI.",
      },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    icon: FaTools,
    items: [
      { label: "Python", image: python },
      { label: "R", image: r },
      { label: "SQL", icon: FaDatabase },
      { label: "Spark/PySpark", image: spark },
      { label: "pandas", image: pandas },
      { label: "PyTorch", icon: SiPytorch, color: "#ee4c2c" },
      {
        label: "Hugging Face (Transformers, PEFT/LoRA)",
        image: huggingFace,
      },
      { label: "PostgreSQL", image: postgresql },
      { label: "Neo4j", image: neo4j },
      { label: "GitHub", image: github },
      { label: "PyCharm", image: pycharm },
      { label: "WebStorm", image: webstorm },
      { label: "Claude", image: claude },
      { label: "Gemini", image: gemini },
      { label: "OpenAI", image: openAI },
      {
        label: "Google Vertex AI",
        image: vertexAI,
      },
      {
        label: "AWS Bedrock",
        image: bedrock,
      },
      { label: "LangChain", image: langChain },
      { label: "vLLM", image: vLLM },
    ],
  },
  {
    id: "languages",
    label: "Languages",
    icon: FaLanguage,
    items: [
      {
        label: "Italian",
        glyph: "Ciao!",
        text: "Native or bilingual proficiency.",
      },
      {
        label: "English",
        glyph: "Hello!",
        text: "Full professional proficiency.",
      },
      {
        label: "Spanish",
        glyph: "¡Hola!",
        text: "Professional working proficiency.",
      },
    ],
  },
  {
    id: "interests",
    label: "Interests",
    icon: FaHeart,
    items: [
      { label: "Traveling", icon: FaPlane, text: "Travel so that you understand who you are." },
      { label: "Cooking", icon: FaUtensils, text: "Cook so that you can taste life." },
      { label: "Reading", icon: FaBookOpen, text: "Read so that artificial intelligence can never replace you." },
    ],
  },
];

export default categories;
