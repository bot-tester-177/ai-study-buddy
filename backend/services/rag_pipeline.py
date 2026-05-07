"""RAG (Retrieval-Augmented Generation) pipeline"""
from typing import List, Optional
import chromadb

class RAGPipeline:
    """RAG pipeline for document retrieval and generation"""
    
    def __init__(self, chroma_host: str = "localhost", chroma_port: int = 8000):
        """
        Initialize RAG pipeline with ChromaDB
        """
        try:
            self.client = chromadb.HttpClient(host=chroma_host, port=chroma_port)
            self.collection = None
        except Exception as e:
            print(f"Warning: Could not connect to ChromaDB: {e}")
            self.client = None
    
    def create_collection(self, collection_name: str):
        """
        Create a new collection for storing document chunks
        """
        if self.client is None:
            raise Exception("ChromaDB not connected")
        
        self.collection = self.client.create_collection(
            name=collection_name,
            metadata={"hnsw:space": "cosine"}
        )
    
    def add_documents(self, documents: List[str], ids: List[str], metadata: List[dict] = None):
        """
        Add document chunks to the collection
        """
        if self.collection is None:
            raise Exception("Collection not created")
        
        self.collection.add(
            documents=documents,
            ids=ids,
            metadatas=metadata or [{} for _ in documents]
        )
    
    def retrieve(self, query: str, top_k: int = 5) -> List[dict]:
        """
        Retrieve relevant documents from the collection
        """
        if self.collection is None:
            raise Exception("Collection not created")
        
        results = self.collection.query(
            query_texts=[query],
            n_results=top_k
        )
        
        return results
