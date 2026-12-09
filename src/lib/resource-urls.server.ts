import "server-only";

/**
 * Public links for gated resources, keyed by each link's `urlEnv` in site.ts.
 * An env var of the same name still wins, so any of these can be overridden
 * on Vercel without a deploy. Server-only, so the list never reaches the
 * browser and the only way to a link is through /resources/<slug>/open.
 */
export const publicResourceUrls: Record<string, string> = {
  // Research papers
  PAPER_RESNET: "https://arxiv.org/abs/1512.03385",
  PAPER_ATTENTION: "https://arxiv.org/abs/1706.03762",
  PAPER_GPT3: "https://arxiv.org/abs/2005.14165",
  PAPER_SCALING_LAWS: "https://arxiv.org/abs/2001.08361",
  PAPER_CHINCHILLA: "https://arxiv.org/abs/2203.15556",
  PAPER_INSTRUCTGPT: "https://arxiv.org/abs/2203.02155",
  PAPER_CONSTITUTIONAL_AI: "https://arxiv.org/abs/2212.08073",
  PAPER_CHAIN_OF_THOUGHT: "https://arxiv.org/abs/2201.11903",
  PAPER_REACT: "https://arxiv.org/abs/2210.03629",
  PAPER_RAG: "https://arxiv.org/abs/2005.11401",
  PAPER_LORA: "https://arxiv.org/abs/2106.09685",
  PAPER_DDPM: "https://arxiv.org/abs/2006.11239",

  // Open-source ML projects
  REPO_MICROGRAD: "https://github.com/karpathy/micrograd",
  REPO_NANOGPT: "https://github.com/karpathy/nanoGPT",
  REPO_NANOCHAT: "https://github.com/karpathy/nanochat",
  REPO_ANNOTATED_PAPERS:
    "https://github.com/labmlai/annotated_deep_learning_paper_implementations",
  REPO_TRANSFORMERS: "https://github.com/huggingface/transformers",
  REPO_LLAMA_CPP: "https://github.com/ggml-org/llama.cpp",
  REPO_VLLM: "https://github.com/vllm-project/vllm",
  REPO_WHISPER: "https://github.com/openai/whisper",
  REPO_ULTRALYTICS: "https://github.com/ultralytics/ultralytics",
  REPO_SEGMENT_ANYTHING: "https://github.com/facebookresearch/segment-anything",

  // Free university AI courses
  COURSE_ZERO_TO_HERO: "https://karpathy.ai/zero-to-hero.html",
  COURSE_3B1B_NEURAL_NETWORKS: "https://www.3blue1brown.com/topics/neural-networks",
  COURSE_CS229: "https://cs229.stanford.edu/",
  COURSE_CS231N: "https://cs231n.stanford.edu/",
  COURSE_CS224N: "https://web.stanford.edu/class/cs224n/",
  COURSE_MIT_6S191: "https://introtodeeplearning.com/",
  COURSE_HF_LLM: "https://huggingface.co/learn/llm-course",

  // Datasets for projects
  DATA_KAGGLE: "https://www.kaggle.com/datasets",
  DATA_HUGGING_FACE: "https://huggingface.co/datasets",
  DATA_UCI: "https://archive.ics.uci.edu/",
  DATA_GOOGLE_SEARCH: "https://datasetsearch.research.google.com/",
  DATA_GOV: "https://data.gov/",
  DATA_FRED: "https://fred.stlouisfed.org/",
  DATA_AWESOME_PUBLIC: "https://github.com/awesomedata/awesome-public-datasets",
};
