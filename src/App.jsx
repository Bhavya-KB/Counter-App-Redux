import React, { useRef } from 'react';

import './App.css'
import { useDispatch, useSelector } from 'react-redux';
import { decrement, increment, incrementByAmount, reset } from './redux/counterSlice';

function App() {

  const { count }= useSelector(state => state.counterReducer)
  const dispatch = useDispatch()
  const inputRef  = useRef()

  const handleAmount = ()=>{
    if(inputRef.current.value){
      dispatch(incrementByAmount(+inputRef.current.value))

    }
    else{
      alert("Input valid amount")
    }
  }

  return (
    <>
    <div className="d-flex justify-content-center align-items-center vh-100 bg-dark">
      <div className="bg-white rounded-4 shadow p-5 text-center" style={{ width: "400px" }}>
        <h3 className="fw-bold text-primary mb-4">Counter Application</h3>

        <div className="display-4  py-2 px-4 mb-4 border rounded">{count}</div>

        <div className="d-flex justify-content-center gap-3 mb-4">
          <button onClick={()=>dispatch(increment())} className="btn btn-success px-4">Increment</button>
          <button onClick={()=>dispatch(decrement())} className="btn btn-warning px-4">Decrement</button>
          <button onClick={()=>dispatch(reset())} className="btn btn-danger px-4">Reset</button>
        </div>

        <div className="d-flex justify-content-center gap-1">
          <input ref={inputRef}
            type="text"
            className="form-control "
             style={{ width: "150px", height: "50px", fontSize: "14px", padding: "3px 6px" }}
            placeholder="Enter number Range"
          />
           
          <button onClick={handleAmount}  className="btn btn-primary "            style={{
              width: "120px",
              fontSize: "13px",
              padding: "2px 4px",
              height: "50px",
            }}

 >Increment by Amount</button>
       </div>
      </div>
    </div>
      
    </>
  )
}

export default App
