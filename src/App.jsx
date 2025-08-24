import './App.css'
import AddProduct from "./components/AddProduct.jsx";

function App() {


    return (
        <>
            <h1 style={{
                fontSize: "60px",
                fontWeight: "bold",
                marginTop:"50px",
                marginBottom: "10px",
                textAlign: "center"
            }}> My Shopping Card:</h1>
            <AddProduct/>
        </>
    )
}

export default App
