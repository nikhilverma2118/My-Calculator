import React, { useState } from 'react'

const Calculator = () => {

  const [hold, setHold] = useState("")

  const getvalue = (e) => {
    setHold(hold.concat(e.target.value))
  }

  const res = () => {
    setHold(eval(hold).toString())
  }

  const remove = () => {
    setHold(hold.slice(0, -1))
  }

  const allClear = () => {
    setHold("")
  }

  return (
    <>
      <div className="container-fluid py-5 body-box">
        <div className="row mt-3 cal-outer">
          <div className="col-sm-4 p-4 rounded-2 calculator mx-auto">
            <h4 className='text-center mb-3'>CALCULATOR</h4>
            <input className='w-100 p-1 rounded-2' placeholder='0' value={hold} type="text" />

            <div className="my-3 all-button">
              <button onClick={getvalue} value="(" class="btn bg-light text-dark mx-0">(</button>
              <button onClick={getvalue} value=")" class="btn bg-light text-dark">)</button>
              <button onClick={getvalue} value="%" class="btn bg-light text-dark">%</button>
              <button onClick={allClear} class="btn bg-warning text-dark">AC</button>
            </div>

            <div className="my-3 all-button">
              <button onClick={getvalue} value="7" class="btn bg-light text-dark mx-0">7</button>
              <button onClick={getvalue} value="8" class="btn bg-light text-dark">8</button>
              <button onClick={getvalue} value="9" class="btn bg-light text-dark">9</button>
              <button onClick={getvalue} value="*" class="btn bg-light text-dark">*</button>
            </div>

            <div className="my-3 all-button">
              <button onClick={getvalue} value="4" class="btn bg-light text-dark mx-0">4</button>
              <button onClick={getvalue} value="5" class="btn bg-light text-dark">5</button>
              <button onClick={getvalue} value="6" class="btn bg-light text-dark">6</button>
              <button onClick={getvalue} value="-" class="btn bg-light text-dark">-</button>
            </div>

            <div className="my-3 all-button">
              <button onClick={getvalue} value="1" class="btn bg-light text-dark mx-0">1</button>
              <button onClick={getvalue} value="2" class="btn bg-light text-dark">2</button>
              <button onClick={getvalue} value="3" class="btn bg-light text-dark">3</button>
              <button onClick={getvalue} value="+" class="btn bg-light text-dark">+</button>
            </div>

            <div className="my-3 all-button">
              <button onClick={getvalue} value="0" class="btn bg-light text-dark mx-0">0</button>
              <button onClick={remove} class="btn bg-warning text-dark">X</button>
              <button onClick={res} class="btn bg-primary text-dark">=</button>
              <button onClick={getvalue} value="/" class="btn bg-light text-dark">/</button>
            </div>

          </div>
        </div>
      </div>
    </>
  )
}

export default Calculator
