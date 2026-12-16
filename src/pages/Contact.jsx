import { useState } from "react"

function Contact() {
const [formData, SetFormData] = useState({
  name: "",
  email: "",
  msg: ""
})

const [submittedData, setSubmittedData] = useState(null);

const changeHandler = (e) => {
  SetFormData(previous => ({
    ...previous, [e.target.name]: e.target.value
  }))
}
const handleSubmit = (e) => {
  e.preventDefault();
  console.log(formData);
  setSubmittedData(formData)
  alert("Form Submitted, Please Check Console");
}


    return(
          <div className="d-flex justify-content-around align-items-center vh-100 bg-warning-subtle">
            <div className='text-center card p-3 bg-success-subtle'>
          <h1>Contact Us</h1>
          <form onSubmit={handleSubmit}>
            <div>
            <label className="form-label">Name:</label>
            <input type="text" value={formData.name} onChange={changeHandler} required
            placeholder="Enter Your Name" className="form-control" name="name"/>
            </div>

            <div>
            <label className="form-label">Email:</label>
            <input type="email" value={formData.email} onChange={changeHandler} required
            placeholder="Enter Your Email Address" className="form-control" name="email"/>
            </div>

            <div>
            <label className="form-label">Message:</label>
            <textarea type="text" value={formData.msg} onChange={changeHandler} required
            className="form-control" name="msg"></textarea><br/>

            <button className="btn btn-primary p-2 w-100">Submit</button>
            </div>
          </form>
          </div>

          {/* submittedData */}

          {submittedData && (
            <div className="card p-3 my-3">
             <h4>Submitted Details</h4>
             <p>Name: {submittedData.name}</p>
             <p>Email Address: {submittedData.email}</p>
             <p>Message: {submittedData.msg}</p>
            </div>
            
          )}
          </div>
    )
}
export default Contact