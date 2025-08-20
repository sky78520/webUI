
//App.js

import { BrowserRouter, Router } from "react-router-dom"

/* 
npm install axios
npm install react=router-dom
npm install bootstrap
*/
import{BrowserRouter} from "react-router-dom";
import axios from "axios";
import 'bootstrap/dist/css/bootstrap.css';

import BoardListComp from "./components/BoardListComp";
import BoardInsertComp from "./components/BoardInsertComp";
import BoardUpdateComp from "./components/BoardUpdateComp";
import BoardViewComp from "./components/BoardViewComp";
import  HeaderComp  from "./components/HeaderComp";




const App = () => {
    return(
        <div>
            <BrowserRouter>
                <div className="container"> 
                    <Router>
                        <Route path='' element={<BoardListComp />} />
                        <Route path='api/board' element={<BoardListComp />} />
                        <Route path='insert-board' element={<BoardInsertComp />} />
                        <Route path='update-board/:id' element={<BoardUpdateComp />} />
                        <Route path='view-board/:id' element={<BoardViewComp />} />

                    </Router>
                    </div>

            </BrowserRouter>
        </div>
    )

}
