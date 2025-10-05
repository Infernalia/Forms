import React from 'react'

const Form3 = () => {
  return (
    <div><h1><b>This is Form-3</b></h1>
<form action="/feedback" method="post" encType="multipart/form-data">
  <h2>Product Feedback</h2>

  <label htmlFor="rating">Rating:</label><br />
  <select id="rating" name="rating">
    <option value="1">⭐</option>
    <option value="2">⭐⭐</option>
    <option value="3">⭐⭐⭐</option>
    <option value="4">⭐⭐⭐⭐</option>
    <option value="5">⭐⭐⭐⭐⭐</option>
  </select><br /><br />

  <label htmlFor="category">Product Category:</label><br />
  <select id="category" name="category">
    <option value="electronics">Electronics</option>
    <option value="fashion">Fashion</option>
    <option value="books">Books</option>
    <option value="other">Other</option>
  </select><br /><br />

  <label htmlFor="comments">Comments:</label><br />
  <textarea id="comments" name="comments" rows="4" cols="40"></textarea><br /><br />

  <label htmlFor="screenshot">Upload Screenshot (optional):</label><br />
  <input type="file" id="screenshot" name="screenshot" /><br /><br />

  <button type="submit">Submit Feedback</button>
</form>


    </div>
  )
}

export default Form3;