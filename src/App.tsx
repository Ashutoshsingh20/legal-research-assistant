import { useState } from 'react'
import './App.css'

interface Document {
  id: string
  title: string
  type: string
  content: string
  date: string
  relevance: number
}

interface SearchResult {
  document: Document
  highlights: string[]
}

function App() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [loading, setLoading] = useState(false)
  const [activeDoc, setActiveDoc] = useState<Document | null>(null)

  const mockDocuments: Document[] = [
    {
      id: '1',
      title: 'Brown v. Board of Education',
      type: 'Supreme Court Case',
      content: 'Landmark decision declaring state laws establishing separate public schools for black and white students to be unconstitutional...',
      date: '1954-05-17',
      relevance: 0.95
    },
    {
      id: '2',
      title: 'Miranda v. Arizona',
      type: 'Supreme Court Case',
      content: 'Supreme Court case that established that criminal suspects must be informed of their rights before interrogation...',
      date: '1966-06-13',
      relevance: 0.88
    },
    {
      id: '3',
      title: 'Roe v. Wade',
      type: 'Supreme Court Case',
      content: 'Landmark decision regarding constitutional right to privacy and abortion rights...',
      date: '1973-01-22',
      relevance: 0.82
    }
  ]

  const handleSearch = async () => {
    if (!query.trim()) return
    
    setLoading(true)
    // Simulate AI search delay
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    const searchResults = mockDocuments
      .filter(doc => 
        doc.title.toLowerCase().includes(query.toLowerCase()) ||
        doc.content.toLowerCase().includes(query.toLowerCase())
      )
      .map(doc => ({
        document: doc,
        highlights: [
          doc.content.substring(0, 150) + '...',
          'Key precedent established in this ruling...'
        ]
      }))
    
    setResults(searchResults)
    setLoading(false)
  }

  return (
    <div className="app">
      <header className="header">
        <h1>⚖️ Legal Research Assistant</h1>
        <p>AI-powered legal document search and analysis</p>
      </header>

      <div className="container">
        <div className="search-section">
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search legal documents, cases, precedents..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
            <button onClick={handleSearch} disabled={loading}>
              {loading ? '🔍 Searching...' : '🔍 Search'}
            </button>
          </div>

          <div className="filters">
            <button className="filter-btn active">All Documents</button>
            <button className="filter-btn">Supreme Court</button>
            <button className="filter-btn">Contracts</button>
            <button className="filter-btn">Precedents</button>
            <button className="filter-btn">Recent (30 days)</button>
          </div>
        </div>

        <div className="content-area">
          <div className="results-panel">
            <h2>Search Results ({results.length})</h2>
            {results.length === 0 && !loading && (
              <div className="empty-state">
                <p>🔎 Search legal documents to get started</p>
                <p className="hint">Try searching for "education", "rights", or "privacy"</p>
              </div>
            )}
            
            {loading && (
              <div className="loading">
                <div className="spinner"></div>
                <p>Analyzing legal database...</p>
              </div>
            )}

            {results.map(({ document, highlights }) => (
              <div 
                key={document.id} 
                className="result-card"
                onClick={() => setActiveDoc(document)}
              >
                <div className="result-header">
                  <h3>{document.title}</h3>
                  <span className="relevance">{Math.round(document.relevance * 100)}% match</span>
                </div>
                <div className="result-meta">
                  <span className="type">{document.type}</span>
                  <span className="date">{new Date(document.date).toLocaleDateString()}</span>
                </div>
                <div className="highlights">
                  {highlights.map((highlight, idx) => (
                    <p key={idx} className="highlight">{highlight}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="detail-panel">
            {activeDoc ? (
              <>
                <h2>{activeDoc.title}</h2>
                <div className="doc-meta">
                  <span>{activeDoc.type}</span>
                  <span>{new Date(activeDoc.date).toLocaleDateString()}</span>
                </div>
                <div className="doc-content">
                  <p>{activeDoc.content}</p>
                  <div className="ai-insights">
                    <h3>🤖 AI Insights</h3>
                    <ul>
                      <li>Key legal principle: Establishes precedent for constitutional interpretation</li>
                      <li>Cited in 247 subsequent cases</li>
                      <li>Related to your search in contract law context</li>
                    </ul>
                  </div>
                </div>
              </>
            ) : (
              <div className="empty-detail">
                <p>📄 Select a document to view details</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
