# SRM Full Stack Engineering Challenge

A complete, production-ready Full Stack Web Application that parses string edges, builds directed acyclic graphs (or forests), detects cycles, handles multi-parent diamond cases, and visualizes the results beautifully.

## 🌟 Features

### Backend (Node.js + Express)
- **Edge Validation**: Rejects any entries that do not match the exact `A->B` format.
- **Duplicate Removal**: Automatically tracks and reports `duplicate_edges`.
- **Diamond Problem Resolution**: First-edge wins (a child can only have one parent).
- **Cycle Detection**: Robust DFS algorithm detects cycles, labels trees as `has_cycle: true`, and falls back to the lexicographically smallest node as the "root".
- **Forest Construction**: Handles multiple disconnected components/trees.
- **Depth Calculation**: Determines the longest path from the root.

### Frontend (React + Vite)
- **Modern UI/UX**: Stunning glassmorphism design with a dark gradient theme.
- **Interactive Tree Visualizer**: Uses `react-d3-tree` to beautifully render forests and cycles (cycles highlighted in red).
- **Graceful Error Handling**: Validation badges and toast notifications.
- **JSON Viewer**: Syntax-highlighted viewer for the exact API output.

## 🚀 Setup & Deployment

### Local Setup
1. **Backend**:
   ```bash
   cd backend
   npm install
   npm run dev
   ```
   *Runs on `http://localhost:5000`*

2. **Frontend**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   *Runs on `http://localhost:5173`*

### Deployment
- **Backend (Render / Railway)**: Deploy the `backend` folder as a standard Node.js application. Set the port appropriately.
- **Frontend (Vercel / Netlify)**: Deploy the `frontend` folder using the Vite build preset (`npm run build`). Add `VITE_API_URL` to your Vercel Environment Variables pointing to your deployed backend URL.

## 🧪 Sample Test Cases

**1. Normal Tree**
Input: `["A->B", "A->C", "B->D"]`
Result: 1 Valid Tree, Root A.

**2. Duplicate Edges**
Input: `["A->B", "A->B"]`
Result: Returns duplicate_edges array containing `["A->B"]`

**3. Cycle Detection**
Input: `["A->B", "B->C", "C->A"]`
Result: 1 Cycle Detected (highlighted in red on UI)

**4. Invalid Formatting**
Input: `["A->B", "hello", "123", "a->b"]`
Result: Returns invalid_entries array containing `["hello", "123", "a->b"]`

## 📁 Folder Structure

```
bajaj/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   └── utils/
│   ├── index.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   └── package.json
│
└── README.md
```
