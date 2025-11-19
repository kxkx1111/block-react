import { Route, Routes } from "react-router";
import Header from "./component/Header";
import Home from "./component/Home";
import AddForm from "./component/AddForm";
import NotFound from "./component/NotFound";
import BlogsDetail from "./component/BlogsDetail";

function App() {
  return (
   <div>
    <Header />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="blogs/:blogId" element={<BlogsDetail/>} />
      <Route path="add-blog" element ={<AddForm />} />
      <Route path="*" element ={<NotFound />} />
    </Routes>
   </div>
  );
}

export default App;
