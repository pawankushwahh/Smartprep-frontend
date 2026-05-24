// Mock data for development / demo mode
// Used when VITE_USE_MOCK=true in .env

export const mockUser = {
  id: '1',
  name: 'MOCK_USER_TEST',
  email: 'arjun@example.com',
  examType: 'UPSC',
  subjects: ['History', 'Polity', 'Geography', 'Economy'],
  targetDate: '2025-06-15',
}

export const mockTopics = [
  { name: 'Indian Constitutional History', priority: 'high', timeEst: '3h', subject: 'Polity' },
  { name: 'Mughal Empire — Administration', priority: 'high', timeEst: '2.5h', subject: 'History' },
  { name: 'Monsoon Systems & Climate', priority: 'medium', timeEst: '2h', subject: 'Geography' },
  { name: 'Fiscal Policy Basics', priority: 'medium', timeEst: '1.5h', subject: 'Economy' },
  { name: 'Fundamental Rights & Duties', priority: 'high', timeEst: '2h', subject: 'Polity' },
  { name: 'Indus Valley Civilisation', priority: 'low', timeEst: '1h', subject: 'History' },
]

export const mockResources = [
  { title: 'NCERT Class 11 — Indian Constitution at Work', url: 'https://ncert.nic.in', source: 'NCERT' },
  { title: 'Laxmikanth — Indian Polity (Summary Notes)', url: 'https://example.com', source: 'Study IQ' },
  { title: 'Vision IAS — Constitutional History PDF', url: 'https://example.com', source: 'Vision IAS' },
  { title: 'Previous Year Questions — Polity', url: 'https://example.com', source: 'UPSC Portal' },
]

export const mockNotes = `## Indian Constitutional History — Key Notes

### Pre-Constitution Era
The demand for a Constituent Assembly was first made by **M.N. Roy** in 1934. The Assembly finally convened on **December 9, 1946** under the Cabinet Mission Plan.

### Drafting Committee
Chaired by **Dr. B.R. Ambedkar**, often called the "Father of the Indian Constitution." The Constitution was adopted on **November 26, 1949** and came into force on **January 26, 1950**.

### Key Sources
| Feature | Source Country |
|---|---|
| Fundamental Rights | USA |
| Parliamentary System | UK |
| Directive Principles | Ireland |
| Emergency Provisions | Germany |

### Important Articles
- **Article 1**: India as a Union of States
- **Article 12–35**: Fundamental Rights
- **Article 36–51**: Directive Principles of State Policy
- **Article 352–360**: Emergency Provisions

### Amendments
The Constitution has been amended **105 times** as of 2023. The most significant: 42nd Amendment (1976) added "socialist" and "secular" to the Preamble.`

export const mockProgress = {
  Polity: 68,
  History: 45,
  Geography: 30,
  Economy: 52,
}

// Simulate API delay
export const delay = (ms = 800) => new Promise(r => setTimeout(r, ms))
