# 🧠 Logic Lens: Logical Fallacy Detector
> **Part of the Logic Lens project** - An AI-powered logical fallacy detector

> **Illuminating the Path to Clearer Thinking**

<!-- ![Logic Lens Banner](app-banner.png)  -->

**Logic Lens** is an AI-powered tool that helps you detect logical fallacies in arguments. By analyzing sentences or paragraphs, it identifies common reasoning errors and explains how they undermine the argument. This project was built to empower critical thinking and promote more productive discussions.

## 🌟 Project Overview

Logic Lens was developed through a unique **human-AI collaboration** between myself and DeepSeek-R1. The goal was to create a practical application demonstrating Retrieval-Augmented Generation (RAG) while addressing a real-world need: helping people recognize flawed reasoning in daily communications.

**Core Purpose**: 
> "To help people think better, and not be tricked or fooled by those using logical fallacies."

<!-- **Project Logo**:  
<div align="center"> 
  <img src="https://via.placeholder.com/150/6366f1/ffffff?text=🧠" alt="Logic Lens Logo" width="100">
  <h3>Logic Lens</h3>
</div> -->

## 🛠 Tech Stack

### Backend
- **Framework**: NestJS
- **Vector Database**: Qdrant (Docker)
- **AI Services**: OpenAI API (Embeddings and GPT-4o-mini)
- **Validation**: class-validator, class-transformer

### Frontend
- **Framework**: React with TypeScript
- **Styling**: Tailwind CSS v4 + DaisyUI
- **Build Tool**: Vite
- **Icons**: React Icons
- **HTTP Client**: Axios

### Development Tools
- **API Testing**: Bruno
- **Version Control**: Git
- **Containerization**: Docker
- **AI Collaboration**: DeepSeek-R1

## 🚀 Development Process

### Human-AI Collaboration Workflow
1. **Idea Generation**: Brainstormed app concepts that demonstrate RAG effectively
2. **Technical Planning**: Created implementation roadmap with clear milestones
3. **Pair Programming**:
   - AI generated code for each component/ module.
   - Human developer reviewed, tested, and integrated code
4. **Problem Solving**:
   - Debugged CORS issues together
   - Fixed Qdrant database integration challenges
   - Optimized RAG prompt engineering
5. **Iterative Improvement**: Continuous refinement based on testing feedback

### Key Collaboration Moments
- AI provided detailed implementation plans for each component
- Developer made architectural decisions and handled infrastructure
- Together we debugged complex integration issues

## 🧩 Challenges and Lessons Learned

### Major Challenges

1. **Qdrant Database Integration**:
   - Version mismatch between client and server
   - Complex data formatting requirements
   - **Solution**: Standardized on Qdrant v1.8.0 and improved error logging

2. **RAG Prompt Engineering**:
   - Getting consistent JSON output from OpenAI
   - Preventing hallucination beyond provided context
   - **Solution**: Strict output formatting instructions and context limitation

3. **CORS Configuration**:
   - Initially blocked requests between frontend and backend
   - **Solution**: Proper CORS setup in NestJS with environment-specific origins

### Valuable Lessons
- **AI Collaboration**: AI excels at generating boilerplate and suggesting solutions, but human oversight is crucial for system design and debugging
- **Version Pinning**: Always specify exact versions for database systems
- **Defensive Programming**: Implement robust validation at API boundaries
- **Iterative Prompt Engineering**: Small prompt changes can dramatically improve output quality

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- Docker
- OpenAI API key

### Backend Setup
```bash
# Clone repository
git clone https://github.com/markosthabit/logic-lens-backend.git
cd logic-lens-backend

# Install dependencies
npm install

# Create .env file
echo "OPENAI_API_KEY=your_api_key_here" > .env

# Start Qdrant database
docker-compose up -d

# Start backend server
npm run start:dev
```

### Frontend Setup

```bash
# Clone repository
git clone https://github.com/markosthabit/logic-lens-frontend.git
cd logic-lens-frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

## 💻 Using Logic Lens

1. Enter a statement in the text area:
   ```
   "If you don't support the new policy, you must not care about children's safety"
   ```
2. Click "Analyze Argument"
3. View the results:
   - Detected fallacy type (e.g., "False Dilemma")
   - Explanation of why the statement contains this fallacy
4. Try examples from the provided library
5. Clear the input to analyze new statements

## 🔮 Future Work

### Core Improvements
- **Multi-Fallacy Detection**: Handle sentences with multiple fallacies
- **Argument Visualization**: Diagram showing how the fallacy distorts reasoning
- **Contextual Analysis**: Understand arguments within larger discussions
- **Reframing Suggestions**: Show how to rephrase arguments without fallacies

### Technical Enhancements
- **Monorepo Structure**: Consolidate frontend and backend using Turborepo
- **Enhanced Error Handling**: User-friendly messages for specific error cases
- **Rate Limiting**: Protect API from abuse


### Educational Features
- **Fallacy Encyclopedia**: Detailed information about each fallacy type
- **Case Studies**: Real-world examples from politics, advertising, and media
- **Discussion Guide**: Generate questions to challenge flawed arguments
- **Learning Modules**: Interactive fallacy recognition exercises

## 📂 Project Structure

### Backend Repository
```
fallacy-analyzer-backend/
├── src/
│   ├── config/          # Configuration management
│   ├── openai/          # OpenAI API service
│   ├── qdrant/          # Vector database integration
│   ├── fallacy/         # Core RAG functionality
│   └── utils/           # Helper functions
├── docker-compose.yml   # Qdrant configuration
└── ...                  # Other backend files
```

### Frontend Repository
```
fallacy-analyzer-frontend/
├── src/
│   ├── components/      # UI components
│   ├── hooks/           # Custom React hooks
│   ├── services/        # API communication
│   ├── types/           # TypeScript definitions
│   └── ...              # App entry points
└── ...                  # Vite configuration
```

## 🤝 Contributing

We welcome contributions to make Logic Lens even better! Here's how you can help:

1. Report bugs and suggest features via Issues
2. Submit Pull Requests for:
   - New fallacy types
   - UI improvements
   - Performance optimizations
3. Improve documentation
4. Share the project with educators and critical thinking advocates

**First time contributing?** Look for issues labeled `good first issue`

## 🙏 Acknowledgements

This project was created through a unique human-AI collaboration:

- **Developer (me)**: Architecture, implementation, and debugging
- **AI Assistant**: DeepSeek-R1 - Code generation, technical suggestions, and documentation


---

**Logic Lens** - *Shining a light on flawed reasoning to promote clearer thinking for everyone*

**Part of the Logic Lens Project**
- Frontend Repository: github.com/yourusername/logic-lens-frontend
- Backend Repository: github.com/yourusername/logic-lens-backend