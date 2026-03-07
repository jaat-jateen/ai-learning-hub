export interface Lesson {
  id: string;
  title: string;
  slug: string;
  module: string;
  moduleIndex: number;
  description: string;
  content: string;
  keyPoints: string[];
  quiz?: { question: string; options: string[]; answer: number }[];
}

export const modules = [
  { name: "Introduction to AI", icon: "🧠" },
  { name: "Machine Learning", icon: "⚙️" },
  { name: "Deep Learning & Neural Networks", icon: "🔬" },
  { name: "AI Applications", icon: "🚀" },
  { name: "Getting Started", icon: "🛠️" },
];

export const lessons: Lesson[] = [
  {
    id: "1",
    title: "What is Artificial Intelligence?",
    slug: "what-is-ai",
    module: "Introduction to AI",
    moduleIndex: 0,
    description: "Understanding the fundamentals of AI and what makes machines intelligent.",
    content: `
Artificial Intelligence (AI) is the simulation of human intelligence processes by computer systems. These processes include learning (acquiring information and rules), reasoning (using rules to reach conclusions), and self-correction.

## How AI Works

At its core, AI works by combining large amounts of data with fast, iterative processing and intelligent algorithms. This allows the software to learn automatically from patterns and features in the data.

### Key Components:
- **Data**: AI systems need vast amounts of data to learn from
- **Algorithms**: Mathematical instructions that tell the system how to learn
- **Computing Power**: Powerful hardware to process data quickly
- **Model**: The trained result that can make predictions

## Types of AI by Capability

### Narrow AI (Weak AI)
This is the AI we have today. It's designed to perform specific tasks like voice recognition, image classification, or playing chess. Siri, Google Assistant, and recommendation systems are all examples.

### General AI (Strong AI)
This theoretical AI would have human-like intelligence and could perform any intellectual task a human can. We haven't achieved this yet.

### Super AI
A hypothetical AI that would surpass human intelligence in all aspects. This remains in the realm of science fiction for now.

## Real-World Examples
- **Google Search**: Uses AI to understand and rank web pages
- **Netflix**: Recommends shows based on your viewing history
- **Tesla Autopilot**: Uses AI for self-driving capabilities
- **ChatGPT**: Uses large language models for natural conversation
    `,
    keyPoints: [
      "AI simulates human intelligence using computers",
      "It requires data, algorithms, and computing power",
      "Current AI is 'Narrow AI' — designed for specific tasks",
      "General AI and Super AI are still theoretical concepts",
    ],
    quiz: [
      {
        question: "What type of AI do we primarily have today?",
        options: ["Super AI", "General AI", "Narrow AI", "Conscious AI"],
        answer: 2,
      },
      {
        question: "Which is NOT a key component of AI?",
        options: ["Data", "Algorithms", "Emotions", "Computing Power"],
        answer: 2,
      },
    ],
  },
  {
    id: "2",
    title: "History of AI",
    slug: "history-of-ai",
    module: "Introduction to AI",
    moduleIndex: 0,
    description: "A journey through the milestones that shaped artificial intelligence.",
    content: `
The history of AI is a fascinating journey spanning over 70 years of breakthroughs, setbacks, and revolutionary discoveries.

## The Birth of AI (1950s)

### Alan Turing and the Turing Test (1950)
Alan Turing published "Computing Machinery and Intelligence" and proposed the famous Turing Test — if a machine can carry on a conversation indistinguishable from a human, it can be considered intelligent.

### Dartmouth Conference (1956)
The term "Artificial Intelligence" was coined at this conference by John McCarthy, Marvin Minsky, and others. This event is considered the birth of AI as a field.

## Early Enthusiasm (1960s-70s)
- **ELIZA (1966)**: One of the first chatbots, created at MIT
- **Expert Systems**: Programs that mimicked human expert decision-making
- **Early Neural Networks**: Perceptrons showed promise but had limitations

## AI Winters (1970s-90s)
Periods where funding and interest in AI declined due to unmet expectations. There were two major AI winters:
1. **First AI Winter (1974-1980)**: Government funding dried up
2. **Second AI Winter (1987-1993)**: Expert systems failed to deliver

## The Modern AI Revolution (2010s-Present)
- **2011**: IBM Watson wins Jeopardy!
- **2012**: Deep learning breakthrough in image recognition (AlexNet)
- **2016**: AlphaGo defeats world champion in Go
- **2020s**: Large Language Models (GPT, Claude) transform AI
- **Generative AI**: Creating text, images, music, and code

## Key Takeaway
AI development has been cyclical — periods of hype followed by disappointment, then genuine breakthroughs. We're currently in the most productive era of AI development.
    `,
    keyPoints: [
      "The term 'AI' was coined in 1956 at the Dartmouth Conference",
      "Alan Turing proposed the Turing Test in 1950",
      "AI has gone through 'winters' of reduced funding",
      "Modern AI revolution started around 2012 with deep learning",
    ],
    quiz: [
      {
        question: "When was the term 'Artificial Intelligence' first coined?",
        options: ["1943", "1950", "1956", "1969"],
        answer: 2,
      },
    ],
  },
  {
    id: "3",
    title: "Types of AI",
    slug: "types-of-ai",
    module: "Introduction to AI",
    moduleIndex: 0,
    description: "Learn about the different categories and classifications of AI systems.",
    content: `
AI can be classified in multiple ways. Understanding these classifications helps you grasp the landscape of AI technology.

## Classification by Functionality

### 1. Reactive Machines
The simplest form of AI. They can only react to current situations and cannot form memories or use past experiences.
- **Example**: IBM's Deep Blue (chess-playing computer)
- They don't learn or adapt

### 2. Limited Memory
Can look at recent past data to make decisions. Most current AI falls here.
- **Example**: Self-driving cars observing other cars' speed and direction
- Chatbots remembering conversation context

### 3. Theory of Mind
AI that can understand emotions, beliefs, and thoughts. This is still being researched.
- Would understand that humans have feelings that affect behavior
- Could adjust its responses based on emotional context

### 4. Self-Aware AI
Hypothetical AI with consciousness and self-awareness.
- Would have its own emotions, needs, and beliefs
- Currently only exists in science fiction

## Classification by Application

### AI vs ML vs DL
- **AI**: The broad concept of machines being able to carry out smart tasks
- **Machine Learning (ML)**: A subset of AI where machines learn from data
- **Deep Learning (DL)**: A subset of ML using neural networks with many layers

Think of it as: **AI > ML > DL** (nested circles)

## Generative vs Discriminative AI
- **Generative AI**: Creates new content (text, images, music) — like ChatGPT, DALL-E
- **Discriminative AI**: Classifies or distinguishes between things — like spam filters
    `,
    keyPoints: [
      "AI is classified by functionality: Reactive, Limited Memory, Theory of Mind, Self-Aware",
      "Most current AI is 'Limited Memory' type",
      "AI > Machine Learning > Deep Learning (nested hierarchy)",
      "Generative AI creates; Discriminative AI classifies",
    ],
  },
  {
    id: "4",
    title: "How Machines Learn",
    slug: "how-machines-learn",
    module: "Introduction to AI",
    moduleIndex: 0,
    description: "Understanding the fundamental concept of how computers learn from data.",
    content: `
Machine learning is the process by which computers improve their performance on tasks through experience, without being explicitly programmed.

## The Learning Process

### Traditional Programming vs Machine Learning
- **Traditional**: Input + Rules → Output
- **Machine Learning**: Input + Output → Rules (the machine figures out the rules!)

### Steps in Machine Learning:
1. **Collect Data**: Gather relevant examples
2. **Prepare Data**: Clean and organize it
3. **Choose a Model**: Select an appropriate algorithm
4. **Train the Model**: Feed it data and let it learn patterns
5. **Evaluate**: Test how well it performs
6. **Tune**: Adjust parameters to improve accuracy
7. **Deploy**: Use the model in real applications

## Key Concepts

### Training Data
The data used to teach the model. Like showing a child thousands of photos of cats and dogs to learn the difference.

### Features
The characteristics or attributes the model looks at. For a house price prediction:
- Number of bedrooms (feature)
- Location (feature)
- Square footage (feature)
- → Price (what we predict)

### Labels
The correct answers in training data. In a spam filter, each email is labeled "spam" or "not spam."

### Overfitting vs Underfitting
- **Overfitting**: Model memorizes training data but fails on new data (like memorizing answers vs understanding concepts)
- **Underfitting**: Model is too simple to capture patterns

## Analogy
Think of ML like learning to cook. You try recipes (training), taste the result (evaluation), adjust ingredients (tuning), and eventually you can cook without strictly following recipes (generalization).
    `,
    keyPoints: [
      "ML: Input + Output → Rules (machines discover patterns)",
      "Training involves data collection, model selection, training, and evaluation",
      "Features are the inputs; Labels are the correct answers",
      "Overfitting = memorizing; Underfitting = too simple",
    ],
  },
  {
    id: "5",
    title: "Introduction to Machine Learning",
    slug: "intro-to-ml",
    module: "Machine Learning",
    moduleIndex: 1,
    description: "Dive into the core concepts of machine learning and its role in AI.",
    content: `
Machine Learning (ML) is a subset of AI that gives computers the ability to learn and improve from experience without being explicitly programmed.

## Why Machine Learning?

Some problems are too complex for traditional programming:
- Recognizing faces in photos
- Understanding spoken language
- Predicting stock market trends
- Detecting fraudulent transactions

For these problems, it's easier to show the computer examples and let it figure out the patterns.

## The Three Types of Machine Learning

### 1. Supervised Learning
- Learning with labeled examples
- Like studying with an answer key
- **Use cases**: Email spam detection, price prediction, image classification

### 2. Unsupervised Learning
- Finding patterns in unlabeled data
- Like organizing a messy room without instructions
- **Use cases**: Customer segmentation, anomaly detection

### 3. Reinforcement Learning
- Learning through trial and error with rewards
- Like training a pet with treats
- **Use cases**: Game playing, robotics, autonomous driving

## Common ML Algorithms
| Algorithm | Type | Use Case |
|-----------|------|----------|
| Linear Regression | Supervised | Price prediction |
| Decision Trees | Supervised | Classification |
| K-Means | Unsupervised | Grouping |
| Neural Networks | Both | Complex patterns |
| Q-Learning | Reinforcement | Game AI |

## The ML Pipeline
Data Collection → Data Preprocessing → Feature Engineering → Model Training → Model Evaluation → Deployment → Monitoring
    `,
    keyPoints: [
      "ML lets computers learn from data without explicit programming",
      "Three types: Supervised, Unsupervised, Reinforcement Learning",
      "Different algorithms suit different problems",
      "ML follows a pipeline from data collection to deployment",
    ],
  },
  {
    id: "6",
    title: "Supervised Learning",
    slug: "supervised-learning",
    module: "Machine Learning",
    moduleIndex: 1,
    description: "Learn how machines learn from labeled data to make predictions.",
    content: `
Supervised learning is the most common type of machine learning. The algorithm learns from labeled training data, then makes predictions on new, unseen data.

## How It Works

Imagine teaching a child to identify fruits:
1. Show them an apple and say "This is an apple" (labeled data)
2. Show them an orange and say "This is an orange"
3. Repeat with many examples
4. Now they can identify fruits on their own!

## Two Main Tasks

### Classification
Predicting a category or class.
- **Binary**: Yes/No, Spam/Not Spam, True/False
- **Multi-class**: Cat/Dog/Bird, Red/Blue/Green

**Examples**:
- Email spam detection
- Disease diagnosis
- Image recognition

### Regression
Predicting a continuous number.
- House prices
- Temperature forecasting
- Stock prices

## Popular Algorithms

### Linear Regression
Draws a best-fit line through data points. Great for predicting numerical values.
- Simple to understand and implement
- Works well when there's a linear relationship

### Logistic Regression
Despite the name, used for classification! Predicts probabilities of categories.

### Decision Trees
Makes decisions based on a series of questions, like a flowchart.
- Easy to visualize and interpret
- Can handle both numerical and categorical data

### Random Forest
Multiple decision trees voting together for better accuracy.

### Support Vector Machines (SVM)
Finds the best boundary between classes.

## Evaluation Metrics
- **Accuracy**: % of correct predictions
- **Precision**: Of positive predictions, how many were correct?
- **Recall**: Of actual positives, how many did we catch?
- **F1 Score**: Balance between precision and recall
    `,
    keyPoints: [
      "Supervised learning uses labeled data (input-output pairs)",
      "Two main tasks: Classification (categories) and Regression (numbers)",
      "Common algorithms: Linear Regression, Decision Trees, Random Forest",
      "Models are evaluated using accuracy, precision, recall, and F1 score",
    ],
    quiz: [
      {
        question: "What's the difference between classification and regression?",
        options: [
          "Classification is harder than regression",
          "Classification predicts categories; regression predicts numbers",
          "Regression uses more data",
          "They are the same thing",
        ],
        answer: 1,
      },
    ],
  },
  {
    id: "7",
    title: "Unsupervised Learning",
    slug: "unsupervised-learning",
    module: "Machine Learning",
    moduleIndex: 1,
    description: "Discover how AI finds hidden patterns in data without labels.",
    content: `
Unsupervised learning finds hidden patterns in data without pre-existing labels. The algorithm explores data on its own to discover structure.

## How It Differs from Supervised Learning

| Aspect | Supervised | Unsupervised |
|--------|-----------|-------------|
| Data | Labeled | Unlabeled |
| Goal | Predict outcomes | Find patterns |
| Feedback | Has correct answers | No correct answers |
| Example | "This email is spam" | "Group similar emails" |

## Main Techniques

### 1. Clustering
Grouping similar data points together.

**K-Means Clustering**:
1. Choose K (number of groups)
2. Randomly place K center points
3. Assign each data point to the nearest center
4. Move centers to the middle of their groups
5. Repeat until stable

**Real-world examples**:
- Customer segmentation for marketing
- Grouping news articles by topic
- Organizing music into playlists

### 2. Dimensionality Reduction
Simplifying data while preserving important information.

**PCA (Principal Component Analysis)**:
- Reduces the number of features
- Like summarizing a book into key chapters
- Used for data visualization and preprocessing

### 3. Anomaly Detection
Finding unusual data points that don't fit the pattern.
- Fraud detection in banking
- Identifying defective products
- Network intrusion detection

### 4. Association Rules
Finding relationships between items.
- "Customers who buy bread also buy butter"
- Market basket analysis
- Recommendation systems

## When to Use Unsupervised Learning
- When you don't have labeled data
- When you want to explore data structure
- When you need to reduce data complexity
- When you want to find anomalies
    `,
    keyPoints: [
      "Unsupervised learning works with unlabeled data",
      "Main techniques: Clustering, Dimensionality Reduction, Anomaly Detection",
      "K-Means is the most popular clustering algorithm",
      "Used for customer segmentation, anomaly detection, and data exploration",
    ],
  },
  {
    id: "8",
    title: "Reinforcement Learning",
    slug: "reinforcement-learning",
    module: "Machine Learning",
    moduleIndex: 1,
    description: "How AI learns through trial, error, and rewards — like training a pet.",
    content: `
Reinforcement Learning (RL) is a type of ML where an agent learns to make decisions by performing actions and receiving rewards or penalties.

## The RL Framework

### Key Components:
- **Agent**: The learner/decision-maker (like a robot)
- **Environment**: The world the agent operates in
- **State**: Current situation of the agent
- **Action**: What the agent can do
- **Reward**: Feedback from the environment (+1 for good, -1 for bad)
- **Policy**: The agent's strategy for choosing actions

### The Learning Loop:
1. Agent observes the current **state**
2. Agent takes an **action**
3. Environment gives a **reward** and new **state**
4. Agent updates its **policy**
5. Repeat!

## Real-World Analogy
Think of training a dog:
- Dog (agent) is in a room (environment)
- Dog sits (action) when you say "sit" (state)
- You give a treat (reward)
- Dog learns to sit more often!

## Famous Examples

### AlphaGo (2016)
Google DeepMind's AI that beat the world champion in Go — a game with more possible moves than atoms in the universe.

### OpenAI Five
AI that learned to play Dota 2 at a professional level through millions of games against itself.

### Robotics
Robots learning to walk, grasp objects, and navigate through trial and error.

## Key Concepts

### Exploration vs Exploitation
- **Exploration**: Trying new things to discover better strategies
- **Exploitation**: Using known good strategies
- Balance is crucial! (Like trying new restaurants vs going to your favorite)

### Reward Shaping
Designing rewards carefully so the agent learns the right behavior. Poor reward design can lead to unexpected behaviors.

## Challenges
- Requires enormous amounts of training
- Reward design is tricky
- Can be unstable during training
- Sim-to-real gap in robotics
    `,
    keyPoints: [
      "RL uses an agent-environment loop with rewards",
      "The agent learns a policy through trial and error",
      "Exploration vs Exploitation is a key tradeoff",
      "Used in game AI, robotics, and autonomous systems",
    ],
  },
  {
    id: "9",
    title: "Data — The Fuel of AI",
    slug: "data-in-ai",
    module: "Machine Learning",
    moduleIndex: 1,
    description: "Understanding why data is crucial and how it powers AI systems.",
    content: `
Data is the foundation of all AI systems. Without quality data, even the most sophisticated algorithms will fail.

## Why Data Matters

"Garbage in, garbage out" — The quality of AI output directly depends on the quality of input data.

### Types of Data:
- **Structured**: Organized in tables (spreadsheets, databases)
- **Unstructured**: Text, images, audio, video
- **Semi-structured**: JSON, XML, emails

## Data Preprocessing

Raw data is messy. Before training, we must clean and prepare it:

### 1. Data Cleaning
- Remove duplicates
- Handle missing values (fill in or remove)
- Fix inconsistencies (e.g., "USA" vs "United States")

### 2. Data Transformation
- **Normalization**: Scale numbers to a common range (0-1)
- **Encoding**: Convert categories to numbers (Red=1, Blue=2)
- **Feature Engineering**: Create new useful features from existing data

### 3. Data Splitting
- **Training Set (70-80%)**: Used to train the model
- **Validation Set (10-15%)**: Used to tune the model
- **Test Set (10-15%)**: Used for final evaluation

## Data Challenges

### Bias in Data
If training data is biased, the AI will be biased.
- Historical hiring data may reflect gender bias
- Facial recognition trained mostly on one ethnicity performs poorly on others

### Data Privacy
- GDPR and other regulations protect personal data
- Anonymization and data protection are essential
- Companies must be transparent about data usage

### Big Data
Modern AI thrives on massive datasets:
- GPT-3 was trained on 570GB of text
- ImageNet contains 14 million labeled images
- Self-driving cars generate terabytes of data daily

## Data Sources
- Public datasets (Kaggle, UCI, government data)
- Web scraping
- APIs
- Internal company data
- Synthetic data (artificially generated)
    `,
    keyPoints: [
      "Data quality directly impacts AI performance",
      "Data preprocessing includes cleaning, transformation, and splitting",
      "Biased data leads to biased AI",
      "Data privacy and ethical considerations are crucial",
    ],
  },
  {
    id: "10",
    title: "Neural Networks Explained",
    slug: "neural-networks",
    module: "Deep Learning & Neural Networks",
    moduleIndex: 2,
    description: "Understanding the building blocks of deep learning — artificial neural networks.",
    content: `
Neural networks are computing systems inspired by the human brain. They're the foundation of deep learning and modern AI breakthroughs.

## How the Brain Inspires AI

Your brain has ~86 billion neurons connected by synapses. Artificial neural networks mimic this with:
- **Artificial Neurons (Nodes)**: Process information
- **Connections (Weights)**: Strength of connections between neurons
- **Layers**: Groups of neurons working together

## Structure of a Neural Network

### Input Layer
Receives the raw data. For image recognition, each pixel could be an input.

### Hidden Layers
Process the information. Each neuron:
1. Receives inputs from previous layer
2. Multiplies each by a weight
3. Adds them up
4. Applies an activation function
5. Passes the result forward

### Output Layer
Produces the final result (prediction, classification, etc.)

## How a Neuron Works

\`Output = Activation(Σ(inputs × weights) + bias)\`

### Activation Functions:
- **ReLU**: Returns 0 for negative, keeps positive values (most popular)
- **Sigmoid**: Squashes output between 0 and 1 (good for probabilities)
- **Tanh**: Squashes between -1 and 1
- **Softmax**: Converts outputs to probabilities that sum to 1

## Training a Neural Network

### Forward Pass
Data flows from input through hidden layers to output.

### Loss Function
Measures how wrong the predictions are.

### Backpropagation
The magic of neural networks! It:
1. Calculates the error at the output
2. Propagates the error backward through the network
3. Adjusts weights to reduce the error

### Gradient Descent
The optimization algorithm that adjusts weights in the direction that reduces error most.

## Why Neural Networks Work
They can learn incredibly complex patterns by combining many simple transformations through multiple layers.
    `,
    keyPoints: [
      "Neural networks are inspired by the human brain",
      "They have input, hidden, and output layers",
      "Backpropagation adjusts weights to reduce prediction errors",
      "Activation functions add non-linearity for complex patterns",
    ],
    quiz: [
      {
        question: "What is backpropagation?",
        options: [
          "Moving data forward through the network",
          "Adjusting weights by propagating error backward",
          "Adding more layers to the network",
          "Removing unnecessary neurons",
        ],
        answer: 1,
      },
    ],
  },
  {
    id: "11",
    title: "Deep Learning",
    slug: "deep-learning",
    module: "Deep Learning & Neural Networks",
    moduleIndex: 2,
    description: "Going deeper into neural networks — what makes deep learning special.",
    content: `
Deep Learning is a subset of machine learning that uses neural networks with many layers (deep neural networks) to learn complex patterns.

## What Makes It "Deep"?

"Deep" refers to the number of hidden layers:
- **Shallow Network**: 1-2 hidden layers
- **Deep Network**: 3+ hidden layers (modern networks can have hundreds!)

More layers = ability to learn more abstract and complex features.

## Why Deep Learning Now?

Three factors aligned to make deep learning possible:
1. **Big Data**: Internet generated massive datasets
2. **GPU Computing**: Graphics cards accelerated training
3. **Better Algorithms**: Improved training techniques

## Types of Deep Learning Architectures

### Convolutional Neural Networks (CNNs)
Specialized for processing grid-like data (images).
- Detect edges → shapes → objects → scenes
- Each layer learns increasingly complex features
- **Used in**: Image classification, object detection, facial recognition

### Recurrent Neural Networks (RNNs)
Designed for sequential data (text, time series).
- Have memory of previous inputs
- **LSTM** (Long Short-Term Memory): Improved version that handles long sequences
- **Used in**: Language translation, speech recognition, text generation

### Transformers
The architecture behind modern AI breakthroughs.
- Process all inputs simultaneously (parallel processing)
- Use "attention mechanism" to focus on important parts
- **Used in**: GPT, BERT, ChatGPT, Claude
- Revolutionized NLP and are expanding to vision and beyond

### Generative Adversarial Networks (GANs)
Two networks competing against each other.
- **Generator**: Creates fake data
- **Discriminator**: Tries to detect fakes
- They improve each other through competition
- **Used in**: Image generation, deepfakes, art creation

## Deep Learning vs Traditional ML
| Aspect | Traditional ML | Deep Learning |
|--------|---------------|---------------|
| Feature Engineering | Manual | Automatic |
| Data Needs | Less data | Lots of data |
| Training Time | Fast | Slow |
| Interpretability | High | Low (black box) |
| Performance | Good | Excellent on complex tasks |
    `,
    keyPoints: [
      "'Deep' means many hidden layers in the neural network",
      "Enabled by big data, GPU computing, and better algorithms",
      "Key architectures: CNN (images), RNN (sequences), Transformers (everything)",
      "Deep learning automatically learns features — no manual engineering needed",
    ],
  },
  {
    id: "12",
    title: "Natural Language Processing",
    slug: "nlp",
    module: "Deep Learning & Neural Networks",
    moduleIndex: 2,
    description: "How AI understands, interprets, and generates human language.",
    content: `
Natural Language Processing (NLP) is the branch of AI that gives computers the ability to understand, interpret, and generate human language.

## Why NLP is Hard

Human language is incredibly complex:
- **Ambiguity**: "I saw her duck" — Did she duck? Or did I see her pet duck?
- **Sarcasm**: "Oh great, another meeting" — Positive words, negative meaning
- **Context**: "Apple" — The fruit or the company?
- **Idioms**: "It's raining cats and dogs" — Not literal!

## Core NLP Tasks

### Text Classification
Categorizing text into predefined groups.
- Spam detection
- Sentiment analysis (positive/negative/neutral)
- Topic categorization

### Named Entity Recognition (NER)
Identifying names, places, dates, etc. in text.
- "**[Barack Obama]** was born in **[Hawaii]** on **[August 4, 1961]**"

### Machine Translation
Converting text from one language to another.
- Google Translate
- DeepL

### Text Generation
Creating new text based on patterns learned.
- ChatGPT, Claude
- Auto-complete features
- Content creation

### Question Answering
Understanding questions and providing accurate answers from given context.

### Summarization
Condensing long text into key points.

## How NLP Works

### Tokenization
Breaking text into smaller units:
- "I love AI" → ["I", "love", "AI"]

### Word Embeddings
Representing words as numbers (vectors):
- Words with similar meanings have similar vectors
- "King" - "Man" + "Woman" ≈ "Queen"
- Word2Vec, GloVe, BERT embeddings

### The Transformer Revolution
Before transformers: Sequential processing (slow, lost context)
After transformers: Parallel processing with attention (fast, maintains context)

## Large Language Models (LLMs)
- GPT-4, Claude, Llama, Gemini
- Trained on billions of words
- Can generate human-like text
- Capabilities: Writing, coding, reasoning, analysis
- Limitations: Can hallucinate, biased, no real understanding
    `,
    keyPoints: [
      "NLP helps computers understand and generate human language",
      "Key tasks: classification, translation, generation, question answering",
      "Transformers revolutionized NLP with parallel processing and attention",
      "LLMs like GPT and Claude are the current state of the art",
    ],
  },
  {
    id: "13",
    title: "Computer Vision",
    slug: "computer-vision",
    module: "Deep Learning & Neural Networks",
    moduleIndex: 2,
    description: "How AI sees and understands images and videos.",
    content: `
Computer Vision (CV) is the field of AI that enables computers to interpret and understand visual information from the world.

## How Computers See

Computers see images as grids of numbers:
- **Grayscale**: Each pixel is a number 0 (black) to 255 (white)
- **Color (RGB)**: Each pixel has 3 numbers (Red, Green, Blue)
- A 1080p image = 1920 × 1080 × 3 = ~6.2 million numbers!

## Core Computer Vision Tasks

### Image Classification
"What is in this image?"
- Cat vs Dog
- X-ray: Normal vs Pneumonia

### Object Detection
"Where are things in this image?"
- Drawing bounding boxes around objects
- Self-driving cars detecting pedestrians, cars, signs

### Image Segmentation
"Which pixels belong to which object?"
- Pixel-level classification
- Medical imaging: Identifying tumor boundaries

### Facial Recognition
Identifying or verifying a person from their face.
- Phone unlock (Face ID)
- Security systems
- Photo organization

### Pose Estimation
Detecting human body positions and movements.
- Fitness apps
- Motion capture
- Sign language recognition

## How CNNs Process Images

### Layer by Layer:
1. **Convolutional Layers**: Detect features (edges, textures, patterns)
2. **Pooling Layers**: Reduce size while keeping important info
3. **Fully Connected Layers**: Make final classification

### Feature Hierarchy:
- **Early layers**: Edges, corners, colors
- **Middle layers**: Shapes, textures, parts
- **Deep layers**: Objects, faces, scenes

## Applications
- **Medical Imaging**: Detecting diseases from scans
- **Autonomous Vehicles**: Understanding road scenes
- **Agriculture**: Monitoring crop health
- **Retail**: Cashierless stores (Amazon Go)
- **Manufacturing**: Quality control inspection
    `,
    keyPoints: [
      "Computers see images as grids of numbers (pixels)",
      "Key tasks: classification, detection, segmentation, recognition",
      "CNNs learn features hierarchically: edges → shapes → objects",
      "Applications span healthcare, driving, agriculture, and more",
    ],
  },
  {
    id: "14",
    title: "Generative AI",
    slug: "generative-ai",
    module: "Deep Learning & Neural Networks",
    moduleIndex: 2,
    description: "How AI creates new content — text, images, music, and code.",
    content: `
Generative AI refers to AI systems that can create new content — text, images, audio, video, and code — that didn't exist before.

## The Generative AI Revolution

2022-2023 marked a turning point with:
- **ChatGPT**: Conversational AI that can write, code, and reason
- **DALL-E / Midjourney / Stable Diffusion**: Text-to-image generation
- **GitHub Copilot**: AI-powered code completion
- **Suno / Udio**: AI music generation

## How Generative AI Works

### Large Language Models (LLMs)
For text generation:
1. Trained on massive text datasets (books, websites, code)
2. Learn statistical patterns of language
3. Predict the next most likely token (word/piece)
4. Chain predictions together to form coherent text

### Diffusion Models
For image generation:
1. Start with pure noise
2. Gradually remove noise guided by the text prompt
3. Each step makes the image slightly clearer
4. Result: A coherent image matching the description

### GANs (Generative Adversarial Networks)
Two competing networks:
1. **Generator** creates fake content
2. **Discriminator** tries to spot fakes
3. Both improve through competition

## Types of Generative AI

### Text Generation
- Writing articles, stories, emails
- Code generation
- Translation and summarization

### Image Generation
- Creating art from text descriptions
- Photo editing and enhancement
- Product design visualization

### Audio & Music
- Text-to-speech
- Music composition
- Voice cloning

### Video Generation
- Text-to-video
- Video editing and effects
- Animation

## Limitations & Concerns
- **Hallucinations**: Confidently generating false information
- **Deepfakes**: Creating convincing fake media
- **Copyright**: Who owns AI-generated content?
- **Bias**: Reflecting biases from training data
- **Environmental Impact**: Training requires enormous energy
    `,
    keyPoints: [
      "Generative AI creates new content: text, images, audio, video, code",
      "LLMs predict next tokens; Diffusion models remove noise from images",
      "Major concerns: hallucinations, deepfakes, copyright, bias",
      "This technology is transforming creative and knowledge work",
    ],
  },
  {
    id: "15",
    title: "AI Ethics & Bias",
    slug: "ai-ethics",
    module: "AI Applications",
    moduleIndex: 3,
    description: "Understanding the ethical challenges and responsibilities in AI development.",
    content: `
As AI becomes more powerful and widespread, ethical considerations become critically important.

## Key Ethical Issues

### 1. Bias and Fairness
AI systems can perpetuate and amplify existing biases:
- **Hiring AI**: Amazon's recruiting tool showed bias against women
- **Criminal Justice**: COMPAS algorithm showed racial bias in predicting recidivism
- **Healthcare**: Algorithms that underserved certain racial groups

**Causes of Bias**:
- Biased training data
- Biased labels and annotations
- Underrepresentation of minority groups
- Historical patterns embedded in data

### 2. Privacy
- AI surveillance and facial recognition
- Data collection without consent
- Personal data used for targeting
- Right to be forgotten vs training data

### 3. Transparency & Explainability
- "Black box" problem: We often can't explain WHY an AI made a decision
- Important in healthcare, criminal justice, finance
- Explainable AI (XAI) is an active research area

### 4. Job Displacement
- AI automation may eliminate certain jobs
- Creates new types of jobs
- Need for reskilling and education
- Universal Basic Income discussions

### 5. Deepfakes & Misinformation
- AI-generated fake videos and images
- Potential to manipulate elections and public opinion
- Need for detection tools and media literacy

## Responsible AI Principles

### Fairness
Ensure AI treats all groups equitably.

### Accountability
Clear responsibility for AI decisions.

### Transparency
Be open about how AI systems work.

### Privacy
Protect personal data and respect consent.

### Safety
Ensure AI systems don't cause harm.

## What You Can Do
- Question AI recommendations
- Demand transparency from companies
- Support diverse teams in AI development
- Stay informed about AI's impact on society
- Advocate for regulation and standards
    `,
    keyPoints: [
      "AI can amplify existing biases from training data",
      "Privacy, transparency, and job displacement are major concerns",
      "Responsible AI principles: Fairness, Accountability, Transparency",
      "Everyone has a role in ensuring AI is used ethically",
    ],
  },
  {
    id: "16",
    title: "AI in Healthcare",
    slug: "ai-healthcare",
    module: "AI Applications",
    moduleIndex: 3,
    description: "How AI is transforming medicine, diagnosis, and patient care.",
    content: `
AI is revolutionizing healthcare, from early disease detection to drug discovery and personalized treatment.

## AI Applications in Healthcare

### Medical Imaging & Diagnosis
- **X-ray Analysis**: AI can detect pneumonia, tuberculosis, and COVID-19
- **Cancer Detection**: Identifying tumors in mammograms, CT scans, MRIs
- **Retinal Scans**: Detecting diabetic retinopathy and eye diseases
- **Dermatology**: Classifying skin lesions as benign or malignant

Studies show AI can match or exceed radiologists in certain diagnostic tasks.

### Drug Discovery
Traditional drug development takes 10-15 years and costs $2.6 billion. AI accelerates this:
- **AlphaFold**: Predicted the structure of nearly all known proteins
- **Molecule Generation**: AI designs potential drug molecules
- **Clinical Trial Optimization**: Better patient selection and dosing

### Personalized Medicine
- Treatment plans based on individual genetics
- Predicting drug responses
- Identifying optimal therapies for specific patients

### Virtual Health Assistants
- Symptom checkers
- Mental health chatbots
- Medication reminders
- Remote patient monitoring

### Surgical Robotics
- **Da Vinci System**: AI-assisted robotic surgery
- Enhanced precision and smaller incisions
- AI planning surgical approaches

## Real Success Stories
- Google's AI detected breast cancer 5.7% more accurately than radiologists
- AI predicted COVID-19 outbreaks before official reports
- DeepMind's AlphaFold solved a 50-year-old biology challenge

## Challenges
- Regulatory approval processes
- Data privacy (HIPAA compliance)
- Integration with existing systems
- Trust from medical professionals
- Liability for AI-made decisions
    `,
    keyPoints: [
      "AI can match or exceed doctors in certain diagnostic tasks",
      "Drug discovery is being accelerated from 15 years to months",
      "Personalized medicine tailors treatment to individual genetics",
      "Challenges include regulation, privacy, and trust",
    ],
  },
  {
    id: "17",
    title: "AI in Business & Industry",
    slug: "ai-business",
    module: "AI Applications",
    moduleIndex: 3,
    description: "How businesses leverage AI for competitive advantage.",
    content: `
AI is transforming virtually every industry, creating new opportunities and reshaping how businesses operate.

## AI Across Industries

### Finance & Banking
- **Fraud Detection**: Real-time analysis of transactions for suspicious activity
- **Algorithmic Trading**: AI making microsecond trading decisions
- **Credit Scoring**: More accurate risk assessment using alternative data
- **Robo-Advisors**: Automated investment management

### Retail & E-Commerce
- **Recommendation Engines**: "Customers who bought X also bought Y"
- **Dynamic Pricing**: Adjusting prices based on demand and competition
- **Inventory Management**: Predicting stock needs
- **Visual Search**: Finding products from photos

### Manufacturing
- **Predictive Maintenance**: Anticipating equipment failures before they happen
- **Quality Control**: Computer vision inspection
- **Supply Chain Optimization**: Demand forecasting and logistics
- **Generative Design**: AI creating optimal product designs

### Transportation
- **Autonomous Vehicles**: Self-driving cars and trucks
- **Route Optimization**: Efficient delivery planning
- **Traffic Management**: Smart traffic lights and flow control

### Marketing & Sales
- **Customer Segmentation**: Identifying target audiences
- **Content Personalization**: Tailoring content to individuals
- **Chatbots**: 24/7 customer service
- **Predictive Analytics**: Forecasting sales and trends

### Agriculture
- **Crop Monitoring**: Drone and satellite imagery analysis
- **Precision Farming**: Optimizing water, fertilizer, pesticides
- **Yield Prediction**: Forecasting harvest quantities
- **Weed Detection**: Targeted herbicide application

## Getting AI into Your Business
1. Identify pain points that AI could solve
2. Start with small, high-impact projects
3. Ensure data quality and availability
4. Build or hire AI expertise
5. Scale successful pilots
    `,
    keyPoints: [
      "AI impacts finance, retail, manufacturing, transportation, and more",
      "Key applications: fraud detection, recommendations, predictive maintenance",
      "Start with small, high-impact AI projects",
      "Data quality is essential for business AI success",
    ],
  },
  {
    id: "18",
    title: "AI in Daily Life",
    slug: "ai-daily-life",
    module: "AI Applications",
    moduleIndex: 3,
    description: "AI technologies you interact with every day without realizing it.",
    content: `
You interact with AI dozens of times a day without even thinking about it. Let's look at how AI is woven into your daily life.

## Morning Routine
- **Smart Alarm**: Adjusts wake-up time based on your sleep cycle
- **Weather App**: AI-powered weather predictions
- **News Feed**: Personalized content recommendations
- **Smart Home**: Automated lighting, temperature, and appliances

## Communication
- **Autocomplete**: Your phone predicting your next word
- **Spell Check**: Grammar and writing suggestions (Grammarly)
- **Smart Reply**: Email and messaging suggested responses
- **Translation**: Real-time language translation

## Social Media
- **Feed Algorithm**: Facebook, Instagram, TikTok curating your feed
- **Content Moderation**: Detecting harmful content
- **Face Filters**: AR effects using facial recognition
- **Ad Targeting**: Showing you relevant advertisements

## Entertainment
- **Streaming Recommendations**: Netflix, Spotify, YouTube suggesting content
- **Music Discovery**: Discover Weekly on Spotify
- **Gaming**: NPC behavior and difficulty adjustment
- **Content Creation**: AI-assisted video editing

## Shopping
- **Product Recommendations**: Amazon's "You might also like"
- **Price Comparison**: Apps finding the best deals
- **Virtual Try-On**: AR for clothing and glasses
- **Voice Shopping**: Ordering through smart speakers

## Navigation & Travel
- **Maps**: Real-time traffic and route optimization
- **Ride-sharing**: Uber/Lyft pricing and driver matching
- **Flight Pricing**: Dynamic airline ticket pricing
- **Travel Recommendations**: Personalized trip suggestions

## Photography
- **Portrait Mode**: AI-powered background blur
- **Night Mode**: Computational photography
- **Photo Organization**: Automatic sorting by person, place, thing
- **Image Enhancement**: Auto-adjust brightness, color, etc.

## Security
- **Face ID / Fingerprint**: Biometric authentication
- **Spam Filters**: Email spam detection
- **Fraud Alerts**: Bank notification for unusual transactions
    `,
    keyPoints: [
      "AI is embedded in most apps and devices you use daily",
      "From autocomplete to recommendation engines, AI is everywhere",
      "Social media, entertainment, and shopping heavily use AI",
      "AI enhances security through biometrics and fraud detection",
    ],
  },
  {
    id: "19",
    title: "The Future of AI",
    slug: "future-of-ai",
    module: "AI Applications",
    moduleIndex: 3,
    description: "Where AI is headed and what to expect in the coming years.",
    content: `
AI is evolving rapidly. Understanding where it's headed helps you prepare for the future.

## Near-Term Predictions (2024-2027)

### AI Agents
Autonomous AI systems that can:
- Browse the web and complete tasks
- Book appointments and make purchases
- Manage workflows end-to-end
- Collaborate with other AI agents

### Multimodal AI
AI that seamlessly handles:
- Text + Images + Audio + Video simultaneously
- Understanding and generating across modalities
- More natural human-AI interaction

### AI in Education
- Personalized tutoring for every student
- Adaptive learning paths
- Automated grading with feedback
- Virtual lab experiences

### Smaller, Efficient Models
- Running AI on phones and edge devices
- Less energy consumption
- Privacy-preserving local AI

## Medium-Term (2027-2035)

### AI Scientists
- AI contributing to scientific discovery
- Designing experiments and analyzing results
- Accelerating research in physics, biology, chemistry

### Advanced Robotics
- AI-powered humanoid robots
- Home assistants that can physically help
- Fully autonomous manufacturing

### Brain-Computer Interfaces
- Direct brain-to-AI communication
- Treating neurological conditions
- Enhanced human capabilities

## Long-Term Possibilities

### Artificial General Intelligence (AGI)
- AI with human-level general intelligence
- Ability to learn any task a human can
- Timeline debated: 2030-2100+

### AI Governance
- International AI treaties and regulations
- AI rights and responsibilities
- Global coordination on AI safety

## Preparing for the AI Future
1. **Stay curious**: Keep learning about AI
2. **Develop complementary skills**: Creativity, emotional intelligence, critical thinking
3. **Learn to work WITH AI**: AI literacy is the new computer literacy
4. **Think ethically**: Consider the impact of AI on society
5. **Adapt**: Be ready to evolve with technology
    `,
    keyPoints: [
      "AI agents and multimodal AI are coming very soon",
      "AI will transform education, science, and robotics",
      "AGI remains a debated long-term possibility",
      "Preparing means developing AI literacy and complementary skills",
    ],
  },
  {
    id: "20",
    title: "Python for AI — Getting Started",
    slug: "python-for-ai",
    module: "Getting Started",
    moduleIndex: 4,
    description: "Why Python is the #1 language for AI and how to get started.",
    content: `
Python is the dominant programming language for AI and machine learning. Here's why and how to get started.

## Why Python for AI?

### Simple and Readable
\`\`\`python
# Python is almost like English
if temperature > 30:
    print("It's hot!")
\`\`\`

### Rich AI Libraries
- **NumPy**: Numerical computing
- **Pandas**: Data manipulation
- **Scikit-learn**: Machine learning
- **TensorFlow**: Deep learning (by Google)
- **PyTorch**: Deep learning (by Meta)
- **Keras**: High-level neural network API
- **OpenCV**: Computer vision
- **NLTK / spaCy**: Natural language processing

### Huge Community
- Thousands of tutorials and courses
- Stack Overflow support
- Active development and updates

## Getting Started

### Step 1: Install Python
- Download from python.org
- Or use Anaconda (includes data science tools)
- Google Colab for free cloud-based notebooks

### Step 2: Learn the Basics
\`\`\`python
# Variables and data types
name = "AI Student"
age = 25
scores = [85, 92, 78, 95]

# Functions
def predict(data):
    return model.predict(data)

# Loops
for score in scores:
    print(f"Score: {score}")
\`\`\`

### Step 3: Key Libraries

**NumPy** — Numbers and Arrays:
\`\`\`python
import numpy as np
data = np.array([1, 2, 3, 4, 5])
print(data.mean())  # 3.0
\`\`\`

**Pandas** — Data Analysis:
\`\`\`python
import pandas as pd
df = pd.read_csv("data.csv")
df.describe()  # Statistical summary
\`\`\`

**Scikit-learn** — Machine Learning:
\`\`\`python
from sklearn.linear_model import LinearRegression
model = LinearRegression()
model.fit(X_train, y_train)
predictions = model.predict(X_test)
\`\`\`

## Learning Path
1. Python basics (2-4 weeks)
2. NumPy & Pandas (1-2 weeks)
3. Data visualization with Matplotlib (1 week)
4. Scikit-learn basics (2-3 weeks)
5. Choose: Deep Learning with TensorFlow or PyTorch (4+ weeks)

## Free Resources
- **Google Colab**: Free Jupyter notebooks with GPU
- **Kaggle**: Datasets and competitions
- **fast.ai**: Free deep learning course
- **Coursera**: Andrew Ng's ML courses
    `,
    keyPoints: [
      "Python is #1 for AI due to simplicity and rich libraries",
      "Key libraries: NumPy, Pandas, Scikit-learn, TensorFlow, PyTorch",
      "Start with Python basics, then move to data science libraries",
      "Free resources: Google Colab, Kaggle, fast.ai, Coursera",
    ],
  },
  {
    id: "21",
    title: "AI Tools & Frameworks",
    slug: "ai-tools",
    module: "Getting Started",
    moduleIndex: 4,
    description: "An overview of the most popular tools and platforms for working with AI.",
    content: `
The AI ecosystem has a wealth of tools and frameworks. Here's your guide to the most important ones.

## Machine Learning Frameworks

### Scikit-learn
- Best for: Traditional ML algorithms
- Strengths: Easy to use, well-documented
- Algorithms: Regression, classification, clustering
- Great for beginners!

### TensorFlow (Google)
- Best for: Production deep learning
- Strengths: Scalable, industry standard
- TensorFlow Lite for mobile/edge devices
- TensorBoard for visualization

### PyTorch (Meta)
- Best for: Research and experimentation
- Strengths: Pythonic, dynamic computation graphs
- Preferred in academia
- Growing industry adoption

### Keras
- High-level API (now part of TensorFlow)
- Simplifies building neural networks
- Great for prototyping

## AI Platforms & Services

### Cloud AI Services
| Platform | Services |
|----------|----------|
| Google Cloud AI | Vertex AI, AutoML, TPUs |
| AWS AI | SageMaker, Rekognition, Comprehend |
| Azure AI | Azure ML, Cognitive Services |

### No-Code / Low-Code AI
- **Google AutoML**: Train models without coding
- **Hugging Face**: Pre-trained models and datasets
- **Teachable Machine**: Train models in the browser

## Development Tools

### Jupyter Notebooks
Interactive coding environment perfect for:
- Experimenting with data
- Visualizing results
- Sharing analysis

### Google Colab
Free cloud-based Jupyter notebooks with:
- Free GPU access
- No setup required
- Easy sharing

### VS Code
With extensions for:
- Python development
- Jupyter notebooks
- AI code assistance (GitHub Copilot)

## Data Tools
- **Kaggle**: Datasets, competitions, notebooks
- **DVC**: Version control for data
- **Label Studio**: Data labeling tool
- **Weights & Biases**: Experiment tracking

## Pre-trained Models
Don't build from scratch! Use pre-trained models:
- **Hugging Face Hub**: 200,000+ models
- **TensorFlow Hub**: Pre-trained TF models
- **PyTorch Hub**: Pre-trained PyTorch models
- **OpenAI API**: GPT models
- **Google AI Studio**: Gemini models

## Recommendation for Beginners
1. Start with **Google Colab** (free, no setup)
2. Learn **Scikit-learn** for traditional ML
3. Try **Hugging Face** for pre-trained models
4. Move to **PyTorch** for deep learning
    `,
    keyPoints: [
      "Scikit-learn for ML basics; TensorFlow/PyTorch for deep learning",
      "Cloud platforms offer managed AI services",
      "Google Colab provides free GPU computing",
      "Use pre-trained models from Hugging Face instead of building from scratch",
    ],
  },
  {
    id: "22",
    title: "Your AI Learning Roadmap",
    slug: "ai-roadmap",
    module: "Getting Started",
    moduleIndex: 4,
    description: "A structured path to continue your AI learning journey after this course.",
    content: `
Congratulations on completing the basics! Here's your roadmap for continuing your AI learning journey.

## What You've Learned ✅
- What AI is and its history
- Types of AI and how machines learn
- Machine learning: supervised, unsupervised, reinforcement
- Deep learning and neural networks
- NLP, computer vision, and generative AI
- AI ethics and real-world applications
- Tools and frameworks for AI

## Your Next Steps

### Phase 1: Hands-On Python (Weeks 1-4)
1. Complete a Python basics course
2. Learn NumPy and Pandas
3. Practice with real datasets on Kaggle
4. Build simple data analysis projects

**Project Ideas**:
- Analyze a dataset and create visualizations
- Build a simple data cleaning pipeline
- Create statistical summaries of real-world data

### Phase 2: Machine Learning Practice (Weeks 5-10)
1. Work through Scikit-learn tutorials
2. Build classification and regression models
3. Learn model evaluation and tuning
4. Participate in Kaggle competitions

**Project Ideas**:
- Predict house prices (regression)
- Build a spam classifier (classification)
- Customer segmentation (clustering)

### Phase 3: Deep Learning (Weeks 11-18)
1. Choose PyTorch or TensorFlow
2. Build and train neural networks
3. Work with CNNs for image tasks
4. Explore NLP with transformers

**Project Ideas**:
- Image classifier (cat vs dog)
- Sentiment analysis on movie reviews
- Simple chatbot

### Phase 4: Specialization (Weeks 19+)
Choose a focus area:
- **Computer Vision**: Object detection, segmentation
- **NLP**: Fine-tuning LLMs, building chatbots
- **Reinforcement Learning**: Game AI, robotics
- **MLOps**: Deploying and managing models

## Free Learning Resources

### Courses
- **fast.ai** — Practical deep learning (free)
- **Andrew Ng's ML Course** — Coursera (free to audit)
- **CS50 AI** — Harvard (free on edX)
- **Google ML Crash Course** — Free

### Practice
- **Kaggle** — Competitions and datasets
- **LeetCode** — Coding challenges
- **Papers With Code** — Research papers + implementations

### Stay Updated
- **AI newsletters**: The Batch, Import AI
- **YouTube**: 3Blue1Brown, Andrej Karpathy, Two Minute Papers
- **Twitter/X**: Follow AI researchers
- **Reddit**: r/MachineLearning, r/artificial

## Tips for Success
1. **Code every day** — Even 30 minutes counts
2. **Build projects** — Theory alone isn't enough
3. **Share your work** — GitHub portfolio matters
4. **Join communities** — Discord servers, meetups
5. **Stay curious** — AI is evolving fast, keep learning!

## Remember
The best time to start learning AI was yesterday. The second best time is now. You've already taken the first step by completing this course. Keep going! 🚀
    `,
    keyPoints: [
      "Follow a structured path: Python → ML → Deep Learning → Specialize",
      "Build projects at every stage to solidify your learning",
      "Leverage free resources: fast.ai, Coursera, Kaggle, Google Colab",
      "Join communities, share work, and code every day",
    ],
  },
];

export const getLessonBySlug = (slug: string) => lessons.find((l) => l.slug === slug);
export const getLessonsByModule = (moduleName: string) => lessons.filter((l) => l.module === moduleName);
export const getNextLesson = (currentSlug: string) => {
  const idx = lessons.findIndex((l) => l.slug === currentSlug);
  return idx < lessons.length - 1 ? lessons[idx + 1] : null;
};
export const getPrevLesson = (currentSlug: string) => {
  const idx = lessons.findIndex((l) => l.slug === currentSlug);
  return idx > 0 ? lessons[idx - 1] : null;
};
