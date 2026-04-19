
import './App.css'
import CommentList from './features/comments/CommentList'
import SearchBar from './features/search/SearchBar'
import { useAppStore } from './store/useAppStore'

function App() {
  
  const results=useAppStore((state)=>state.results);
  const goToComment = useAppStore((s) => s.goToComment);

  
  return (
    <>
      <div className="w-full h-screen bg-gray-100 flex flex-col">
        <div className="p-3 bg-white border-b">
          <h2 className="text-lg font-semibold">YT Answer Finder</h2>
        </div>
        <SearchBar/>
        <div className="flex-1 overflow-y-auto p-3">
        <CommentList 
        comments={results} 
        onItemClick={(comment) => goToComment(comment.text)}
        />
      </div>
      </div>
    </>
  )
}

export default App
