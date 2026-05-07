# AI Study Buddy for UofSC Courses

An intelligent RAG (Retrieval-Augmented Generation) chatbot that transforms course materials into personalized study resources. Upload PDFs and slides, and let AI generate flashcards, quizzes, summaries, practice exams, and more.

## Features

### Core Features
- 📄 **PDF/Slide Upload** - Upload course materials in multiple formats
- 🎯 **Flashcard Generation** - AI-powered flashcards from your materials
- 📝 **Quiz Generation** - Automated quizzes to test your knowledge
- 📋 **Summary Creation** - Concise chapter/topic summaries
- 📚 **Practice Exams** - Full-length practice exams with explanations

### Course Support
- CSCE 350
- Statistics courses
- And more...

### Advanced Features
- 🤔 **"Explain Like I'm Failing"** - Simplified explanations when you're struggling
- 💪 **Generate Harder Problems** - Challenge yourself with advanced practice problems
- 🔍 **Context-Aware Q&A** - Ask questions directly about your materials

## Tech Stack

### Backend
- **Python** - Core backend language
- **LangChain** - LLM orchestration and RAG pipeline
- **ChromaDB** - Vector database for semantic search
- **FastAPI** - REST API framework

### Frontend
- **React** - UI framework with TypeScript

## Project Structure

```
ai-study-buddy/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py
│   │   ├── config.py
│   │   └── routes/
│   ├── services/
│   │   ├── document_processor.py
│   │   ├── rag_pipeline.py
│   │   └── llm_service.py
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.tsx
│   ├── package.json
│   └── tsconfig.json
├── .gitignore
└── README.md
```

## Getting Started

### Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# Add your API keys to .env
python -m uvicorn app.main:app --reload
```

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

## Environment Variables

Create a `.env` file in the backend directory with:

```
OPENAI_API_KEY=your_key_here
CHROMA_HOST=localhost
CHROMA_PORT=8000
```

## License

MIT License - See LICENSE file for details
