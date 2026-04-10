
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
import DairyManager from './components/DairyManager';
import { Header } from "./components/header";
import { Footer } from "./components/footer";
import { BasketProvider } from "./components/BasketContext";
import { BasketPage } from "./components/BasketPage";



function App() {


  return (
    <>
       <div style={{ minHeight: "100vh", backgroundColor: "#08c29a" }}>
      
       <BasketProvider>
       <BrowserRouter >
       
      <Header />

      <Routes>
        
        <Route path="/" element={ <DairyManager/> } />
     
        <Route path="/basket" element={  <BasketPage /> } />
        {/* <Route path="/admin" element={
            <ProtectedRoute role="admin">
              <AdminPage />
            </ProtectedRoute>
          } /> */}
      </Routes>
      <Footer/>
      
    </BrowserRouter>
    </BasketProvider>
    </div>
    </>
  )
}

export default App
